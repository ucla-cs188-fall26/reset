import { Preferences } from "@capacitor/preferences"
import { Capacitor } from "@capacitor/core"
import { PRACTICES, type Category, type RecentEntry } from "./practice-data"
import { affinityFrom, createProfile, typicalLengthFrom, type Profile } from "./recommend"

export const APP_STATE_KEY = "practice.app-state"
export const APP_STATE_VERSION = 3

const MAX_RECENTS = 20
const CATEGORIES = new Set<string>([
  "breathwork",
  "meditation",
  "relaxation",
  "visualization",
  "movement",
  "prayer",
  "journaling",
  "gratitude",
])
const CONSIDERATIONS = new Set(["anxiety", "panic", "trauma", "low-mood", "sleep", "stress"])
const LIMITATIONS = new Set(["stillness", "mobility", "eyes-open"])
const ACCENTS = new Set(["sage", "blue", "sand", "lavender"])
const ICONS = new Set(["wind", "waves", "heart", "footprints", "book", "sparkles", "leaf", "moon", "sun", "brain"])

/** Affinity seeded for each category a v1 user had listed as comfortable. */
export const MIGRATED_COMFORT_AFFINITY = 0.4

let writeQueue: Promise<void> = Promise.resolve()

export interface PersistedAppState {
  profile: Profile
  recents: RecentEntry[]
  /** Practice ids the person starred, newest first. */
  favorites: string[]
}

export interface KeyValueStorage {
  get(options: { key: string }): Promise<{ value: string | null }>
  set(options: { key: string; value: string }): Promise<void>
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string")
}

function allowedStrings(value: unknown, allowed: Set<string>): string[] {
  if (!isStringArray(value)) return []
  return value.filter((item) => allowed.has(item))
}

function isRecent(value: unknown): value is RecentEntry {
  if (!value || typeof value !== "object") return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === "string" &&
    typeof item.practiceId === "string" &&
    typeof item.name === "string" &&
    typeof item.categoryLabel === "string" &&
    typeof item.icon === "string" &&
    ICONS.has(item.icon) &&
    typeof item.accent === "string" &&
    ACCENTS.has(item.accent) &&
    typeof item.duration === "number" &&
    Number.isFinite(item.duration) &&
    item.duration > 0 &&
    typeof item.completedAt === "string" &&
    Number.isFinite(Date.parse(item.completedAt))
  )
}

function readRecents(value: unknown): RecentEntry[] {
  if (!Array.isArray(value)) return []
  return value.filter(isRecent).slice(0, MAX_RECENTS)
}

/** Unknown ids are dropped; eligibility is decided at display time, not here. */
function readFavorites(value: unknown): string[] {
  if (!isStringArray(value)) return []
  const known = new Set(PRACTICES.map((p) => p.id))
  return [...new Set(value)].filter((id) => known.has(id))
}

function categoryOf(practiceId: string): Category | undefined {
  return PRACTICES.find((p) => p.id === practiceId)?.category
}

/** Learned values are always recomputed from history so they cannot drift. */
export function deriveLearned(profile: Profile, recents: RecentEntry[]): Profile {
  const seeded = profile.affinity
  const learned = affinityFrom(recents, categoryOf)
  const affinity: Partial<Record<Category, number>> = { ...seeded }
  for (const [category, value] of Object.entries(learned)) {
    const key = category as Category
    affinity[key] = Math.max(affinity[key] ?? 0, value)
  }

  return {
    ...profile,
    affinity,
    completions: recents.length,
    typicalLength: typicalLengthFrom(recents),
  }
}

/**
 * v1 stored an `onboarding` object with stated preferences. v2 keeps only
 * safety information and the religious opt-in, and learns the rest from
 * behaviour. Stated comfort seeds affinity so the change is not a reset.
 */
export function migrateV1(payload: Record<string, unknown>): Profile {
  const onboarding = payload.onboarding
  if (!onboarding || typeof onboarding !== "object") return createProfile()
  const data = onboarding as Record<string, unknown>

  const affinity: Partial<Record<Category, number>> = {}
  for (const category of allowedStrings(data.comfort, CATEGORIES)) {
    affinity[category as Category] = MIGRATED_COMFORT_AFFINITY
  }

  return createProfile({
    considerations: allowedStrings(data.considerations, CONSIDERATIONS),
    limitations: allowedStrings(data.limitations, LIMITATIONS),
    religiousOptIn: data.religious === "spiritual",
    affinity,
  })
}

function readV2Profile(value: unknown): Profile | null {
  if (!value || typeof value !== "object") return null
  const data = value as Record<string, unknown>

  const affinity: Partial<Record<Category, number>> = {}
  if (data.affinity && typeof data.affinity === "object") {
    for (const [category, raw] of Object.entries(data.affinity as Record<string, unknown>)) {
      if (!CATEGORIES.has(category)) continue
      if (typeof raw !== "number" || !Number.isFinite(raw)) continue
      affinity[category as Category] = Math.min(1, Math.max(0, raw))
    }
  }

  // Outcome memory — the record of what actually worked for this person.
  const outcomes: Profile["outcomes"] = {}
  if (data.outcomes && typeof data.outcomes === "object") {
    const known = new Set(PRACTICES.map((p) => p.id))
    for (const [id, raw] of Object.entries(data.outcomes as Record<string, unknown>)) {
      if (!known.has(id) || !raw || typeof raw !== "object") continue
      const o = raw as Record<string, unknown>
      if (typeof o.n !== "number" || typeof o.sum !== "number") continue
      if (!Number.isFinite(o.n) || !Number.isFinite(o.sum) || o.n <= 0 || o.sum < 0) continue
      outcomes[id] = { n: o.n, sum: o.sum,
        ...(typeof o.recent === "number" && Number.isFinite(o.recent) ? { recent: Math.min(3, Math.max(0, o.recent)) } : {}),
      }
    }
  }

  const interest: Record<string, number> = {}
  if (data.interest && typeof data.interest === "object") {
    for (const [id, count] of Object.entries(data.interest)) {
      if (PRACTICES.some(p => p.id === id) && typeof count === "number" && Number.isFinite(count)) {
        interest[id] = Math.min(3, Math.max(0, count))
      }
    }
  }
  return createProfile({
    interest,
    considerations: allowedStrings(data.considerations, CONSIDERATIONS),
    limitations: allowedStrings(data.limitations, LIMITATIONS),
    religiousOptIn: data.religiousOptIn === true,
    affinity,
    outcomes,
  })
}

function fallbackState(): PersistedAppState {
  return { profile: createProfile(), recents: [], favorites: [] }
}

function defaultStorage(): KeyValueStorage {
  if (Capacitor.isNativePlatform()) return Preferences
  return {
    async get({ key }) {
      return { value: window.localStorage.getItem(key) }
    },
    async set({ key, value }) {
      window.localStorage.setItem(key, value)
    },
  }
}

export async function loadAppState(storage: KeyValueStorage = defaultStorage()): Promise<PersistedAppState> {
  try {
    const { value } = await storage.get({ key: APP_STATE_KEY })
    if (!value) return fallbackState()

    const parsed: unknown = JSON.parse(value)
    if (!parsed || typeof parsed !== "object") return fallbackState()

    const payload = parsed as Record<string, unknown>
    const recents = readRecents(payload.recents)

    if (payload.version === 1) {
      return { profile: deriveLearned(migrateV1(payload), recents), recents, favorites: [] }
    }

    // v3 added favorites; the profile shape is unchanged since v2.
    if (payload.version === 2 || payload.version === APP_STATE_VERSION) {
      const profile = readV2Profile(payload.profile)
      if (!profile) return fallbackState()
      const favorites = payload.version === 2 ? [] : readFavorites(payload.favorites)
      return { profile: deriveLearned(profile, recents), recents, favorites }
    }

    // Unknown version — start clean rather than guess at the shape.
    return fallbackState()
  } catch {
    return fallbackState()
  }
}

export function saveAppState(
  state: PersistedAppState,
  storage: KeyValueStorage = defaultStorage(),
): Promise<void> {
  async function write() {
    try {
      await storage.set({
        key: APP_STATE_KEY,
        value: JSON.stringify({
          version: APP_STATE_VERSION,
          profile: state.profile,
          recents: state.recents.slice(0, MAX_RECENTS),
          favorites: state.favorites,
        }),
      })
    } catch {
      // Storage must never block a wellness session.
    }
  }

  writeQueue = writeQueue.then(write, write)
  return writeQueue
}

import { describe, expect, it } from "vitest"
import type { RecentEntry } from "./practice-data"
import { createProfile } from "./recommend"
import {
  APP_STATE_KEY,
  APP_STATE_VERSION,
  MIGRATED_COMFORT_AFFINITY,
  loadAppState,
  migrateV1,
  saveAppState,
  type KeyValueStorage,
} from "./persistence"

function memoryStorage(initial: string | null = null): KeyValueStorage & { value: string | null } {
  return {
    value: initial,
    async get() {
      return { value: this.value }
    },
    async set({ value }) {
      this.value = value
    },
  }
}

const recent: RecentEntry = {
  id: "cyclic-sighing-1",
  practiceId: "cyclic-sighing",
  name: "Cyclic Sighing",
  categoryLabel: "Breathwork",
  icon: "wind",
  accent: "blue",
  duration: 5,
  completedAt: "2026-07-11T12:00:00.000Z",
}

describe("app state persistence", () => {
  it("round-trips a v2 profile", async () => {
    const storage = memoryStorage()
    const profile = createProfile({
      considerations: ["panic"],
      limitations: ["mobility"],
      religiousOptIn: true,
      outcomes: { "cyclic-sighing": { n: 10, sum: 24, recent: 1.5 } },
      interest: { "cyclic-sighing": 2 },
    })

    await saveAppState({ profile, recents: [recent], favorites: [] }, storage)
    expect(storage.value).toContain(`"version":${APP_STATE_VERSION}`)

    const loaded = await loadAppState(storage)
    expect(loaded.profile.considerations).toEqual(["panic"])
    expect(loaded.profile.limitations).toEqual(["mobility"])
    expect(loaded.profile.religiousOptIn).toBe(true)
    expect(loaded.profile.outcomes).toEqual(profile.outcomes)
    expect(loaded.profile.interest).toEqual(profile.interest)
    expect(loaded.recents).toEqual([recent])
  })

  it("bounds stored recents", async () => {
    const storage = memoryStorage()
    const recents = Array.from({ length: 40 }, (_, i) => ({ ...recent, id: `recent-${i}` }))
    await saveAppState({ profile: createProfile(), recents, favorites: [] }, storage)
    const loaded = await loadAppState(storage)
    expect(loaded.recents.length).toBeLessThanOrEqual(20)
  })

  it.each([null, "not-json", '{"version":99}', '{"version":2}', '{"version":3}'])(
    "falls back safely for absent or invalid payload %s",
    async (payload) => {
      await expect(loadAppState(memoryStorage(payload))).resolves.toEqual({
        profile: createProfile(),
        recents: [],
        favorites: [],
      })
    },
  )

  it("drops malformed enum values and non-positive durations", async () => {
    const payload = JSON.stringify({
      version: 2,
      profile: {
        considerations: ["not-a-consideration", "panic"],
        limitations: ["nonsense"],
        religiousOptIn: "yes",
        affinity: { breathwork: 0.5, "not-a-category": 1, meditation: "high" },
      },
      recents: [{ ...recent, duration: -5 }],
    })

    const loaded = await loadAppState(memoryStorage(payload))
    expect(loaded.profile.considerations).toEqual(["panic"])
    expect(loaded.profile.limitations).toEqual([])
    // Only a literal true opts in; a truthy string must not unlock prayer.
    expect(loaded.profile.religiousOptIn).toBe(false)
    expect(loaded.profile.affinity.breathwork).toBe(0.5)
    expect(loaded.profile.affinity).not.toHaveProperty("not-a-category")
    expect(loaded.profile.affinity.meditation).toBeUndefined()
    expect(loaded.recents).toEqual([])
  })

  it("serializes concurrent writes so the newest state wins", async () => {
    let value: string | null = null
    let releaseFirst: (() => void) | undefined
    const firstWriteBlocked = new Promise<void>((resolve) => {
      releaseFirst = resolve
    })
    let writes = 0
    const storage: KeyValueStorage = {
      async get() {
        return { value }
      },
      async set({ value: next }) {
        writes += 1
        if (writes === 1) await firstWriteBlocked
        value = next
      },
    }

    const first = saveAppState({ profile: createProfile(), recents: [recent], favorites: [] }, storage)
    const second = saveAppState({ profile: createProfile(), recents: [], favorites: [] }, storage)
    releaseFirst?.()
    await Promise.all([first, second])

    await expect(loadAppState(storage)).resolves.toEqual({
      profile: createProfile(),
      recents: [],
      favorites: [],
    })
  })

  it("falls back when native storage is unavailable", async () => {
    const storage: KeyValueStorage = {
      async get() {
        throw new Error("unavailable")
      },
      async set() {
        throw new Error("unavailable")
      },
    }

    await expect(loadAppState(storage)).resolves.toEqual({
      profile: createProfile(),
      recents: [],
      favorites: [],
    })
    await expect(saveAppState({ profile: createProfile(), recents: [], favorites: [] }, storage)).resolves.toBeUndefined()
  })

  it("uses a stable namespaced key", () => {
    expect(APP_STATE_KEY).toBe("practice.app-state")
  })
})

describe("favorites", () => {
  it("round-trips favorites in order", async () => {
    const storage = memoryStorage()
    await saveAppState({ profile: createProfile(), recents: [], favorites: ["walking-meditation", "cyclic-sighing"] }, storage)
    expect(JSON.parse(storage.value!).favorites).toEqual(["walking-meditation", "cyclic-sighing"])

    const loaded = await loadAppState(storage)
    expect(loaded.favorites).toEqual(["walking-meditation", "cyclic-sighing"])
  })

  it("migrates a v2 payload without losing anything and starts with no favorites", async () => {
    const v2 = {
      version: 2,
      profile: { considerations: ["panic"], outcomes: { "cyclic-sighing": { n: 1, sum: 3, recent: 3 } } },
      recents: [recent],
      // v2 never wrote favorites, so a stray field is not trusted.
      favorites: ["cyclic-sighing"],
    }
    const loaded = await loadAppState(memoryStorage(JSON.stringify(v2)))
    expect(loaded.profile.considerations).toEqual(["panic"])
    expect(loaded.profile.outcomes["cyclic-sighing"]).toEqual({ n: 1, sum: 3, recent: 3 })
    expect(loaded.recents).toEqual([recent])
    expect(loaded.favorites).toEqual([])
  })

  it("writes the current version once a migrated state is saved", async () => {
    const storage = memoryStorage(JSON.stringify({ version: 2, profile: {}, recents: [] }))
    const loaded = await loadAppState(storage)
    await saveAppState({ ...loaded, favorites: ["cyclic-sighing"] }, storage)
    expect(JSON.parse(storage.value!)).toMatchObject({ version: 3, favorites: ["cyclic-sighing"] })
  })

  it("drops unknown ids, duplicates and non-strings", async () => {
    const payload = JSON.stringify({
      version: APP_STATE_VERSION,
      profile: {},
      recents: [],
      favorites: ["cyclic-sighing", "not-a-practice", "cyclic-sighing", "box-breathing"],
    })
    expect((await loadAppState(memoryStorage(payload))).favorites).toEqual(["cyclic-sighing", "box-breathing"])

    const corrupt = JSON.stringify({ version: APP_STATE_VERSION, profile: {}, recents: [], favorites: [1, null] })
    expect((await loadAppState(memoryStorage(corrupt))).favorites).toEqual([])
    const missing = JSON.stringify({ version: APP_STATE_VERSION, profile: {}, recents: [] })
    expect((await loadAppState(memoryStorage(missing))).favorites).toEqual([])
  })

  it("keeps currently excluded favorites so eligibility is decided at display time", async () => {
    const payload = JSON.stringify({
      version: APP_STATE_VERSION,
      profile: { considerations: ["panic"] },
      recents: [],
      favorites: ["box-breathing", "body-scan"],
    })
    expect((await loadAppState(memoryStorage(payload))).favorites).toEqual(["box-breathing", "body-scan"])
  })
})

describe("v1 migration", () => {
  const v1 = {
    version: 1,
    onboarding: {
      completed: true,
      experience: "experienced",
      comfort: ["breathwork", "movement"],
      considerations: ["panic", "trauma"],
      limitations: ["mobility"],
      religious: "spiritual",
      preferredLength: 20,
    },
    recents: [recent],
  }

  it("carries safety information across unchanged", () => {
    const profile = migrateV1(v1)
    expect(profile.considerations).toEqual(["panic", "trauma"])
    expect(profile.limitations).toEqual(["mobility"])
  })

  it("treats a spiritual preference as a religious opt-in", () => {
    expect(migrateV1(v1).religiousOptIn).toBe(true)
    expect(migrateV1({ ...v1, onboarding: { ...v1.onboarding, religious: "secular" } }).religiousOptIn).toBe(false)
    expect(migrateV1({ ...v1, onboarding: { ...v1.onboarding, religious: "open" } }).religiousOptIn).toBe(false)
  })

  it("seeds affinity from stated comfort so preferences are not reset", () => {
    const profile = migrateV1(v1)
    expect(profile.affinity.breathwork).toBe(MIGRATED_COMFORT_AFFINITY)
    expect(profile.affinity.movement).toBe(MIGRATED_COMFORT_AFFINITY)
    expect(profile.affinity.prayer).toBeUndefined()
  })

  it("loads a real v1 payload end to end without throwing", async () => {
    const loaded = await loadAppState(memoryStorage(JSON.stringify(v1)))
    expect(loaded.profile.version).toBe(2)
    expect(loaded.profile.considerations).toEqual(["panic", "trauma"])
    expect(loaded.recents).toEqual([recent])
    expect(loaded.favorites).toEqual([])
  })

  it("survives a v1 payload with a missing or corrupt onboarding block", async () => {
    expect(migrateV1({ version: 1 })).toEqual(createProfile())
    expect(migrateV1({ version: 1, onboarding: "nonsense" })).toEqual(createProfile())

    const loaded = await loadAppState(memoryStorage('{"version":1,"onboarding":{},"recents":[]}'))
    expect(loaded.profile).toEqual(createProfile())
  })

  it("recomputes learned values from history rather than trusting stored ones", async () => {
    const recents = [
      { ...recent, id: "a", duration: 10 },
      { ...recent, id: "b", duration: 10 },
      { ...recent, id: "c", duration: 20 },
    ]
    const loaded = await loadAppState(memoryStorage(JSON.stringify({ ...v1, recents })))
    expect(loaded.profile.completions).toBe(3)
    expect(loaded.profile.typicalLength).toBe(10)
  })
})

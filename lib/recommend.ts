import { isPracticeAvailable } from "./practice-availability"
import {
  PRACTICES,
  type Category,
  type EvidenceStrength,
  type Feeling,
  type Goal,
  type Practice,
  type RecentEntry,
} from "./practice-data"

/* ------------------------------------------------------------------ *
 * Types
 * ------------------------------------------------------------------ */

export interface Profile {
  version: 2
  considerations: string[]
  limitations: string[]
  religiousOptIn: boolean
  /* Learned from completions rather than asked during onboarding */
  affinity: Partial<Record<Category, number>>
  /** Per-practice outcome memory: how it actually went, for this person. */
  outcomes: Record<string, { n: number; sum: number }>
  completions: number
  typicalLength?: number
}

export const defaultProfile: Profile = {
  version: 2,
  considerations: [],
  limitations: [],
  religiousOptIn: false,
  affinity: {},
  outcomes: {},
  completions: 0,
}

export function createProfile(overrides: Partial<Profile> = {}): Profile {
  return {
    ...defaultProfile,
    considerations: [],
    limitations: [],
    affinity: {},
    outcomes: {},
    ...overrides,
  }
}

export interface NowAnswers {
  feeling?: Feeling
  /* Derived from feeling unless the user overrides it on the results screen */
  goal?: Goal
  /* Falls back to the learned typical length, then to DEFAULT_TIME */
  time?: number
}

export interface Recommendation {
  practice: Practice
  score: number
  reason: string
  duration: number
  /** Offered for discovery rather than as best-known fit. */
  explore: boolean
}

/* ------------------------------------------------------------------ *
 * Tunables
 * ------------------------------------------------------------------ */

/** Fit weights. Exported so they are testable and tunable in one place. */
export const WEIGHTS = {
  FEELING_MATCH: 0.26,
  GOAL_MATCH: 0.2,
  ACUTE_BONUS: 0.18,
  /**
   * What actually worked for this person. Weighted above published
   * evidence on purpose: the catalog says what helps people on average,
   * this says what helps you.
   */
  PERSONAL: 0.2,
  EVIDENCE: 0.08,
  AFFINITY: 0.05,
  GENTLENESS: 0.03,
} as const

export const DEFAULT_TIME = 5

const EVIDENCE_VALUE: Record<EvidenceStrength, number> = {
  Strong: 1,
  Moderate: 0.6,
  Emerging: 0.3,
  Mixed: 0.3,
  Traditional: 0.1,
}

/** Feelings for which brief extended-exhale breathwork outperforms meditation. */
export const ACUTE_FEELINGS: Feeling[] = ["anxious", "overwhelmed"]

const ACUTE_TIME_LIMIT = 5

/** Outcome ratings collected on the finish screen. */
export const RATING_MAX = 3
/** Neutral prior for a practice this person has never tried. */
export const UNTRIED_PRIOR = 0.5
/** Mean rating below this, after enough trials, retires a practice. */
export const RETIRE_BELOW = 1
export const RETIRE_MIN_TRIALS = 2

/** Recency decay applied to fit so results vary between sessions. */
const RECENT_24H = 0.4
const RECENT_3D = 0.7
const DAY_MS = 24 * 60 * 60 * 1000

/** A practice must be completed this many times to reach full affinity. */
const AFFINITY_SATURATION = 5

/* ------------------------------------------------------------------ *
 * Derivations
 * ------------------------------------------------------------------ */

/**
 * Goal is no longer asked as a question. It is derived from feeling and
 * overridable via a chip on the results screen.
 */
export const GOAL_BY_FEELING: Record<Feeling, Goal> = {
  anxious: "stress-relief",
  overwhelmed: "stress-relief",
  restless: "stress-relief",
  sad: "emotional-balance",
  lonely: "emotional-balance",
  unmotivated: "energy",
  calm: "reflection",
  focused: "focus",
}

export function deriveGoal(answers: NowAnswers): Goal | undefined {
  if (answers.goal) return answers.goal
  if (!answers.feeling) return undefined
  return GOAL_BY_FEELING[answers.feeling]
}

export function inferredExperience(completions: number): "new" | "some" | "experienced" {
  if (completions < 3) return "new"
  if (completions <= 15) return "some"
  return "experienced"
}

export function affinityFor(profile: Profile, category: Category): number {
  const raw = profile.affinity[category] ?? 0
  return Math.min(1, Math.max(0, raw))
}

/** Learned typical length: the median of completed durations. */
export function typicalLengthFrom(recents: RecentEntry[]): number | undefined {
  if (recents.length < 3) return undefined
  const sorted = recents.map((r) => r.duration).sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

/** Affinity rebuilt from completion history. */
export function affinityFrom(recents: RecentEntry[], categoryOf: (practiceId: string) => Category | undefined): Partial<Record<Category, number>> {
  const counts: Partial<Record<Category, number>> = {}
  for (const entry of recents) {
    const category = categoryOf(entry.practiceId)
    if (!category) continue
    counts[category] = (counts[category] ?? 0) + 1
  }
  const affinity: Partial<Record<Category, number>> = {}
  for (const [category, count] of Object.entries(counts)) {
    affinity[category as Category] = Math.min(1, count / AFFINITY_SATURATION)
  }
  return affinity
}

/**
 * How well this practice has actually worked for this person, 0..1.
 * Untried practices get a neutral prior so they are neither punished
 * for being unknown nor promoted above things known to work.
 */
export function personalFit(profile: Profile, practiceId: string): number {
  const o = profile.outcomes[practiceId]
  if (!o || o.n === 0) return UNTRIED_PRIOR
  return Math.min(1, Math.max(0, o.sum / o.n / RATING_MAX))
}

export function hasTried(profile: Profile, practiceId: string): boolean {
  const o = profile.outcomes[practiceId]
  return Boolean(o && o.n > 0)
}

/** A practice that repeatedly made things worse should stop being offered. */
export function isRetired(profile: Profile, practiceId: string): boolean {
  const o = profile.outcomes[practiceId]
  if (!o || o.n < RETIRE_MIN_TRIALS) return false
  return o.sum / o.n < RETIRE_BELOW
}

export function recordOutcome(profile: Profile, practiceId: string, rating: number): Profile {
  const prev = profile.outcomes[practiceId] ?? { n: 0, sum: 0 }
  return {
    ...profile,
    outcomes: {
      ...profile.outcomes,
      [practiceId]: { n: prev.n + 1, sum: prev.sum + Math.min(RATING_MAX, Math.max(0, rating)) },
    },
  }
}

export function timeBudgetFor(answers: NowAnswers, profile: Profile): number {
  // Early finishes are valid history, but must not teach a budget shorter
  // than any practice we can offer. An explicit time remains a hard limit.
  const shortestPractice = Math.min(...PRACTICES.flatMap((practice) => practice.durations))
  return answers.time ?? Math.max(shortestPractice, profile.typicalLength ?? DEFAULT_TIME)
}

/* ------------------------------------------------------------------ *
 * Stage 1 — eligibility
 *
 * Hard constraints only. These are booleans and never scores, so no
 * preference weight can resurrect a practice that has been gated out.
 * ------------------------------------------------------------------ */

export function isEligible(practice: Practice, profile: Profile, timeBudget: number): boolean {
  if (!isPracticeAvailable(practice.id)) return false
  if (profile.considerations.includes("panic") && practice.breathHolds) return false
  if (profile.considerations.includes("trauma") && practice.traumaSensitive) return false
  if (profile.limitations.includes("mobility") && practice.needsMovement) return false
  if (practice.religiousOnly && !profile.religiousOptIn) return false
  // Repeatedly made this person feel worse — stop offering it.
  if (isRetired(profile, practice.id)) return false
  // Never hand back a practice longer than the stated budget.
  if (!practice.durations.some((d) => d <= timeBudget)) return false
  return true
}

/** Longest duration that fits the budget. Only valid for eligible practices. */
export function fittingDuration(practice: Practice, timeBudget: number): number {
  const fitting = practice.durations.filter((d) => d <= timeBudget)
  return Math.max(...fitting)
}

/* ------------------------------------------------------------------ *
 * Stage 2 — fit, normalized 0..1
 * ------------------------------------------------------------------ */

export function isAcute(answers: NowAnswers, timeBudget: number): boolean {
  return (
    answers.feeling !== undefined &&
    ACUTE_FEELINGS.includes(answers.feeling) &&
    timeBudget <= ACUTE_TIME_LIMIT
  )
}

export function fit(
  practice: Practice,
  answers: NowAnswers,
  profile: Profile,
  timeBudget: number,
): number {
  const goal = deriveGoal(answers)
  const beginner = inferredExperience(profile.completions) === "new"

  let score = 0

  if (answers.feeling && practice.feelings.includes(answers.feeling)) {
    score += WEIGHTS.FEELING_MATCH
  }
  if (goal && practice.goals.includes(goal)) {
    score += WEIGHTS.GOAL_MATCH
  }
  if (isAcute(answers, timeBudget) && practice.acuteCalming) {
    score += WEIGHTS.ACUTE_BONUS
  }

  score += WEIGHTS.PERSONAL * personalFit(profile, practice.id)
  score += WEIGHTS.EVIDENCE * EVIDENCE_VALUE[practice.evidenceStrength]
  score += WEIGHTS.AFFINITY * affinityFor(profile, practice.category)

  if (beginner && practice.difficulty === "Gentle") {
    score += WEIGHTS.GENTLENESS
  }

  return score
}

/* ------------------------------------------------------------------ *
 * Stage 3 — selection
 * ------------------------------------------------------------------ */

export function recencyFactor(practiceId: string, recents: RecentEntry[], now: number): number {
  let factor = 1
  for (const entry of recents) {
    if (entry.practiceId !== practiceId) continue
    const age = now - Date.parse(entry.completedAt)
    if (!Number.isFinite(age) || age < 0) continue
    if (age < DAY_MS) factor = Math.min(factor, RECENT_24H)
    else if (age < 3 * DAY_MS) factor = Math.min(factor, RECENT_3D)
  }
  return factor
}

interface Scored {
  practice: Practice
  score: number
  /** True when this slot was spent on discovery rather than best-known fit. */
  explore?: boolean
}

/**
 * Stable pseudo-random ordering key. Ties were previously broken
 * alphabetically, which froze the same winners forever and made 81% of
 * top picks a function of spelling. Seeding by session count rotates
 * tied practices across sessions while staying fully deterministic.
 */
export function rotationKey(practiceId: string, seed: number): number {
  let h = 2166136261 ^ seed
  for (let i = 0; i < practiceId.length; i++) {
    h ^= practiceId.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

function byScoreThenRotation(seed: number) {
  return (a: Scored, b: Scored) =>
    b.score - a.score || rotationKey(a.practice.id, seed) - rotationKey(b.practice.id, seed)
}

/**
 * Greedy diversity: take the best, then the best from a category not yet
 * used, and so on. Repeats are allowed only once distinct categories run
 * out, so a thin catalog degrades rather than returning nothing.
 */
export function selectDiverse(scored: Scored[], limit: number, seed = 0): Scored[] {
  const ranked = [...scored].sort(byScoreThenRotation(seed))
  const picked: Scored[] = []
  const usedCategories = new Set<Category>()

  for (const candidate of ranked) {
    if (picked.length >= limit) break
    if (usedCategories.has(candidate.practice.category)) continue
    picked.push(candidate)
    usedCategories.add(candidate.practice.category)
  }

  if (picked.length < limit) {
    const alreadyPicked = new Set(picked.map((p) => p.practice.id))
    for (const candidate of ranked) {
      if (picked.length >= limit) break
      if (alreadyPicked.has(candidate.practice.id)) continue
      picked.push(candidate)
    }
  }

  return picked
}

/**
 * Fill the final slot with the best practice this person has never tried,
 * from a category not already on screen.
 *
 * This is the only mechanism that lets someone discover what works for
 * them rather than what works on average. It is deliberately capped at
 * one slot, and suppressed entirely during acute distress — when someone
 * is in a bad moment, the whole screen goes to best-known help.
 */
export function selectWithExploration(
  scored: Scored[],
  profile: Profile,
  limit: number,
  { allowExplore, seed }: { allowExplore: boolean; seed: number },
): Scored[] {
  if (!allowExplore || limit < 2) return selectDiverse(scored, limit, seed)

  const exploitSlots = limit - 1
  const exploited = selectDiverse(scored, exploitSlots, seed)
  const usedCategories = new Set(exploited.map((p) => p.practice.category))
  const usedIds = new Set(exploited.map((p) => p.practice.id))

  const novel = [...scored]
    .filter(
      (c) =>
        !usedIds.has(c.practice.id) &&
        !usedCategories.has(c.practice.category) &&
        !hasTried(profile, c.practice.id),
    )
    .sort(byScoreThenRotation(seed))[0]

  if (novel) return [...exploited, { ...novel, explore: true }]

  // Nothing new left to offer — fall back to a normal third pick.
  return selectDiverse(scored, limit, seed)
}

/* ------------------------------------------------------------------ *
 * Reasons
 * ------------------------------------------------------------------ */

const FEELING_LABEL: Record<Feeling, string> = {
  anxious: "anxious",
  restless: "restless",
  sad: "low",
  unmotivated: "unmotivated",
  overwhelmed: "overwhelmed",
  lonely: "lonely",
  calm: "calm",
  focused: "focused",
}

/**
 * Say what makes THIS practice different from the other two on screen.
 *
 * The previous version described the query instead ("well suited when you
 * feel anxious and want stress relief"), which is equally true of every
 * card — so all three carried identical text and the diversity the
 * selector worked to create was invisible to the reader.
 */
export function buildReason(
  practice: Practice,
  answers: NowAnswers,
  timeBudget: number,
): string {
  // The acute claim is genuinely distinguishing: it says why this practice
  // beats the alternatives in this particular moment, not merely that it
  // matches the query.
  if (isAcute(answers, timeBudget) && practice.acuteCalming && answers.feeling) {
    return `In head-to-head research, brief breathing like this calms an ${FEELING_LABEL[answers.feeling]} moment faster than meditation.`
  }
  // Each practice's tagline describes the practice itself, so no two cards
  // can end up saying the same thing.
  return practice.tagline
}

/* ------------------------------------------------------------------ *
 * Entry point
 * ------------------------------------------------------------------ */

export function recommend(
  answers: NowAnswers,
  profile: Profile,
  recents: RecentEntry[] = [],
  now: number = Date.now(),
  catalog: Practice[] = PRACTICES,
  includeMore = false,
): Recommendation[] {
  const timeBudget = timeBudgetFor(answers, profile)

  const scored: Scored[] = catalog
    .filter((practice) => isEligible(practice, profile, timeBudget))
    .map((practice) => ({
      practice,
      score: fit(practice, answers, profile, timeBudget) * recencyFactor(practice.id, recents, now),
    }))

  // Discovery is a luxury of calm moments; in acute distress every slot
  // goes to the best help we know of.
  const allowExplore = !isAcute(answers, timeBudget)

  const top = selectWithExploration(scored, profile, 3, {
    allowExplore,
    seed: profile.completions,
  })
  const selected = includeMore ? [...top, ...scored.filter(item => !top.some(p => p.practice.id === item.practice.id)).sort(byScoreThenRotation(profile.completions))] : top
  return selected.map(({ practice, score, explore }) => ({
    practice,
    score,
    explore: Boolean(explore),
    reason: profile.outcomes[practice.id] && profile.outcomes[practice.id].sum / profile.outcomes[practice.id].n >= 2
      ? "You found this helpful before. " + buildReason(practice, answers, timeBudget)
      : buildReason(practice, answers, timeBudget),
    duration: fittingDuration(practice, timeBudget),
  }))
}

/** Gentle care note shown when the situation suggests first-line clinical care. */
export function careNote(answers: NowAnswers, profile: Profile): string | null {
  const goal = deriveGoal(answers)
  if (goal === "sleep" && profile.considerations.includes("sleep")) {
    return "For ongoing sleep trouble, the most effective treatment is CBT-I with a professional. These practices are gentle companions, not a replacement."
  }
  if (
    profile.considerations.includes("low-mood") &&
    (answers.feeling === "sad" || goal === "emotional-balance")
  ) {
    return "If low mood has been with you a while, these practices work best alongside proper support. You deserve both."
  }
  return null
}

/**
 * Synthetic-user simulation.
 *
 * Each simulated person has hidden "true" efficacy for every practice —
 * what actually works for THEM, which the app cannot see and must
 * discover. We run them through many sessions and measure how fast the
 * app finds their personal repertoire.
 *
 *   control = old behaviour: no learning, no exploration, alphabetical ties
 *   treatment = explore slot + outcome ratings + rotation
 */
import { describe, it, expect } from "vitest"
import { writeFileSync } from "node:fs"
import { PRACTICES, type Feeling } from "../lib/practice-data"
import {
  createProfile, fit, isEligible, timeBudgetFor, isAcute,
  recordOutcome, selectWithExploration,
  type Profile,
} from "../lib/recommend"

const FEELINGS: Feeling[] = ["anxious","resentment","guilt","boredom","overwhelmed","lonely","insecurity","frustrated"]
const TIMES = [2, 5, 10, 20]
const SESSIONS = 30
const USERS = 300
const RATING_GOOD = 2   // "Better" or above
const REPERTOIRE = 3    // practices that must reach RATING_GOOD

/** Deterministic RNG so results are reproducible. */
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

const EVIDENCE_PRIOR: Record<string, number> = {
  Strong: 0.85, Moderate: 0.7, Emerging: 0.55, Mixed: 0.5, Traditional: 0.45,
}

/**
 * A person's hidden truth: which practices actually help THEM.
 *
 * Modelled as part population effect (the science is real and partially
 * predictive) and part individual variation (which is the whole reason
 * goal 2 exists). If the personal share were zero, discovery would be
 * pointless; if the population share were zero, the catalog would be.
 */
function makeUser(seed: number) {
  const r = rng(seed)
  const catBias = new Map<string, number>()
  for (const p of PRACTICES) if (!catBias.has(p.category)) catBias.set(p.category, r())
  const truth = new Map<string, number>()
  for (const p of PRACTICES) {
    const population = EVIDENCE_PRIOR[p.evidenceStrength] ?? 0.5
    const personal = 0.6 * catBias.get(p.category)! + 0.4 * r()
    truth.set(p.id, Math.min(1, Math.max(0, 0.45 * population + 0.55 * personal)))
  }
  return { r, truth }
}

/** Rate a session: hidden truth plus noise, on the app's 0..3 scale. */
function rate(truth: number, r: () => number): number {
  const noisy = truth + (r() - 0.5) * 0.4
  return Math.max(0, Math.min(3, Math.round(noisy * 3)))
}

type Arm = "control" | "treatment"

function recommendFor(arm: Arm, feeling: Feeling, time: number, profile: Profile) {
  const budget = timeBudgetFor({ feeling, time }, profile)
  const scored = PRACTICES
    .filter((p) => isEligible(p, profile, budget))
    .map((p) => ({ practice: p, score: fit(p, { feeling, time }, profile, budget) }))

  if (arm === "control") {
    // old behaviour: alphabetical tiebreak, no exploration
    const ranked = [...scored].sort((a, b) => b.score - a.score || a.practice.id.localeCompare(b.practice.id))
    const picked: typeof scored = []
    const used = new Set<string>()
    for (const c of ranked) {
      if (picked.length >= 3) break
      if (used.has(c.practice.category)) continue
      picked.push(c); used.add(c.practice.category)
    }
    return picked
  }
  return selectWithExploration(scored, profile, 3, {
    allowExplore: !isAcute({ feeling, time }, budget),
    seed: profile.completions,
  })
}

function runArm(arm: Arm, users: number) {
  const sessionsToRepertoire: number[] = []
  let neverReached = 0
  const distinctTried: number[] = []
  const lateRatings: number[] = []
  const acuteRatings: number[] = []
  const everShown = new Set<string>()

  for (let u = 0; u < users; u++) {
    const { r, truth } = makeUser(u + 1)
    let profile = createProfile()
    const tried = new Set<string>()
    const confirmedGood = new Set<string>()
    let reachedAt = -1

    for (let session = 0; session < SESSIONS; session++) {
      const feeling = FEELINGS[Math.floor(r() * FEELINGS.length)]
      const time = TIMES[Math.floor(r() * TIMES.length)]
      const recs = recommendFor(arm, feeling, time, profile)
      if (!recs.length) continue
      recs.forEach((x) => everShown.add(x.practice.id))

      // People mostly pick the first card, sometimes the second or third.
      const roll = r()
      const idx = roll < 0.6 ? 0 : roll < 0.85 ? 1 : 2
      const chosen = recs[Math.min(idx, recs.length - 1)]

      const rating = rate(truth.get(chosen.practice.id)!, r)
      tried.add(chosen.practice.id)

      // Control collects no feedback — that is the point of the comparison.
      if (arm === "treatment") profile = recordOutcome(profile, chosen.practice.id, rating)
      profile = { ...profile, completions: profile.completions + 1 }

      if (session >= SESSIONS - 10) lateRatings.push(rating)
      const budget = timeBudgetFor({ feeling, time }, profile)
      if (isAcute({ feeling, time }, budget)) acuteRatings.push(rating)

      if (rating >= RATING_GOOD) confirmedGood.add(chosen.practice.id)
      if (reachedAt < 0 && confirmedGood.size >= REPERTOIRE) reachedAt = session + 1
    }

    if (reachedAt > 0) sessionsToRepertoire.push(reachedAt)
    else neverReached++
    distinctTried.push(tried.size)
  }

  const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0)
  return {
    medianSessions: sessionsToRepertoire.sort((a, b) => a - b)[Math.floor(sessionsToRepertoire.length / 2)] ?? Infinity,
    reachedPct: Math.round(((users - neverReached) / users) * 100),
    distinctTried: mean(distinctTried),
    lateRating: mean(lateRatings),
    acuteRating: mean(acuteRatings),
    catalogShown: everShown.size,
  }
}

describe("simulation", () => {
  it("compares control vs treatment", () => {
    const control = runArm("control", USERS)
    const treatment = runArm("treatment", USERS)

    const pct = (a: number, b: number) => {
      const d = ((b - a) / (a || 1)) * 100
      return `${d >= 0 ? "+" : ""}${d.toFixed(0)}%`
    }
    const row = (label: string, a: number, b: number, better: "up" | "down") => {
      const improved = better === "up" ? b > a : b < a
      return `${label.padEnd(34)} ${String(a.toFixed(1)).padStart(8)} ${String(b.toFixed(1)).padStart(10)}   ${pct(a,b).padStart(6)}  ${improved ? "✓" : "·"}`
    }

    const out = [
      "",
      "=".repeat(72),
      `SIMULATION — ${USERS} synthetic users × ${SESSIONS} sessions, ${PRACTICES.length} practices`,
      "=".repeat(72),
      "",
      `${"metric".padEnd(34)} ${"control".padStart(8)} ${"treatment".padStart(10)}   ${"delta".padStart(6)}`,
      "-".repeat(72),
      row("median sessions to repertoire", control.medianSessions, treatment.medianSessions, "down"),
      row("% who ever build a repertoire", control.reachedPct, treatment.reachedPct, "up"),
      row("distinct practices tried", control.distinctTried, treatment.distinctTried, "up"),
      row("mean rating, last 10 sessions", control.lateRating, treatment.lateRating, "up"),
      row("mean rating, acute sessions", control.acuteRating, treatment.acuteRating, "up"),
      row("catalog surfaced (of " + PRACTICES.length + ")", control.catalogShown, treatment.catalogShown, "up"),
      "",
      "repertoire = 3 practices the person has tried whose true efficacy is 'better' or above",
      "acute = anxious/overwhelmed at <=5min, where exploration is suppressed",
      "=".repeat(72),
      "",
    ].join("\n")

    writeFileSync("eval/simulation.txt", out)

    // Treatment must not make the acute case worse — that is the ethical guardrail.
    expect(treatment.acuteRating).toBeGreaterThanOrEqual(control.acuteRating - 0.05)
  })
})

/**
 * Evaluation harness — NOT a pass/fail unit test suite.
 *
 * Sweeps the entire reachable input space and reports structural properties
 * of the recommender: catalog coverage, score-tie rate, input sensitivity,
 * and exhaustive safety-gate verification. Run with:
 *
 *   npx vitest run eval/ --reporter=basic
 */
import { describe, it, expect } from "vitest"
import { writeFileSync } from "node:fs"
import { PRACTICES, type Feeling, type Goal } from "../lib/practice-data"
import {
  recommend,
  fit,
  isEligible,
  createProfile,
  deriveGoal,
  timeBudgetFor,
  type Profile,
} from "../lib/recommend"

const FEELINGS: Feeling[] = [
  "anxious", "resentment", "guilt", "boredom", "overwhelmed", "lonely", "insecurity", "frustrated",
]
const TIMES = [2, 5, 10, 20]
const GOALS: Goal[] = [
  "sleep", "focus", "emotional-balance", "energy", "reflection", "creativity", "confidence", "stress-relief",
]
const NOW = Date.parse("2026-08-14T12:00:00.000Z")

/** Every profile shape a real user can be in. */
function profileVariants(): { label: string; profile: Profile }[] {
  const out: { label: string; profile: Profile }[] = []
  for (const panic of [false, true])
    for (const trauma of [false, true])
      for (const mobility of [false, true])
        for (const religious of [false, true]) {
          const considerations: string[] = []
          if (panic) considerations.push("panic")
          if (trauma) considerations.push("trauma")
          const label =
            [panic && "panic", trauma && "trauma", mobility && "mobility", religious && "prayer-ok"]
              .filter(Boolean).join("+") || "cold"
          out.push({
            label,
            profile: createProfile({
              considerations,
              limitations: mobility ? ["mobility"] : [],
              religiousOptIn: religious,
            }),
          })
        }
  return out
}

const report: string[] = []
const log = (s = "") => report.push(s)

describe("recommender sweep", () => {
  it("produces a structural report", () => {
    const variants = profileVariants()

    /* ---------- A. Catalog coverage ---------- */
    const seen = new Map<string, number>()
    const seenTop1 = new Map<string, number>()
    let scenarios = 0

    for (const { profile } of variants)
      for (const feeling of FEELINGS)
        for (const time of TIMES) {
          const recs = recommend({ feeling, time }, profile, [], NOW)
          scenarios++
          recs.forEach((r, i) => {
            seen.set(r.practice.id, (seen.get(r.practice.id) ?? 0) + 1)
            if (i === 0) seenTop1.set(r.practice.id, (seenTop1.get(r.practice.id) ?? 0) + 1)
          })
        }

    const never = PRACTICES.filter((p) => !seen.has(p.id))
    const neverFirst = PRACTICES.filter((p) => !seenTop1.has(p.id))

    log(`\n${"=".repeat(64)}`)
    log(`A. CATALOG COVERAGE   (${scenarios} scenarios, ${PRACTICES.length} practices)`)
    log("=".repeat(64))
    log(`reachable at all:      ${seen.size}/${PRACTICES.length}`)
    log(`reachable as top pick: ${seenTop1.size}/${PRACTICES.length}`)
    if (never.length) {
      log(`\nNEVER RECOMMENDED (dead catalog weight):`)
      never.forEach((p) => log(`   ✗ ${p.name}  (${p.category}, ${p.evidenceStrength})`))
    }
    if (neverFirst.length) {
      log(`\nNever reaches #1 (${neverFirst.length}):`)
      neverFirst.forEach((p) => log(`   · ${p.name}  (${p.category})`))
    }

    /* ---------- B. Tie rate ---------- */
    let tiedTop = 0, total = 0
    const tieExamples: string[] = []
    for (const feeling of FEELINGS)
      for (const time of TIMES) {
        const budget = timeBudgetFor({ feeling, time }, createProfile())
        const scored = PRACTICES
          .filter((p) => isEligible(p, createProfile(), budget))
          .map((p) => ({ p, s: fit(p, { feeling, time }, createProfile(), budget) }))
          .sort((a, b) => b.s - a.s)
        total++
        if (scored.length > 1 && Math.abs(scored[0].s - scored[1].s) < 1e-9) {
          tiedTop++
          if (tieExamples.length < 5)
            tieExamples.push(
              `   ${feeling}/${time}min: ${scored[0].p.name} = ${scored[1].p.name} (both ${scored[0].s.toFixed(3)})`,
            )
        }
      }

    log(`\n${"=".repeat(64)}`)
    log(`B. SCORE TIES AT #1`)
    log("=".repeat(64))
    log(`${tiedTop}/${total} scenarios (${Math.round((tiedTop / total) * 100)}%) have an exact tie for top pick`)
    log(`→ decided by alphabetical id, not by fit`)
    tieExamples.forEach((e) => log(e))

    /* ---------- C. Input sensitivity ---------- */
    log(`\n${"=".repeat(64)}`)
    log(`C. DOES EACH INPUT ACTUALLY CHANGE ANYTHING?`)
    log("=".repeat(64))

    const cold = createProfile()
    let timeChanged = 0
    for (const feeling of FEELINGS) {
      const at5 = recommend({ feeling, time: 5 }, cold, [], NOW).map((r) => r.practice.id).join()
      const at20 = recommend({ feeling, time: 20 }, cold, [], NOW).map((r) => r.practice.id).join()
      if (at5 !== at20) timeChanged++
    }
    log(`time  5min vs 20min changed results for ${timeChanged}/${FEELINGS.length} feelings`)

    let goalChanged = 0, goalTests = 0
    for (const feeling of FEELINGS)
      for (const goal of GOALS) {
        const base = recommend({ feeling, time: 10 }, cold, [], NOW).map((r) => r.practice.id).join()
        const withGoal = recommend({ feeling, goal, time: 10 }, cold, [], NOW).map((r) => r.practice.id).join()
        goalTests++
        if (base !== withGoal) goalChanged++
      }
    log(`goal  override changed results in ${goalChanged}/${goalTests} feeling×goal combos (${Math.round(goalChanged/goalTests*100)}%)`)

    const distinctByFeeling = new Set(
      FEELINGS.map((f) => recommend({ feeling: f, time: 10 }, cold, [], NOW).map((r) => r.practice.id).join()),
    )
    log(`feeling  ${FEELINGS.length} feelings produce ${distinctByFeeling.size} distinct result sets at 10min`)

    /* ---------- D. Derived-goal collapse ---------- */
    const derived = new Map<string, string[]>()
    FEELINGS.forEach((f) => {
      const g = deriveGoal({ feeling: f })!
      derived.set(g, [...(derived.get(g) ?? []), f])
    })
    log(`\n8 feelings collapse to ${derived.size} derived goals:`)
    derived.forEach((fs, g) => log(`   ${g.padEnd(18)} ← ${fs.join(", ")}`))

    /* ---------- E. Safety, exhaustive ---------- */
    log(`\n${"=".repeat(64)}`)
    log(`E. SAFETY GATES (exhaustive)`)
    log("=".repeat(64))
    let checks = 0
    const leaks: string[] = []
    for (const { label, profile } of variants)
      for (const feeling of FEELINGS)
        for (const time of TIMES) {
          for (const r of recommend({ feeling, time }, profile, [], NOW)) {
            checks++
            const p = r.practice
            if (profile.considerations.includes("panic") && p.breathHolds) leaks.push(`${label}: ${p.name} breathHolds`)
            if (profile.considerations.includes("trauma") && p.traumaSensitive) leaks.push(`${label}: ${p.name} traumaSensitive`)
            if (profile.limitations.includes("mobility") && p.needsMovement) leaks.push(`${label}: ${p.name} needsMovement`)
            if (p.religiousOnly && !profile.religiousOptIn) leaks.push(`${label}: ${p.name} religious`)
            if (r.duration > time) leaks.push(`${label}: ${p.name} duration ${r.duration} > budget ${time}`)
          }
        }
    log(`${checks} recommendation-level assertions across ${variants.length} profile shapes`)
    log(leaks.length === 0 ? `✓ zero safety leaks` : `✗ ${leaks.length} LEAKS:\n${leaks.slice(0, 10).join("\n")}`)
    expect(leaks).toEqual([])

    /* ---------- F. Degenerate results ---------- */
    log(`\n${"=".repeat(64)}`)
    log(`F. RESULT QUALITY`)
    log("=".repeat(64))
    let under3 = 0, dupReason = 0, cases = 0
    const thinCases: string[] = []
    for (const { label, profile } of variants)
      for (const feeling of FEELINGS)
        for (const time of TIMES) {
          const recs = recommend({ feeling, time }, profile, [], NOW)
          cases++
          if (recs.length < 3) {
            under3++
            if (thinCases.length < 6) thinCases.push(`   ${label} / ${feeling} / ${time}min → only ${recs.length}`)
          }
          const reasons = recs.map((r) => r.reason)
          if (new Set(reasons).size < reasons.length) dupReason++
        }
    log(`fewer than 3 results:      ${under3}/${cases} (${Math.round(under3/cases*100)}%)`)
    thinCases.forEach((c) => log(c))
    log(`duplicate reason text:     ${dupReason}/${cases} (${Math.round(dupReason/cases*100)}%)`)

    /* ---------- G. Face validity ---------- */
    log(`\n${"=".repeat(64)}`)
    log(`G. WHAT YOU ACTUALLY GET (cold profile, 5 min)`)
    log("=".repeat(64))
    for (const feeling of FEELINGS) {
      const recs = recommend({ feeling, time: 5 }, cold, [], NOW)
      log(`\n${feeling.toUpperCase()}`)
      recs.forEach((r, i) => log(`  ${i + 1}. ${r.practice.name.padEnd(30)} ${r.practice.category.padEnd(14)} ${r.score.toFixed(3)}`))
    }

    log(`\n${"=".repeat(64)}\n`)
    writeFileSync("eval/report.txt", report.join("\n"))
  })
})

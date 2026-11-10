import { describe, expect, it } from "vitest"
import { PRACTICES } from "./practice-data"
import { breathCue, DEFERRED_GUIDANCE, PRACTICE_GUIDANCE } from "./practice-guidance"

describe("guidance coverage", () => {
  it("covers 42 practices and explicitly defers the remaining three", () => {
    const active = Object.keys(PRACTICE_GUIDANCE)
    const deferred = Object.keys(DEFERRED_GUIDANCE)
    expect(active).toHaveLength(42)
    expect(deferred).toHaveLength(3)
    expect(active.filter(id => deferred.includes(id))).toEqual([])
    expect([...active, ...deferred].sort()).toEqual(PRACTICES.map(p => p.id).sort())
    for (const guide of Object.values(PRACTICE_GUIDANCE)) {
      expect(guide.preparation).toBeTruthy()
      expect(guide.closing).toBeTruthy()
      expect(guide.steps.length).toBeGreaterThan(0)
      if (guide.mode === "paced") expect(guide.phases?.every(p => p.seconds > 0)).toBe(true)
    }
  })

  it("repeats breathing phases in seconds, independent of session length", () => {
    const phases = PRACTICE_GUIDANCE["resonance-breathing"].phases!
    expect(breathCue(phases, 0).phase.title).toBe("Inhale")
    expect(breathCue(phases, 4).remaining).toBe(1)
    expect(breathCue(phases, 5).phase.title).toBe("Exhale")
    expect(breathCue(phases, 10).phase.title).toBe("Inhale")
    expect(breathCue(phases, 595).phase.title).toBe("Exhale")
  })

  it("includes box breathing's distinct post-exhale pause", () => {
    const phases = PRACTICE_GUIDANCE["box-breathing"].phases!
    expect([0, 4, 8, 12, 16].map(t => breathCue(phases, t).phase.title))
      .toEqual(["Inhale", "Hold", "Exhale", "Pause", "Inhale"])
  })
})

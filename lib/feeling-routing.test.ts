import { describe, expect, it } from "vitest"
import { FEELING_OPTIONS, PRACTICES } from "./practice-data"
import { PRIMARY_PRACTICES } from "./feeling-support"
import { STATE_PRACTICES } from "./state-practices"
import { PRACTICE_GUIDANCE } from "./practice-guidance"
import { createProfile, recommend } from "./recommend"

describe("eight-state routing", () => {
  it("offers exactly the requested states in order", () => {
    expect(FEELING_OPTIONS.map(o => o.label)).toEqual([
      "Anxiety", "Frustration", "Loneliness", "Overwhelm", "Guilt", "Boredom", "Resentment", "Insecurity",
    ])
  })
  for (const { value: feeling } of FEELING_OPTIONS) {
    it(`${feeling} has relevant, runnable options at every time budget`, () => {
      for (const time of [2, 5, 10, 20]) {
        for (const profile of [createProfile(), createProfile({ considerations: ["panic", "trauma"], limitations: ["mobility"] })]) {
          const results = recommend({ feeling, time }, profile)
          expect(results.length).toBeGreaterThan(0)
          for (const { practice, duration, explore } of results) {
            if (!explore) expect(practice.feelings).toContain(feeling)
            expect(duration).toBeLessThanOrEqual(time)
            expect(PRACTICE_GUIDANCE[practice.id]).toBeDefined()
          }
        }
      }
      const defaults = recommend({ feeling }, createProfile())
      expect(defaults).toHaveLength(3)
      expect(defaults.some(r => PRIMARY_PRACTICES[feeling].includes(r.practice.id))).toBe(true)
    })
  }
  it("keeps the relevant pick first and labels cross-state discovery", () => {
    const relevant = PRACTICES.find(p => p.id === "repair-with-care")!
    const unrelated = PRACTICES.find(p => p.id === "cyclic-sighing")!
    const results = recommend({ feeling: "guilt" }, createProfile(), [], Date.now(), [relevant, unrelated])
    expect(results.map(r => r.practice.id)).toEqual([relevant.id, unrelated.id])
    expect(results[0].explore).toBe(false)
    expect(results[1].explore).toBe(true)
  })
  it("provides complete guidance for each new exercise", () => {
    for (const practice of STATE_PRACTICES) {
      expect(PRACTICE_GUIDANCE[practice.id].steps).toEqual(practice.howTo)
      expect(PRACTICE_GUIDANCE[practice.id].closing).toBeTruthy()
    }
  })
})

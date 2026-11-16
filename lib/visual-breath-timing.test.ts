import { describe, expect, it } from "vitest"
import { nostrilCue, sighExpansion } from "./visual-breath-timing"

describe("visual breath timing", () => {
  it("alternates sides over 4/8/4/8 without a hold", () => {
    expect([0, 4, 12, 16, 24].map(t => nostrilCue(t).index)).toEqual([0, 1, 2, 3, 0])
  })
  it("makes the second sip quick and keeps the exhale continuous", () => {
    expect(sighExpansion(2)).toBe(.25)
    expect(sighExpansion(2.18)).toBeCloseTo(.35)
    expect(sighExpansion(3)).toBeCloseTo(.35)
    expect(sighExpansion(5)).toBeLessThan(sighExpansion(3))
    expect(sighExpansion(8)).toBe(0)
  })
})

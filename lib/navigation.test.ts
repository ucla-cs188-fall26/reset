import { describe, expect, it } from "vitest"
import { backTarget, type Screen } from "./navigation"

describe("backTarget", () => {
  it("returns to the question screen from results and finish", () => {
    expect(backTarget("results", "results")).toBe("now")
    expect(backTarget("finish", "results")).toBe("now")
  })

  it("returns detail to wherever it was opened from", () => {
    expect(backTarget("detail", "results")).toBe("results")
    expect(backTarget("detail", "now")).toBe("now")
    expect(backTarget("detail", "library")).toBe("library")
    expect(backTarget("library", "library")).toBe("now")
  })

  it("exits the app from the question screen", () => {
    expect(backTarget("now", "results")).toBeNull()
  })

  it("never strands the user on an unreachable screen", () => {
    const screens: Screen[] = ["now", "results", "library", "detail", "finish"]
    for (const screen of screens) {
      const target = backTarget(screen, "results")
      if (target !== null) expect(screens).toContain(target)
    }
  })
})

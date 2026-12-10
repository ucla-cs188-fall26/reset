import { describe, expect, it } from "vitest"
import { interpretFeelingInput } from "./feeling-input"
import { createProfile, recommend } from "./recommend"

describe("free-text feelings", () => {
  it("supports needs outside the eight home choices", () => {
    expect(interpretFeelingInput("I’m exhausted and can’t sleep")).toEqual({ feeling: undefined, goal: "sleep" })
    expect(interpretFeelingInput("I keep getting distracted while studying")).toMatchObject({ goal: "focus" })
    expect(interpretFeelingInput("I feel sad and isolated")).toMatchObject({ feeling: "lonely" })
  })

  it("combines a feeling and an explicit goal", () => {
    expect(interpretFeelingInput("I feel lonely and need confidence")).toEqual({ feeling: "lonely", goal: "confidence" })
    expect(interpretFeelingInput("I'm burned-out and need to focus")).toEqual({ feeling: "overwhelmed", goal: "focus" })
  })

  it("does not invent a match for blank or unknown descriptions", () => {
    for (const text of ["", "   ", "xyz", "hello"]) expect(interpretFeelingInput(text)).toBeNull()
  })

  it("retains safety gates for typed requests", () => {
    const answers = interpretFeelingInput("I feel anxious")!
    const results = recommend(answers, createProfile({ considerations: ["panic"] }), [], Date.now())
    expect(results.length).toBeGreaterThan(0)
    expect(results.every(result => !result.practice.breathHolds)).toBe(true)
  })
})

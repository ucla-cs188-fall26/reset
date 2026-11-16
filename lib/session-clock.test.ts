import { describe, expect, it } from "vitest"
import {
  createSessionClock,
  elapsedSeconds,
  guidedStepIndex,
  pauseSessionClock,
  remainingSeconds,
  resumeSessionClock,
} from "./session-clock"

describe("session clock", () => {
  it("derives remaining time from the deadline after a delayed callback", () => {
    const clock = createSessionClock(120, 1_000)

    expect(remainingSeconds(clock, 31_000)).toBe(90)
    expect(remainingSeconds(clock, 121_000)).toBe(0)
  })

  it("freezes while paused and resumes from the frozen duration", () => {
    const running = createSessionClock(60, 0)
    const paused = pauseSessionClock(running, 20_000)

    expect(remainingSeconds(paused, 50_000)).toBe(40)

    const resumed = resumeSessionClock(paused, 50_000)
    expect(remainingSeconds(resumed, 60_000)).toBe(30)
  })

  it("reports elapsed time without exceeding the session duration", () => {
    const clock = createSessionClock(60, 0)

    expect(elapsedSeconds(clock, 15_000)).toBe(15)
    expect(elapsedSeconds(clock, 90_000)).toBe(60)
  })

  it("distributes guidance steps across the full session", () => {
    expect(guidedStepIndex(120, 120, 5)).toBe(0)
    expect(guidedStepIndex(120, 72, 5)).toBe(2)
    expect(guidedStepIndex(120, 1, 5)).toBe(4)
    expect(guidedStepIndex(120, 0, 5)).toBe(4)
  })
})

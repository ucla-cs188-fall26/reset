import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { breathCue, PRACTICE_GUIDANCE } from "@/lib/practice-guidance"
import { BreathingPacer } from "./breathing-pacer"

for (const id of ["box-breathing", "4-7-8-breathing", "resonance-breathing"]) {
  it(`${id} expands, holds and contracts at its authored boundaries`, () => {
    const phases = PRACTICE_GUIDANCE[id].phases!
    const { rerender } = render(<BreathingPacer cue={breathCue(phases, 0)} />)
    let seconds = 0
    for (const phase of phases) {
      rerender(<BreathingPacer cue={breathCue(phases, seconds + phase.seconds / 2)} />)
      expect(screen.getByRole("img")).toHaveAttribute("aria-label", `${phase.title} breathing guide`)
      expect(screen.getByTestId("breathing-pacer")).toHaveAttribute("r", String(phase.title === "Hold" ? 75 : phase.title === "Pause" ? 35 : 55))
      seconds += phase.seconds
    }
    rerender(<BreathingPacer cue={breathCue(phases, seconds)} />)
    expect(screen.getByTestId("breathing-pacer")).toHaveAttribute("r", "35")
  })
}

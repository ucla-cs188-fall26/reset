"use client"

import { useReducedMotion } from "motion/react"
import type { breathCue } from "@/lib/practice-guidance"

/** Receives the exact cue used by the session heading and countdown. */
export function BreathingPacer({ cue }: { cue: ReturnType<typeof breathCue> }) {
  const reduced = useReducedMotion()
  const title = cue.phase.title
  const expansion = title === "Inhale" ? cue.progress : title === "Exhale" ? 1 - cue.progress : title === "Hold" ? 1 : 0
  return <svg viewBox="0 0 200 200" className="mx-auto h-48 w-48" role="img" aria-label={`${title} breathing guide`}>
    <circle cx="100" cy="100" r="80" className="fill-secondary" />
    <circle data-testid="breathing-pacer" cx="100" cy="100" r={reduced ? 55 : 35 + 40 * expansion} className="fill-primary" />
  </svg>
}

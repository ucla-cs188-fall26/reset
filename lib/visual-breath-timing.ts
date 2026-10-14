/** No retention: inhale left, exhale right, inhale right, exhale left. */
export function nostrilCue(seconds: number, inhale = 4, exhale = 8) {
  const durations = [inhale, exhale, inhale, exhale]
  let offset = Math.max(0, seconds) % (2 * (inhale + exhale))
  for (const [index, duration] of durations.entries()) {
    if (offset < duration) return { index, remaining: Math.ceil(duration - offset) }
    offset -= duration
  }
  return { index: 0, remaining: inhale }
}

export function sighExpansion(seconds: number) {
  const t = Math.max(0, seconds) % 8
  if (t < 2) return t / 2 * .25
  // A distinct quick second sip, then a brief plateau before the long exhale.
  if (t < 3) return .25 + .1 * (1 - Math.pow(1 - Math.min(1, (t - 2) / .18), 3))
  return .35 * (1 - (t - 3) / 5)
}

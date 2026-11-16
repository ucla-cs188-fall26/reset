/** Parked practices retain their content and history for possible future use. */
const PARKED_PRACTICES = new Set([
  "autogenic-training",
  "gentle-stretching",
  "qigong-flow",
  "bhastrika",
  "body-scan",
  "yoga-nidra",
])

export function isPracticeAvailable(id: string): boolean {
  return !PARKED_PRACTICES.has(id)
}

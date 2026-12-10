import type { Feeling, Goal } from "./practice-data"
import type { NowAnswers } from "./recommend"

// Local phrase matching keeps personal descriptions on the device. This is
// deliberately a vocabulary match, not a diagnosis or a language model.
const feelings: [Feeling, RegExp][] = [
  ["overwhelmed", /\b(overwhelmed?|overloaded?|too much|burn(?:ed|t)? out|burnout)\b/],
  ["anxious", /\b(anxious|anxiety|worried|worry|worrying|nervous|panic|panicky|stressed?|tense|restless)\b/],
  ["lonely", /\b(lonely|alone|isolated|disconnected|sad|sadness|down|low mood|heartbroken|grief|grieving)\b/],
  ["frustrated", /\b(frustrated|frustrating|frustration|angry|anger|annoyed|irritated|irritable)\b/],
  ["insecurity", /\b(insecure|insecurity|self doubt|unconfident|not good enough)\b/],
  ["guilt", /\b(guilt|guilty|ashamed|shame|regret)\b/],
  ["resentment", /\b(resentful|resentment|bitter|jealous|envy)\b/],
  ["boredom", /\b(bored|boredom|unmotivated|uninspired|stuck)\b/],
]

const goals: [Goal, RegExp][] = [
  ["sleep", /\b(sleep|sleeping|insomnia|bedtime|wind down)\b/],
  ["focus", /\b(focus|concentrate|concentration|distracted|distraction|scattered|study|studying)\b/],
  ["confidence", /\b(confidence|confident|self esteem)\b/],
  ["energy", /\b(tired|exhausted|fatigue|fatigued|drained|sluggish|energy|motivation)\b/],
  ["creativity", /\b(creative|creativity|ideas|inspiration)\b/],
  ["reflection", /\b(reflect|reflection|process|meaning|purpose|clarity)\b/],
  ["stress-relief", /\b(calm|relax|relaxation|settle|stress relief)\b/],
  ["emotional-balance", /\b(emotional|balance|mood|feel better)\b/],
]

export function interpretFeelingInput(input: string): NowAnswers | null {
  const text = input.toLowerCase().replace(/[’']/g, "").replace(/[-–—]/g, " ").trim()
  const feeling = feelings.find(([, pattern]) => pattern.test(text))?.[0]
  const goal = goals.find(([, pattern]) => pattern.test(text))?.[0]
  if (!feeling && !goal) return null
  return { feeling, goal }
}

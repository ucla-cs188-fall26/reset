import type { Feeling } from "./practice-data"

/** Support direction, not a diagnosis or promise of benefit. */
export const FEELING_SUPPORT: Record<Feeling, string> = {
  anxious: "Start with a little steadiness, then give the worry somewhere to go. You can choose movement or writing if focusing on breathing feels uncomfortable.",
  frustrated: "Make room for the tension, then identify the obstacle and one thing you can influence.",
  lonely: "A moment of kindness can help you prepare for connection. Consider one safe person or shared activity, without pressure to reach out immediately.",
  overwhelmed: "You do not have to solve everything now. Settle for a moment, then choose one small step or one demand that can wait.",
  guilt: "Separate responsibility from self-punishment. Check what was within your control, and consider a proportionate repair if one is needed.",
  boredom: "Try a small dose of curiosity, movement, or meaning. You do not need to wait for motivation before experimenting.",
  resentment: "Acknowledge the hurt, step out of the replay, and consider what boundary you need. You do not have to forgive or confront anyone.",
  insecurity: "Meet self-doubt with kindness and a fair look at the evidence. Choose a small action based on what matters to you, rather than comparison.",
}

/** Editorial starting points. Personal outcomes can still outweigh this preference. */
export const PRIMARY_PRACTICES: Record<Feeling, string[]> = {
  anxious: ["cyclic-sighing", "worry-window"],
  frustrated: ["one-small-step", "progressive-muscle-relaxation"],
  lonely: ["connection-step", "loving-kindness"],
  overwhelmed: ["one-small-step", "resonance-breathing"],
  guilt: ["repair-with-care", "self-compassion-break"],
  boredom: ["curiosity-step", "awe-walk"],
  resentment: ["boundary-writing", "noting"],
  insecurity: ["balanced-perspective", "self-compassion-break"],
}

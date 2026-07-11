export type Feeling =
  | "anxious"
  | "restless"
  | "sad"
  | "unmotivated"
  | "overwhelmed"
  | "lonely"
  | "calm"
  | "focused"

export type Goal =
  | "sleep"
  | "focus"
  | "emotional-balance"
  | "energy"
  | "reflection"
  | "creativity"
  | "confidence"
  | "stress-relief"

export type Place = "home" | "outside" | "desk" | "walking" | "bed"

export type Category =
  | "breathwork"
  | "meditation"
  | "visualization"
  | "movement"
  | "prayer"
  | "journaling"
  | "gratitude"

export type Difficulty = "Gentle" | "Moderate" | "Deeper"

export type Accent = "sage" | "blue" | "sand" | "lavender"

export type IconName =
  | "wind"
  | "waves"
  | "heart"
  | "footprints"
  | "book"
  | "sparkles"
  | "leaf"
  | "moon"
  | "sun"
  | "brain"

export interface FinderAnswers {
  feeling?: Feeling
  goal?: Goal
  time?: number
  place?: Place
  reflection?: string
}

export interface OnboardingData {
  experience?: "new" | "some" | "experienced"
  comfort: Category[]
  religious?: "secular" | "open" | "spiritual"
  considerations: string[]
  limitations: string[]
  preferredLength?: number
  completed: boolean
}

export interface Step {
  title: string
  detail: string
}

export interface RecentEntry {
  id: string
  practiceId: string
  name: string
  categoryLabel: string
  icon: IconName
  accent: Accent
  duration: number
  when: string
}

export interface Practice {
  id: string
  name: string
  category: Category
  categoryLabel: string
  icon: IconName
  accent: Accent
  difficulty: Difficulty
  durations: number[]
  tagline: string
  whatIsIt: string
  howTo: Step[]
  whyItHelps: string
  evidence: string
  benefits: string[]
  // matching
  feelings: Feeling[]
  goals: Goal[]
  places: Place[]
  religiousOnly?: boolean
  needsMovement?: boolean
}

export const defaultOnboarding: OnboardingData = {
  comfort: [],
  considerations: [],
  limitations: [],
  completed: false,
}

export const PRACTICES: Practice[] = [
  {
    id: "box-breathing",
    name: "Box Breathing",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "blue",
    difficulty: "Gentle",
    durations: [2, 5],
    tagline: "A steady four-count breath to settle a racing mind.",
    whatIsIt:
      "A simple, structured breath where each phase lasts the same count. The even rhythm gives an anxious nervous system something predictable to hold onto.",
    howTo: [
      { title: "Settle", detail: "Sit or stand comfortably and soften your shoulders." },
      { title: "Inhale", detail: "Breathe in slowly through your nose for a count of four." },
      { title: "Hold", detail: "Gently hold the breath for a count of four." },
      { title: "Exhale", detail: "Release through your mouth for a count of four." },
      { title: "Repeat", detail: "Pause for four, then begin again. Continue at your own pace." },
    ],
    whyItHelps:
      "Extending and evening out the breath activates the parasympathetic nervous system, which lowers heart rate and eases the physical sensations of anxiety.",
    evidence:
      "Slow, paced breathing around six breaths per minute has been shown in controlled studies to reduce self-reported anxiety and lower physiological arousal.",
    benefits: ["Calmer body", "Lower anxiety", "Clearer focus"],
    feelings: ["anxious", "overwhelmed", "restless"],
    goals: ["stress-relief", "focus", "emotional-balance"],
    places: ["home", "desk", "outside", "bed"],
  },
  {
    id: "4-7-8-breathing",
    name: "4-7-8 Breathing",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "moon",
    accent: "lavender",
    difficulty: "Gentle",
    durations: [2, 5],
    tagline: "A long, slow exhale to invite rest and sleep.",
    whatIsIt:
      "A breathing pattern with a longer exhale than inhale. The extended out-breath is deeply calming and helps the body wind down toward sleep.",
    howTo: [
      { title: "Get comfortable", detail: "Lie down or recline, resting your hands softly." },
      { title: "Inhale", detail: "Breathe in quietly through your nose for four counts." },
      { title: "Hold", detail: "Hold the breath gently for seven counts." },
      { title: "Exhale", detail: "Release slowly through your mouth for eight counts." },
      { title: "Continue", detail: "Repeat for four rounds, letting each exhale grow softer." },
    ],
    whyItHelps:
      "A longer exhale emphasizes the calming branch of the nervous system, slowing the heart and quieting the mind as you prepare for sleep.",
    evidence:
      "Extended-exhale breathing is widely used in clinical relaxation and sleep-hygiene programs to reduce pre-sleep arousal.",
    benefits: ["Easier sleep", "Physical calm", "Quieter mind"],
    feelings: ["anxious", "restless", "overwhelmed"],
    goals: ["sleep", "stress-relief", "emotional-balance"],
    places: ["bed", "home"],
  },
  {
    id: "body-scan",
    name: "Body Scan",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "waves",
    accent: "sage",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Slowly release tension you did not know you were holding.",
    whatIsIt:
      "A guided sweep of attention through the body, from head to toe, noticing sensation without trying to change it. It reconnects you with the present moment.",
    howTo: [
      { title: "Lie back", detail: "Rest on your back with arms at your sides, eyes closed." },
      { title: "Begin at the crown", detail: "Bring gentle attention to the top of your head." },
      { title: "Move downward", detail: "Slowly travel through face, shoulders, chest, and arms." },
      { title: "Notice", detail: "Observe warmth, weight, or tension without judgment." },
      { title: "Reach the feet", detail: "Continue to your toes, then rest in whole-body awareness." },
    ],
    whyItHelps:
      "Directing attention to the body interrupts rumination and helps discharge stored physical tension, which supports both rest and emotional regulation.",
    evidence:
      "Body-scan meditation is a core component of Mindfulness-Based Stress Reduction, which has substantial research support for reducing stress and improving sleep.",
    benefits: ["Released tension", "Deeper rest", "Present awareness"],
    feelings: ["restless", "overwhelmed", "anxious"],
    goals: ["sleep", "stress-relief", "emotional-balance"],
    places: ["bed", "home"],
  },
  {
    id: "loving-kindness",
    name: "Loving-Kindness",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "heart",
    accent: "sand",
    difficulty: "Moderate",
    durations: [5, 10],
    tagline: "Offer quiet goodwill to yourself and others.",
    whatIsIt:
      "A warm-hearted meditation where you silently extend kind wishes, first to yourself and then outward to others. It gently softens loneliness and self-criticism.",
    howTo: [
      { title: "Settle", detail: "Sit comfortably and take a few easy breaths." },
      { title: "Begin with yourself", detail: "Silently offer: may I be at ease, may I be well." },
      { title: "Picture someone dear", detail: "Extend the same wishes to a person you love." },
      { title: "Widen the circle", detail: "Include acquaintances, then all beings everywhere." },
      { title: "Rest", detail: "Sit for a moment with the warmth these wishes create." },
    ],
    whyItHelps:
      "Cultivating warmth toward yourself and others counters feelings of isolation and builds a felt sense of connection, even when you are alone.",
    evidence:
      "Loving-kindness meditation has been associated in research with increased positive emotion and reduced feelings of social disconnection.",
    benefits: ["More connection", "Softer self-talk", "Warmth"],
    feelings: ["lonely", "sad", "overwhelmed"],
    goals: ["emotional-balance", "confidence", "reflection"],
    places: ["home", "outside", "bed"],
  },
  {
    id: "gratitude-journaling",
    name: "Gratitude Journaling",
    category: "gratitude",
    categoryLabel: "Gratitude",
    icon: "book",
    accent: "sand",
    difficulty: "Gentle",
    durations: [5, 10],
    tagline: "Notice what is already good, one line at a time.",
    whatIsIt:
      "A short reflective writing practice where you name a few things you appreciate. It gently shifts attention from what is missing toward what is present.",
    howTo: [
      { title: "Find a quiet moment", detail: "Sit somewhere you will not be interrupted." },
      { title: "Recall the day", detail: "Let three moments of the day come to mind." },
      { title: "Write them down", detail: "Note each one and why it mattered to you." },
      { title: "Feel it", detail: "Pause on each and let the appreciation register." },
      { title: "Close gently", detail: "Read them back once, then set the notebook down." },
    ],
    whyItHelps:
      "Deliberately noticing the good trains attention away from negativity bias and can lift low mood and motivation over time.",
    evidence:
      "Gratitude journaling has been studied repeatedly and linked to improvements in mood, optimism, and overall well-being.",
    benefits: ["Brighter mood", "Renewed motivation", "Perspective"],
    feelings: ["sad", "unmotivated", "lonely"],
    goals: ["reflection", "emotional-balance", "confidence"],
    places: ["home", "desk", "bed"],
  },
  {
    id: "walking-meditation",
    name: "Walking Meditation",
    category: "movement",
    categoryLabel: "Movement",
    icon: "footprints",
    accent: "sage",
    difficulty: "Gentle",
    durations: [5, 10, 20],
    tagline: "Turn a simple walk into moving, grounded attention.",
    whatIsIt:
      "A practice of walking slowly and deliberately, syncing attention with each step. It channels restless energy into calm, embodied focus.",
    howTo: [
      { title: "Stand still", detail: "Feel your feet on the ground before you begin." },
      { title: "Step slowly", detail: "Walk at a gentle, unhurried pace." },
      { title: "Feel each step", detail: "Notice lifting, moving, and placing of each foot." },
      { title: "Include the senses", detail: "Let sounds, air, and light come and go." },
      { title: "Turn mindfully", detail: "When you reach a boundary, pause and turn with care." },
    ],
    whyItHelps:
      "Gentle movement releases restless energy while the focus on stepping anchors a busy mind in the body and the present.",
    evidence:
      "Mindful movement practices are associated with reduced stress and improved mood, and pair well with time spent outdoors.",
    benefits: ["Steadier energy", "Grounding", "Fresh air"],
    feelings: ["restless", "unmotivated", "anxious"],
    goals: ["energy", "stress-relief", "focus"],
    places: ["walking", "outside"],
    needsMovement: true,
  },
  {
    id: "guided-visualization",
    name: "Guided Visualization",
    category: "visualization",
    categoryLabel: "Visualization",
    icon: "sparkles",
    accent: "lavender",
    difficulty: "Moderate",
    durations: [5, 10],
    tagline: "Picture a calm, capable version of this moment.",
    whatIsIt:
      "An imaginative practice where you vividly picture a peaceful place or a confident outcome. The mind responds to imagined scenes much as it does to real ones.",
    howTo: [
      { title: "Close your eyes", detail: "Take a few settling breaths." },
      { title: "Choose a scene", detail: "Picture a calm place or a moment going well." },
      { title: "Add detail", detail: "Notice colors, sounds, textures, and temperature." },
      { title: "Step inside", detail: "Imagine being there, calm and capable." },
      { title: "Carry it back", detail: "Keep one image with you as you open your eyes." },
    ],
    whyItHelps:
      "Vivid mental rehearsal can build confidence and creative momentum, priming the mind for the state you want to step into.",
    evidence:
      "Guided imagery is used in sport and clinical settings and is linked to reduced stress and improved performance confidence.",
    benefits: ["More confidence", "Creative spark", "Calm focus"],
    feelings: ["unmotivated", "anxious", "calm"],
    goals: ["confidence", "creativity", "focus"],
    places: ["home", "desk", "bed"],
  },
  {
    id: "focused-attention",
    name: "Focused Attention",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "target",
    accent: "blue",
    difficulty: "Moderate",
    durations: [5, 10, 20],
    tagline: "Train a scattered mind to rest on one thing.",
    whatIsIt:
      "A concentration practice where you rest attention on a single anchor, usually the breath, and gently return whenever the mind wanders.",
    howTo: [
      { title: "Sit upright", detail: "Find a stable, comfortable posture." },
      { title: "Choose an anchor", detail: "Rest attention on the feeling of breathing." },
      { title: "Stay with it", detail: "Follow each breath in and out." },
      { title: "Notice wandering", detail: "When the mind drifts, simply notice it." },
      { title: "Return", detail: "Gently guide attention back, again and again." },
    ],
    whyItHelps:
      "Repeatedly returning attention strengthens the mind's capacity to concentrate and reduces the pull of distraction.",
    evidence:
      "Focused-attention meditation is associated in research with measurable improvements in sustained attention and working memory.",
    benefits: ["Sharper focus", "Less distraction", "Mental clarity"],
    feelings: ["focused", "restless", "overwhelmed"],
    goals: ["focus", "reflection", "stress-relief"],
    places: ["desk", "home"],
  },
  {
    id: "open-awareness",
    name: "Open Awareness",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "leaf",
    accent: "sage",
    difficulty: "Deeper",
    durations: [10, 20],
    tagline: "Let thoughts and sounds come and go, like weather.",
    whatIsIt:
      "A spacious practice where, instead of focusing on one thing, you rest in open awareness and let all experience arise and pass without grasping.",
    howTo: [
      { title: "Settle", detail: "Sit comfortably and take a few slow breaths." },
      { title: "Open up", detail: "Let attention rest wide, without a single focus." },
      { title: "Notice arising", detail: "Watch sounds, thoughts, and sensations appear." },
      { title: "Let them pass", detail: "Allow each to move through without holding on." },
      { title: "Rest", detail: "Remain as the open space in which it all happens." },
    ],
    whyItHelps:
      "Practicing non-reactive awareness builds equanimity, helping you meet strong feelings with more spaciousness and less overwhelm.",
    evidence:
      "Open-monitoring meditation is linked in research with greater emotional regulation and reduced reactivity to stress.",
    benefits: ["Equanimity", "Spaciousness", "Less reactivity"],
    feelings: ["calm", "overwhelmed", "focused"],
    goals: ["emotional-balance", "reflection", "stress-relief"],
    places: ["home", "outside"],
  },
  {
    id: "centering-prayer",
    name: "Centering Prayer",
    category: "prayer",
    categoryLabel: "Prayer",
    icon: "sun",
    accent: "sand",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "A quiet, wordless resting in the presence of the sacred.",
    whatIsIt:
      "A contemplative prayer of silent openness. You choose a sacred word to gently return to whenever thoughts arise, resting in stillness and presence.",
    howTo: [
      { title: "Choose a word", detail: "Pick a sacred word that expresses your intention." },
      { title: "Settle", detail: "Sit quietly and take a few slow breaths." },
      { title: "Introduce the word", detail: "Let it rest silently in your awareness." },
      { title: "Return gently", detail: "When engaged with thoughts, return to the word." },
      { title: "Rest in silence", detail: "Remain in the quiet presence for the full time." },
    ],
    whyItHelps:
      "Silent, intention-led prayer offers comfort and connection, easing loneliness and creating room for reflection and peace.",
    evidence:
      "Contemplative prayer practices are associated in research with reduced stress and an increased sense of meaning and connection.",
    benefits: ["Connection", "Peace", "Reflection"],
    feelings: ["lonely", "sad", "calm"],
    goals: ["reflection", "emotional-balance", "confidence"],
    places: ["home", "outside", "bed"],
    religiousOnly: true,
  },
]

/* ---------------- Question definitions ---------------- */

export const FEELING_OPTIONS: { value: Feeling; label: string }[] = [
  { value: "anxious", label: "Anxious" },
  { value: "restless", label: "Restless" },
  { value: "sad", label: "Sad" },
  { value: "unmotivated", label: "Unmotivated" },
  { value: "overwhelmed", label: "Overwhelmed" },
  { value: "lonely", label: "Lonely" },
  { value: "calm", label: "Calm" },
  { value: "focused", label: "Focused" },
]

export const GOAL_OPTIONS: { value: Goal; label: string }[] = [
  { value: "sleep", label: "Sleep" },
  { value: "focus", label: "Focus" },
  { value: "emotional-balance", label: "Emotional balance" },
  { value: "energy", label: "Energy" },
  { value: "reflection", label: "Reflection" },
  { value: "creativity", label: "Creativity" },
  { value: "confidence", label: "Confidence" },
  { value: "stress-relief", label: "Stress relief" },
]

export const TIME_OPTIONS: { value: number; label: string; sub: string }[] = [
  { value: 2, label: "2", sub: "minutes" },
  { value: 5, label: "5", sub: "minutes" },
  { value: 10, label: "10", sub: "minutes" },
  { value: 20, label: "20+", sub: "minutes" },
]

export const PLACE_OPTIONS: { value: Place; label: string }[] = [
  { value: "home", label: "Home" },
  { value: "outside", label: "Outside" },
  { value: "desk", label: "Desk" },
  { value: "walking", label: "Walking" },
  { value: "bed", label: "Bed" },
]

/* ---------------- Recommendation engine ---------------- */

export interface Recommendation {
  practice: Practice
  score: number
  reason: string
  duration: number
}

function chosenDuration(practice: Practice, time?: number, preferred?: number): number {
  const target = time ?? preferred ?? 5
  // pick the longest duration that fits within target, else the shortest
  const fitting = practice.durations.filter((d) => d <= target)
  if (fitting.length) return Math.max(...fitting)
  return Math.min(...practice.durations)
}

const FEELING_LABEL: Record<Feeling, string> = {
  anxious: "anxious",
  restless: "restless",
  sad: "low",
  unmotivated: "unmotivated",
  overwhelmed: "overwhelmed",
  lonely: "lonely",
  calm: "calm",
  focused: "focused",
}

const GOAL_LABEL: Record<Goal, string> = {
  sleep: "rest",
  focus: "focus",
  "emotional-balance": "emotional balance",
  energy: "energy",
  reflection: "reflection",
  creativity: "creativity",
  confidence: "confidence",
  "stress-relief": "stress relief",
}

function buildReason(practice: Practice, answers: FinderAnswers): string {
  const feelingMatch = answers.feeling && practice.feelings.includes(answers.feeling)
  const goalMatch = answers.goal && practice.goals.includes(answers.goal)

  if (feelingMatch && goalMatch) {
    return `Well suited when you feel ${FEELING_LABEL[answers.feeling!]} and want ${GOAL_LABEL[answers.goal!]}.`
  }
  if (feelingMatch) {
    return `A gentle fit for feeling ${FEELING_LABEL[answers.feeling!]} right now.`
  }
  if (goalMatch) {
    return `A good way to move toward ${GOAL_LABEL[answers.goal!]}.`
  }
  return practice.tagline
}

export function recommend(
  answers: FinderAnswers,
  onboarding: OnboardingData,
): Recommendation[] {
  const scored = PRACTICES.map((practice) => {
    let score = 0

    if (answers.feeling && practice.feelings.includes(answers.feeling)) score += 5
    if (answers.goal && practice.goals.includes(answers.goal)) score += 5
    if (answers.place && practice.places.includes(answers.place)) score += 3

    // time fit
    if (answers.time !== undefined) {
      const fits = practice.durations.some((d) => d <= answers.time!)
      if (fits) score += 2
      else score -= 2
    }

    // onboarding comfort boosts familiar categories
    if (onboarding.comfort.includes(practice.category)) score += 1.5

    // religious preference
    if (practice.religiousOnly) {
      if (onboarding.religious === "spiritual") score += 1
      else if (onboarding.religious === "secular") score -= 100
      // "open" or undefined: neutral
    }

    // physical limitations exclude movement
    if (practice.needsMovement && onboarding.limitations.includes("mobility")) {
      score -= 100
    }

    // slight tie-breaker toward gentler practices for new users
    if (onboarding.experience === "new" && practice.difficulty === "Gentle") score += 0.5

    return {
      practice,
      score,
      reason: buildReason(practice, answers),
      duration: chosenDuration(practice, answers.time, onboarding.preferredLength),
    }
  })

  return scored
    .filter((r) => r.score > -50)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

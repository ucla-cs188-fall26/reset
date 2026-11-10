import { STATE_PRACTICES } from "./state-practices"
import nidraAudio from "@/content/yoga-nidra-audio.json"

export type Feeling =
  | "anxious"
  | "resentment"
  | "guilt"
  | "boredom"
  | "overwhelmed"
  | "lonely"
  | "insecurity"
  | "frustrated"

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
  | "relaxation"
  | "visualization"
  | "movement"
  | "prayer"
  | "journaling"
  | "gratitude"

export type Difficulty = "Gentle" | "Moderate" | "Deeper"

export type EvidenceStrength = "Strong" | "Moderate" | "Emerging" | "Mixed" | "Traditional"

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
  completedAt: string
  /** Outcome rating 0-3 from the finish screen, when given. */
  rating?: number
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
  /* Evidence transparency */
  evidenceStrength: EvidenceStrength
  evidence: string
  keyReferences: string[]
  whenNotTo: string[]
  benefits: string[]
  /* Matching */
  feelings: Feeling[]
  goals: Goal[]
  places: Place[]
  religiousOnly?: boolean
  needsMovement?: boolean
  /* Safety flags */
  breathHolds?: boolean
  traumaSensitive?: boolean // higher destabilization risk for trauma histories
  acuteCalming?: boolean // best-in-class for calming down right now
}

export const PRACTICES: Practice[] = [
  ...STATE_PRACTICES,
  {
    id: "cyclic-sighing",
    name: "Cyclic Sighing",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "blue",
    difficulty: "Gentle",
    durations: [2, 5],
    tagline: "Two short inhales, one long exhale. The fastest way to calm down.",
    whatIsIt:
      "A pattern built on the body's own reset reflex — the sigh. You take a deep inhale, top it up with a second short sip of air, then release a long, slow exhale. A few minutes is enough.",
    howTo: [
      { title: "Settle", detail: "Sit or stand comfortably. No special posture needed." },
      { title: "Inhale", detail: "Breathe in deeply through your nose." },
      { title: "Top up", detail: "Take a second, shorter sip of air on top." },
      { title: "Long exhale", detail: "Release slowly through your mouth, longer than the inhale." },
      { title: "Repeat", detail: "Continue gently for one to five minutes." },
    ],
    whyItHelps:
      "The double inhale re-inflates collapsed air sacs in the lungs, and the extended exhale slows the heart via the body's calming reflexes. It is the pattern your body already uses to release tension.",
    evidenceStrength: "Moderate",
    evidence:
      "In a month-long randomized trial, five minutes a day of cyclic sighing improved daily mood more than mindfulness meditation and produced the largest drop in physiological arousal of the breathing patterns tested. One strong trial — promising, not yet a large literature.",
    keyReferences: [
      "Balban et al. (2023), Cell Reports Medicine — brief structured breathing vs. mindfulness, RCT n=114",
      "Fincham et al. (2023), Scientific Reports — breathwork meta-analysis, 12 RCTs",
    ],
    whenNotTo: [
      "If focusing on the breath itself makes you more anxious, try a walk or grounding instead.",
    ],
    benefits: ["Rapid calm", "Lower arousal", "Brighter mood"],
    feelings: ["anxious", "overwhelmed", "frustrated"],
    goals: ["stress-relief", "emotional-balance", "focus"],
    places: ["home", "desk", "outside", "bed", "walking"],
    acuteCalming: true,
  },
  {
    id: "resonance-breathing",
    name: "Resonance Breathing",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "waves",
    accent: "blue",
    difficulty: "Gentle",
    durations: [5, 10, 20],
    tagline: "Slow, even breathing at the rhythm your body relaxes into.",
    whatIsIt:
      "Breathing at roughly five to six breaths per minute — about five seconds in, five seconds out. At this pace your heart rhythm and breath synchronize, and the nervous system settles into balance.",
    howTo: [
      { title: "Sit comfortably", detail: "Rest your hands and soften your gaze or close your eyes." },
      { title: "Inhale for five", detail: "Breathe in gently through your nose for about five seconds." },
      { title: "Exhale for five", detail: "Release just as slowly, without force." },
      { title: "Find your rhythm", detail: "Let the pace feel smooth and unhurried, never strained." },
      { title: "Continue", detail: "Stay with the rhythm for the full session." },
    ],
    whyItHelps:
      "At about 5.5–6 breaths per minute, breathing resonates with the body's blood-pressure reflex, maximizing heart-rate variability — a marker of a flexible, well-regulated nervous system.",
    evidenceStrength: "Moderate",
    evidence:
      "The best-understood breathing mechanism in the research: slow paced breathing reliably increases heart-rate variability, and meta-analyses of related biofeedback training show small-to-medium benefits for anxiety and stress.",
    keyReferences: [
      "Zaccaro et al. (2018), Frontiers in Human Neuroscience — systematic review of slow breathing",
      "Lehrer et al. (2020), Applied Psychophysiology and Biofeedback — HRV biofeedback meta-analysis",
    ],
    whenNotTo: ["If slow breathing feels effortful at first, shorten the counts — comfort matters more than exact timing."],
    benefits: ["Steadier nerves", "Balanced arousal", "Everyday resilience"],
    feelings: ["anxious", "overwhelmed", "frustrated"],
    goals: ["stress-relief", "emotional-balance", "focus"],
    places: ["home", "desk", "outside", "bed"],
    acuteCalming: true,
  },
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
      "A structured breath where each phase — in, hold, out, hold — lasts the same four counts. The even rhythm gives an unsettled mind something predictable to hold onto.",
    howTo: [
      { title: "Settle", detail: "Sit or stand comfortably and soften your shoulders." },
      { title: "Inhale", detail: "Breathe in slowly through your nose for a count of four." },
      { title: "Hold", detail: "Gently hold the breath for a count of four." },
      { title: "Exhale", detail: "Release through your mouth for a count of four." },
      { title: "Repeat", detail: "Pause for four, then begin again. Continue at your own pace." },
    ],
    whyItHelps:
      "Slowing and structuring the breath engages the body's calming branch, and the counting itself occupies an anxious mind. Widely used for staying composed under pressure.",
    evidenceStrength: "Moderate",
    evidence:
      "Tested head-to-head in a randomized trial of daily breathing practices: it improved mood, though somewhat less than cyclic sighing. A solid choice when you prefer structure.",
    keyReferences: ["Balban et al. (2023), Cell Reports Medicine — one of four conditions in the breathing RCT"],
    whenNotTo: [
      "Breath holds feel uncomfortable for some people prone to panic — if holding your breath spikes anxiety, choose cyclic sighing instead.",
    ],
    benefits: ["Calmer body", "Composure", "Clearer focus"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "focus", "emotional-balance"],
    places: ["home", "desk", "outside", "bed"],
    breathHolds: true,
    acuteCalming: true,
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
      "A breathing pattern with a hold and a much longer exhale than inhale. The extended out-breath is deeply calming and helps the body wind down toward sleep.",
    howTo: [
      { title: "Get comfortable", detail: "Lie down or recline, resting your hands softly." },
      { title: "Inhale", detail: "Breathe in quietly through your nose for four counts." },
      { title: "Hold", detail: "Hold the breath gently for seven counts." },
      { title: "Exhale", detail: "Release slowly through your mouth for eight counts." },
      { title: "Continue", detail: "Repeat for four rounds, letting each exhale grow softer." },
    ],
    whyItHelps:
      "A longer exhale emphasizes the calming branch of the nervous system, slowing the heart and quieting pre-sleep arousal.",
    evidenceStrength: "Emerging",
    evidence:
      "The extended-exhale principle it relies on is well supported; the specific 4-7-8 pattern itself has limited direct research. Best treated as a gentle sleep-onset aid.",
    keyReferences: ["Zaccaro et al. (2018) — extended-exhale and slow-breathing physiology"],
    whenNotTo: [
      "The seven-count hold can trigger air hunger in some people — if it does, skip the hold and simply exhale longer than you inhale.",
      "For ongoing, chronic insomnia, the first-line treatment is CBT-I with a professional; breathing is a helpful adjunct, not a substitute.",
    ],
    benefits: ["Easier sleep onset", "Physical calm", "Quieter mind"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["sleep", "stress-relief"],
    places: ["bed", "home"],
    breathHolds: true,
  },
  {
    id: "yoga-nidra",
    name: "Yoga Nidra (NSDR)",
    category: "relaxation",
    categoryLabel: "Deep Rest",
    icon: "moon",
    accent: "lavender",
    difficulty: "Gentle",
    durations: [Math.ceil(nidraAudio.durationSeconds / 60)],
    tagline: "Lie back and be guided into deep, wakeful rest.",
    whatIsIt:
      "A guided practice of lying still while attention is led through the body and breath, hovering between waking and sleep. Sometimes called non-sleep deep rest. You do nothing but listen and let go.",
    howTo: [
      { title: "Lie down", detail: "Rest on your back somewhere warm and comfortable." },
      { title: "Set an intention", detail: "A simple, quiet phrase for the practice." },
      { title: "Follow the guide", detail: "Let attention move through the body as directed." },
      { title: "Stay soft", detail: "If you drift, that is fine. There is nothing to achieve." },
      { title: "Return slowly", detail: "Wiggle fingers and toes, then open your eyes gently." },
    ],
    whyItHelps:
      "Systematic relaxation of the body while the mind stays lightly aware produces a deeply restorative state — useful for stress, recovery, and easing toward sleep.",
    evidenceStrength: "Emerging",
    evidence:
      "A recent systematic review of six randomized trials found improvements in how quickly people fall asleep, total sleep time, and sleep efficiency — though samples were small and better trials are needed. Promising, honestly early.",
    keyReferences: ["2025 systematic review of Yoga Nidra RCTs (6 trials, n=244) — sleep outcomes"],
    whenNotTo: [
      "Not a substitute for sleep itself, or for CBT-I if insomnia is chronic.",
      "Deep relaxation with eyes closed can occasionally feel destabilizing after trauma — keep sessions short and stop if it feels wrong.",
    ],
    benefits: ["Deep rest", "Faster sleep onset", "Recovery"],
    feelings: ["overwhelmed", "anxious"],
    goals: ["sleep", "stress-relief", "energy"],
    places: ["bed", "home"],
    traumaSensitive: true,
  },
  {
    id: "progressive-muscle-relaxation",
    name: "Progressive Muscle Relaxation",
    category: "relaxation",
    categoryLabel: "Relaxation",
    icon: "waves",
    accent: "sage",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Tense, then release — teach your body the difference.",
    whatIsIt:
      "A methodical practice of briefly tensing one muscle group at a time, then letting it go completely. The contrast teaches your body what release actually feels like.",
    howTo: [
      { title: "Lie or sit back", detail: "Get comfortable and take two easy breaths." },
      { title: "Start at the feet", detail: "Tense the muscles of your feet for five seconds." },
      { title: "Release fully", detail: "Let go all at once and notice the difference for ten seconds." },
      { title: "Move upward", detail: "Legs, belly, hands, arms, shoulders, face — one group at a time." },
      { title: "Rest", detail: "Finish with a slow scan of your whole, heavier body." },
    ],
    whyItHelps:
      "Physical tension and anxiety feed each other. Deliberately releasing muscle tension interrupts that loop — especially effective when stress lives in your body.",
    evidenceStrength: "Moderate",
    evidence:
      "One of the oldest clinical relaxation methods, with meta-analyses showing large improvements in sleep quality and meaningful reductions in anxiety — though study quality varies widely.",
    keyReferences: [
      "2026 meta-analysis (31 RCTs, n=2,277) — sleep quality and anxiety",
      "Jacobson (1930s) — original clinical method",
    ],
    whenNotTo: ["Skip or soften the tensing step for any injured or painful area."],
    benefits: ["Released tension", "Better sleep quality", "Body awareness"],
    feelings: ["anxious", "overwhelmed", "frustrated"],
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
    tagline: "Slowly notice the body, from crown to toes.",
    whatIsIt:
      "A guided sweep of attention through the body, noticing sensation without trying to change it. A core practice of mindfulness-based stress reduction.",
    howTo: [
      { title: "Lie back", detail: "Rest on your back with arms at your sides, eyes closed." },
      { title: "Begin at the crown", detail: "Bring gentle attention to the top of your head." },
      { title: "Move downward", detail: "Slowly travel through face, shoulders, chest, and arms." },
      { title: "Notice", detail: "Observe warmth, weight, or tension without judgment." },
      { title: "Reach the feet", detail: "Continue to your toes, then rest in whole-body awareness." },
    ],
    whyItHelps:
      "Directing attention into the body interrupts rumination and builds interoception — the felt sense of what is happening inside you — which supports rest and emotional regulation.",
    evidenceStrength: "Moderate",
    evidence:
      "Well supported as a component of MBSR, which has substantial trial evidence for stress and anxiety. As a standalone practice the evidence is more modest.",
    keyReferences: ["Goyal et al. (2014), JAMA Internal Medicine — meditation programs meta-analysis"],
    whenNotTo: [
      "Prolonged body attention can heighten distress for some people with trauma histories or dissociation — prefer short, guided versions or a walking practice instead.",
    ],
    benefits: ["Released tension", "Present awareness", "Deeper rest"],
    feelings: ["overwhelmed", "anxious"],
    goals: ["sleep", "stress-relief", "emotional-balance"],
    places: ["bed", "home"],
    traumaSensitive: true,
  },
  {
    id: "focused-attention",
    name: "Focused Attention",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "brain",
    accent: "blue",
    difficulty: "Moderate",
    durations: [5, 10, 20],
    tagline: "Train a scattered mind to rest on one thing.",
    whatIsIt:
      "A concentration practice where you rest attention on a single anchor — usually the breath — and gently return whenever the mind wanders. The foundation of most meditation training.",
    howTo: [
      { title: "Sit upright", detail: "Find a stable, comfortable posture." },
      { title: "Choose an anchor", detail: "Rest attention on the feeling of breathing." },
      { title: "Stay with it", detail: "Follow each breath in and out." },
      { title: "Notice wandering", detail: "When the mind drifts, simply notice it." },
      { title: "Return", detail: "Gently guide attention back, again and again." },
    ],
    whyItHelps:
      "Every return of attention is a repetition that strengthens concentration and loosens the pull of distraction — like a quiet gym for the attention system.",
    evidenceStrength: "Moderate",
    evidence:
      "Meditation programs show moderate evidence for reducing anxiety and stress over about eight weeks of practice; benefits build with consistency rather than single sessions.",
    keyReferences: ["Goyal et al. (2014), JAMA Internal Medicine — anxiety ES 0.38 at 8 weeks"],
    whenNotTo: [
      "If single-point focus feels pressurizing or anxiety-provoking, a walking or breathing practice may suit you better.",
      "For acute distress right now, brief breathwork acts faster than meditation.",
    ],
    benefits: ["Sharper focus", "Less distraction", "Mental clarity"],
    feelings: ["boredom", "insecurity"],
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
      "A spacious practice where, instead of focusing on one thing, you rest in open awareness and let all experience arise and pass without grasping. Best after some experience with focused practice.",
    howTo: [
      { title: "Settle", detail: "Sit comfortably and take a few slow breaths." },
      { title: "Open up", detail: "Let attention rest wide, without a single focus." },
      { title: "Notice arising", detail: "Watch sounds, thoughts, and sensations appear." },
      { title: "Let them pass", detail: "Allow each to move through without holding on." },
      { title: "Rest", detail: "Remain as the open space in which it all happens." },
    ],
    whyItHelps:
      "Practicing non-reactive awareness builds equanimity — the ability to meet strong feelings with spaciousness rather than being swept up in them.",
    evidenceStrength: "Moderate",
    evidence:
      "Open-monitoring styles are linked with improved emotional regulation and reduced reactivity, largely studied within broader mindfulness programs.",
    keyReferences: ["Goyal et al. (2014) — meditation programs meta-analysis"],
    whenNotTo: [
      "Carries a higher chance of feeling destabilizing for beginners and for people with trauma histories — build up with focused or movement practices first.",
    ],
    benefits: ["Equanimity", "Spaciousness", "Less reactivity"],
    feelings: ["resentment"],
    goals: ["emotional-balance", "reflection"],
    places: ["home", "outside"],
    traumaSensitive: true,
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
      "Deliberately generating warmth counters isolation and builds a felt sense of connection — including toward yourself.",
    evidenceStrength: "Moderate",
    evidence:
      "Trials link loving-kindness practice with increased positive emotion, social connectedness, and self-compassion. Effects on broad life satisfaction shrink against active comparison groups, so think of it as a warmth practice rather than a treatment.",
    keyReferences: [
      "Galante et al. (2014), J Consulting & Clinical Psychology — kindness-based meditation review",
      "Fredrickson et al. (2008) — positive emotion trial",
    ],
    whenNotTo: [
      "Directing kindness at yourself can initially stir up grief or self-criticism (sometimes called backdraft). If that happens, ease in via a loved one first — or pause.",
    ],
    benefits: ["More connection", "Softer self-talk", "Warmth"],
    feelings: ["lonely", "overwhelmed", "insecurity"],
    goals: ["emotional-balance", "confidence", "reflection"],
    places: ["home", "outside", "bed"],
  },
  {
    id: "self-compassion-break",
    name: "Self-Compassion Break",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "heart",
    accent: "sand",
    difficulty: "Gentle",
    durations: [2, 5],
    tagline: "Meet a hard moment the way you'd meet a friend's.",
    whatIsIt:
      "A short, structured practice for painful moments: acknowledge the difficulty, remember you are not alone in it, and offer yourself the kindness you would offer a friend.",
    howTo: [
      { title: "Name it", detail: "Silently acknowledge: this is a moment of difficulty." },
      { title: "Common humanity", detail: "Remind yourself: struggle is part of being human." },
      { title: "A kind gesture", detail: "Place a hand on your heart, or wherever feels soothing." },
      { title: "Offer kindness", detail: "May I be kind to myself in this moment." },
      { title: "Carry on gently", detail: "Return to your day a little softer." },
    ],
    whyItHelps:
      "Self-criticism keeps the threat system switched on. Responding to your own difficulty with warmth calms it, which supports mood, motivation, and resilience.",
    evidenceStrength: "Moderate",
    evidence:
      "Self-compassion training programs show moderate evidence for reducing self-criticism and depressive symptoms, and related practices meaningfully increase self-compassion.",
    keyReferences: ["Neff & Germer — Mindful Self-Compassion program research"],
    whenNotTo: [
      "Kindness toward yourself can initially surface difficult feelings. Go slowly, and step away if it becomes overwhelming.",
    ],
    benefits: ["Softer self-talk", "Steadier mood", "Resilience"],
    feelings: ["lonely", "overwhelmed", "frustrated", "guilt", "insecurity", "resentment"],
    goals: ["confidence", "emotional-balance", "reflection"],
    places: ["home", "desk", "outside", "bed"],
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
      "Deliberately noticing the good trains attention away from negativity bias, which can gently lift mood and perspective over time.",
    evidenceStrength: "Emerging",
    evidence:
      "Studied extensively, with honest results: effects on mood and well-being are real but small, and often comparable to other pleasant activities. A lovely low-stakes habit — not a treatment for depression or anxiety.",
    keyReferences: [
      "Cregg & Cheavens (2021), J Happiness Studies — gratitude interventions meta-analysis",
      "Cross-cultural meta-analysis (145 papers, ~24,800 participants), g ≈ 0.19",
    ],
    whenNotTo: [
      "If low mood is persistent or heavy, this works best alongside — never instead of — proper support from a professional.",
    ],
    benefits: ["Brighter outlook", "Perspective", "A gentle ritual"],
    feelings: ["lonely"],
    goals: ["reflection", "emotional-balance", "confidence"],
    places: ["home", "desk", "bed"],
  },
  {
    id: "expressive-writing",
    name: "Expressive Writing",
    category: "journaling",
    categoryLabel: "Journaling",
    icon: "book",
    accent: "lavender",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Put what's weighing on you into words, privately.",
    whatIsIt:
      "Free, private writing about something that is occupying your mind — thoughts and feelings included, grammar ignored. Naming an experience in words helps the mind organize and release it.",
    howTo: [
      { title: "Set a timer", detail: "Ten to twenty minutes, somewhere private." },
      { title: "Write freely", detail: "About what is weighing on you — no editing, no audience." },
      { title: "Include feelings", detail: "Not just what happened, but how it lands in you." },
      { title: "Keep the pen moving", detail: "If stuck, repeat the last sentence until it moves." },
      { title: "Close it", detail: "Stop when the timer ends. You need not reread it." },
    ],
    whyItHelps:
      "Translating a swirling experience into language recruits the brain's organizing systems, which can loosen rumination's grip over the following days.",
    evidenceStrength: "Mixed",
    evidence:
      "A large research literature with honest caveats: overall effects are small, stronger in healthy samples and for physical health than for mood. Some people benefit noticeably; some feel briefly worse before feeling better.",
    keyReferences: [
      "Pennebaker — expressive writing paradigm",
      "Frattaroli (2006), Psychological Bulletin — meta-analysis of 146 studies",
    ],
    whenNotTo: [
      "Writing about a very recent, raw event can temporarily worsen mood — give acute wounds a little time first.",
      "For trauma processing, this is best done with professional support.",
    ],
    benefits: ["Less rumination", "Clarity", "Emotional release"],
    feelings: ["overwhelmed", "anxious", "frustrated", "resentment", "guilt"],
    goals: ["reflection", "emotional-balance", "stress-relief"],
    places: ["home", "desk"],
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
      "A practice of walking slowly and deliberately, syncing attention with each step. It channels restless energy into calm, embodied focus — and is one of the most grounding practices there is.",
    howTo: [
      { title: "Stand still", detail: "Feel your feet on the ground before you begin." },
      { title: "Step slowly", detail: "Walk at a gentle, unhurried pace." },
      { title: "Feel each step", detail: "Notice lifting, moving, and placing of each foot." },
      { title: "Include the senses", detail: "Let sounds, air, and light come and go." },
      { title: "Turn mindfully", detail: "When you reach a boundary, pause and turn with care." },
    ],
    whyItHelps:
      "Gentle movement releases restless energy while attention on stepping anchors a busy mind in the body. Because it is active and eyes-open, it is often the most comfortable entry point after difficult experiences.",
    evidenceStrength: "Emerging",
    evidence:
      "Direct trials are fewer and smaller than for seated practice, but mindful movement consistently associates with reduced stress — and it is the standard recommendation for agitated or restless states.",
    keyReferences: ["Mindful movement literature; recommended for restlessness in clinical mindfulness programs"],
    whenNotTo: ["Needs a safe space to walk — trade for a seated breath practice when that's unavailable."],
    benefits: ["Grounding", "Steadier energy", "Fresh air"],
    feelings: ["anxious", "overwhelmed", "frustrated", "boredom", "resentment"],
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
      "An imaginative practice where you vividly picture a peaceful place or a moment going well. The mind responds to vividly imagined scenes much as it does to real ones.",
    howTo: [
      { title: "Close your eyes", detail: "Take a few settling breaths." },
      { title: "Choose a scene", detail: "Picture a calm place or a moment going well." },
      { title: "Add detail", detail: "Notice colors, sounds, textures, and temperature." },
      { title: "Step inside", detail: "Imagine being there, calm and capable." },
      { title: "Carry it back", detail: "Keep one image with you as you open your eyes." },
    ],
    whyItHelps:
      "Vivid mental rehearsal primes the mind for the state you want to step into — used widely in sport psychology for confidence and composure.",
    evidenceStrength: "Emerging",
    evidence:
      "Guided imagery has a modest but real evidence base in clinical and sport settings for stress and performance confidence; studies are generally small.",
    keyReferences: ["Guided imagery literature in clinical and sport psychology"],
    whenNotTo: ["Some minds don't visualize easily — a breathing or writing practice may serve you better."],
    benefits: ["More confidence", "Creative spark", "Calm focus"],
    feelings: ["anxious", "insecurity"],
    goals: ["confidence", "creativity", "focus"],
    places: ["home", "desk", "bed"],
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
      "A contemplative prayer of silent openness from the Christian tradition. You choose a sacred word to gently return to whenever thoughts arise, resting in stillness and presence.",
    howTo: [
      { title: "Choose a word", detail: "Pick a sacred word that expresses your intention." },
      { title: "Settle", detail: "Sit quietly and take a few slow breaths." },
      { title: "Introduce the word", detail: "Let it rest silently in your awareness." },
      { title: "Return gently", detail: "When engaged with thoughts, return to the word." },
      { title: "Rest in silence", detail: "Remain in the quiet presence for the full time." },
    ],
    whyItHelps:
      "For those with a faith practice, silent intention-led prayer offers comfort, meaning, and connection — easing loneliness and making room for reflection.",
    evidenceStrength: "Traditional",
    evidence:
      "Rooted in centuries of contemplative tradition. Modern research is limited; its value here is meaning and connection for those to whom it speaks, not clinical evidence.",
    keyReferences: ["Christian contemplative tradition (Keating); limited modern trials"],
    whenNotTo: ["Only meaningful if it aligns with your beliefs — a secular stillness practice offers a similar shape."],
    benefits: ["Connection", "Peace", "Meaning"],
    feelings: ["lonely"],
    goals: ["reflection", "emotional-balance"],
    places: ["home", "outside", "bed"],
    religiousOnly: true,
  },
  {
    id: "alternate-nostril-breathing",
    name: "Alternate Nostril Breathing",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "blue",
    difficulty: "Moderate",
    durations: [5, 10],
    tagline: "A steady, balancing breath that asks for just enough attention.",
    whatIsIt:
      "A yogic breathing pattern where you gently close one nostril at a time, alternating sides with each breath. The light coordination it requires gives a busy mind something simple to hold.",
    howTo: [
      { title: "Settle", detail: "Sit upright and rest your left hand in your lap." },
      { title: "Close the right", detail: "Use your right thumb to gently close your right nostril." },
      { title: "Inhale left", detail: "Breathe in slowly through the left nostril." },
      { title: "Switch", detail: "Close the left nostril, release the right, and exhale." },
      { title: "Continue", detail: "Inhale right, switch, exhale left. That is one full round." },
    ],
    whyItHelps:
      "The slow pace does most of the work, as it does in any paced breathing. The alternating rhythm adds a light coordination task, which some people find easier to stay with than counting.",
    evidenceStrength: "Emerging",
    evidence:
      "Small studies report short-term effects on blood pressure and attention, but trials are mostly small and hard to blind. Treat it as a pleasant paced-breathing variant rather than a distinct proven method.",
    keyReferences: [],
    whenNotTo: [
      "Skip if your nose is congested — straining to breathe through a blocked nostril defeats the purpose.",
    ],
    benefits: ["Balance", "Light focus", "Steadier breath"],
    feelings: ["anxious"],
    goals: ["stress-relief", "focus", "emotional-balance"],
    places: ["home", "desk"],
  },
  {
    id: "noting",
    name: "Noting",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "brain",
    accent: "lavender",
    difficulty: "Moderate",
    durations: [5, 10, 20],
    tagline: "Quietly name what shows up, then let it pass.",
    whatIsIt:
      "A meditation where you silently label experience as it arises — 'thinking', 'hearing', 'aching', 'planning' — then return to resting attention. The naming is light, almost casual.",
    howTo: [
      { title: "Sit comfortably", detail: "Let your posture be upright but relaxed." },
      { title: "Rest attention", detail: "Let your awareness settle, without chasing anything." },
      { title: "Notice", detail: "When something takes your attention, notice that it has." },
      { title: "Name it softly", detail: "Give it a one-word label, silently and without judgment." },
      { title: "Let it go", detail: "Return to resting. Repeat as often as needed." },
    ],
    whyItHelps:
      "Naming an experience creates a small gap between you and it. That gap is what lets a thought or feeling be observed rather than obeyed.",
    evidenceStrength: "Emerging",
    evidence:
      "Labeling emotions has some experimental support as a way to reduce their intensity, and noting is a standard component of mindfulness training. Isolated trials of noting specifically are limited.",
    keyReferences: [],
    whenNotTo: [
      "If labeling turns into analyzing or self-criticism, switch to a body-based practice instead.",
    ],
    benefits: ["Perspective", "Less reactivity", "Clarity"],
    feelings: ["overwhelmed", "frustrated", "resentment", "insecurity", "guilt"],
    goals: ["emotional-balance", "reflection", "focus"],
    places: ["home", "desk", "outside"],
  },
  {
    id: "autogenic-training",
    name: "Autogenic Training",
    category: "relaxation",
    categoryLabel: "Relaxation",
    icon: "waves",
    accent: "sage",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Repeat quiet phrases of warmth and heaviness until the body follows.",
    whatIsIt:
      "A structured relaxation method where you repeat simple phrases to yourself — 'my arms are heavy', 'my arms are warm' — moving through the body. The suggestions are gentle; the body gradually takes them up.",
    howTo: [
      { title: "Lie or sit back", detail: "Get comfortable somewhere you will not be disturbed." },
      { title: "Start with the arms", detail: "Silently repeat 'my right arm is heavy' a few times." },
      { title: "Add warmth", detail: "Then 'my right arm is warm'. Move through both arms and legs." },
      { title: "Include the centre", detail: "Move to 'my heartbeat is calm and regular', then the breath." },
      { title: "Return slowly", detail: "Flex your hands, take a breath, and open your eyes." },
    ],
    whyItHelps:
      "Heaviness and warmth are what muscles and blood vessels actually do as they relax. Naming the sensation invites it, and with repetition the response becomes quicker to find.",
    evidenceStrength: "Moderate",
    evidence:
      "One of the older structured relaxation methods with a real trial literature. Meta-analytic work has found medium-sized effects across a range of stress-related complaints, though many of the underlying studies are dated.",
    keyReferences: [
      "Stetter & Kupper (2002), Applied Psychophysiology and Biofeedback — meta-analysis of autogenic training",
    ],
    whenNotTo: [
      "Learning it takes repetition — a first session may feel like nothing much is happening.",
    ],
    benefits: ["Deep release", "Calmer body", "Better sleep"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "sleep", "emotional-balance"],
    places: ["home", "bed"],
  },
  {
    id: "legs-up-the-wall",
    name: "Legs Up the Wall",
    category: "relaxation",
    categoryLabel: "Relaxation",
    icon: "leaf",
    accent: "sage",
    difficulty: "Gentle",
    durations: [5, 10, 20],
    tagline: "One restful shape. Nothing to do but stay there.",
    whatIsIt:
      "A restorative posture: you lie on your back with your legs resting up against a wall. It requires no strength, no sequence, and no skill — you simply arrange yourself and rest.",
    howTo: [
      { title: "Sit side-on to a wall", detail: "Bring one hip close to the wall." },
      { title: "Swing your legs up", detail: "Lower your back to the floor as your legs rise up the wall." },
      { title: "Settle", detail: "Rest your arms wide, palms up. Let your legs be heavy." },
      { title: "Breathe easily", detail: "No pattern needed. Let the breath find its own pace." },
      { title: "Come out slowly", detail: "Bend your knees, roll to one side, and rest before sitting up." },
    ],
    whyItHelps:
      "An easy inversion that takes the effort out of holding yourself up. For many people, the simple absence of postural work is enough for the nervous system to downshift.",
    evidenceStrength: "Traditional",
    evidence:
      "A long-standing restorative yoga posture. There is little direct trial evidence for this shape specifically; its value is comfort and ease rather than a demonstrated clinical effect.",
    keyReferences: [],
    whenNotTo: [
      "Skip if you have glaucoma, uncontrolled high blood pressure, or are late in pregnancy.",
      "Come down if your feet tingle or go numb.",
    ],
    benefits: ["Physical rest", "Ease", "Wind-down"],
    feelings: ["overwhelmed"],
    goals: ["stress-relief", "sleep"],
    places: ["home", "bed"],
  },
  {
    id: "values-writing",
    name: "Values Writing",
    category: "journaling",
    categoryLabel: "Journaling",
    icon: "book",
    accent: "sand",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Write about what matters most to you, and why.",
    whatIsIt:
      "You pick one value that genuinely matters to you — honesty, family, craft, kindness — and write for ten minutes about why it matters and where it showed up in your life recently.",
    howTo: [
      { title: "Pick one value", detail: "Choose what feels most true right now, not most impressive." },
      { title: "Say why", detail: "Write about why this matters to you personally." },
      { title: "Find an instance", detail: "Describe a recent time you acted on it, however small." },
      { title: "Keep writing", detail: "Do not edit or judge the prose. Ten minutes is plenty." },
      { title: "Close", detail: "Read it back once, then set it aside." },
    ],
    whyItHelps:
      "Reconnecting with a core value appears to buffer the sting of threat and stress — it widens the frame, so a hard moment stops feeling like a verdict on your whole self.",
    evidenceStrength: "Moderate",
    evidence:
      "Self-affirmation writing has a substantial experimental literature showing reduced stress responses and improved performance under threat, though effects are often context-dependent.",
    keyReferences: [
      "Cohen & Sherman (2014), Annual Review of Psychology — the psychology of change: self-affirmation",
    ],
    whenNotTo: [
      "If it slides into listing how you fall short of your values, stop — that is the opposite of the intent.",
    ],
    benefits: ["Perspective", "Steadiness", "Self-respect"],
    feelings: ["overwhelmed", "guilt", "boredom", "insecurity"],
    goals: ["confidence", "reflection", "emotional-balance"],
    places: ["home", "desk"],
  },
  {
    id: "morning-pages",
    name: "Morning Pages",
    category: "journaling",
    categoryLabel: "Journaling",
    icon: "book",
    accent: "sand",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Empty whatever is on your mind onto the page, unedited.",
    whatIsIt:
      "Continuous longhand writing with no topic and no audience. You write whatever is present — errands, grievances, half-thoughts — without stopping to judge or shape it.",
    howTo: [
      { title: "Get paper", detail: "Longhand suits this better than typing, if you have the option." },
      { title: "Start anywhere", detail: "Begin with whatever is in your head, however mundane." },
      { title: "Keep the pen moving", detail: "If you stall, write 'I have nothing to say' until something comes." },
      { title: "Do not edit", detail: "No crossing out, no rereading mid-flow." },
      { title: "Stop and close", detail: "When the time is up, put it away. It is not meant to be read." },
    ],
    whyItHelps:
      "Getting circling thoughts out of your head and onto paper frees up the mental space they were occupying, and often reveals what was actually bothering you underneath.",
    evidenceStrength: "Traditional",
    evidence:
      "A widely used creative practice popularized by Julia Cameron. It shares features with expressive writing, which is better studied, but morning pages themselves have not been trialed directly.",
    keyReferences: [],
    whenNotTo: [
      "If it becomes a daily rehearsal of the same grievance, switch to expressive writing or values writing.",
    ],
    benefits: ["Mental clearing", "Creative flow", "Self-knowledge"],
    feelings: ["overwhelmed", "boredom"],
    goals: ["creativity", "reflection", "stress-relief"],
    places: ["home", "desk"],
  },
  {
    id: "worry-window",
    name: "Worry Window",
    category: "journaling",
    categoryLabel: "Journaling",
    icon: "book",
    accent: "sand",
    difficulty: "Gentle",
    durations: [5, 10],
    tagline: "Give your worries one appointment instead of the whole day.",
    whatIsIt:
      "You set aside a short, fixed window to write down your worries deliberately. Outside the window, when a worry arrives, you note it and postpone it to the next session rather than engaging.",
    howTo: [
      { title: "Open the window", detail: "Decide this is the time. Set a timer." },
      { title: "List the worries", detail: "Write each one down plainly, as it is." },
      { title: "Mark what is actionable", detail: "Note the single next step for anything you can act on." },
      { title: "Leave the rest", detail: "For what you cannot act on, simply let it be written down." },
      { title: "Close the window", detail: "When the timer ends, put the list away until next time." },
    ],
    whyItHelps:
      "Worry tends to expand to fill available time. Containing it to a set period gives the rest of the day a boundary, and writing worries down externalizes them so you stop rehearsing them to remember them.",
    evidenceStrength: "Emerging",
    evidence:
      "Worry postponement is a standard component of cognitive behavioural treatment for generalized anxiety, where the overall package is well supported. Isolated trials of the postponement element alone are fewer.",
    keyReferences: [],
    whenNotTo: [
      "Not a substitute for treatment if worry is persistent and interfering — this pairs with professional support rather than replacing it.",
    ],
    benefits: ["Contained worry", "Clearer head", "Boundaries"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "focus", "sleep"],
    places: ["home", "desk"],
  },
  {
    id: "best-possible-self",
    name: "Best Possible Self",
    category: "visualization",
    categoryLabel: "Visualization",
    icon: "sparkles",
    accent: "lavender",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Picture a future where things went well, in real detail.",
    whatIsIt:
      "You imagine yourself at a future point where you have worked hard and things have gone about as well as they realistically could. Then you describe it concretely — not fantasy, but a plausible good outcome.",
    howTo: [
      { title: "Choose a horizon", detail: "A year from now, or five. Whatever feels vivid." },
      { title: "Imagine it went well", detail: "You put the work in and things turned out well." },
      { title: "Get specific", detail: "What does an ordinary day look like? Who is there? What are you doing?" },
      { title: "Write or picture it", detail: "Hold the detail for the full time, or write it down." },
      { title: "Notice one step", detail: "Before finishing, note one small thing that points that way." },
    ],
    whyItHelps:
      "Imagining a concrete positive future reliably lifts mood in the short term, and making it specific rather than vague seems to be what turns it from wishful thinking into something motivating.",
    evidenceStrength: "Moderate",
    evidence:
      "One of the better-studied positive psychology exercises, with repeated findings of short-term improvements in positive affect and optimism. Effects are modest and tend to fade without repetition.",
    keyReferences: [
      "King (2001), Personality and Social Psychology Bulletin — writing about life goals",
      "Layous et al. (2013), Journal of Happiness Studies — best possible selves and positive affect",
    ],
    whenNotTo: [
      "If imagining a good future mostly highlights the gap with the present, try gratitude or self-compassion instead.",
    ],
    benefits: ["Optimism", "Motivation", "Direction"],
    feelings: ["lonely", "boredom", "insecurity"],
    goals: ["confidence", "energy", "reflection"],
    places: ["home", "desk", "outside"],
  },
  {
    id: "safe-place-imagery",
    name: "Safe Place Imagery",
    category: "visualization",
    categoryLabel: "Visualization",
    icon: "leaf",
    accent: "sage",
    difficulty: "Gentle",
    durations: [5, 10],
    tagline: "Build one calm place in detail, and return to it.",
    whatIsIt:
      "You construct a place — real or imagined — where you feel entirely at ease, and fill it in through every sense. With repetition it becomes somewhere you can return to quickly.",
    howTo: [
      { title: "Choose a place", detail: "Somewhere calm. It does not need to be real." },
      { title: "Look around", detail: "What do you see? Light, colour, distance." },
      { title: "Add the other senses", detail: "Sound, temperature, texture underfoot, any scent." },
      { title: "Place yourself in it", detail: "Notice where you are standing or sitting, and how your body feels." },
      { title: "Anchor it", detail: "Give it a one-word name so you can find it again quickly." },
    ],
    whyItHelps:
      "Sensory-rich imagery occupies the same mental channels that distressing imagery uses, and a well-rehearsed calm scene gives attention somewhere concrete to go.",
    evidenceStrength: "Traditional",
    evidence:
      "A long-standing component of guided imagery and stabilization work in therapy. Widely used and clinically familiar, but rarely trialed on its own.",
    keyReferences: [],
    whenNotTo: [
      "If unwanted images intrude, open your eyes and switch to a grounding or movement practice.",
    ],
    benefits: ["Calm", "A place to return to", "Steadier feeling"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "sleep", "emotional-balance"],
    places: ["home", "desk", "bed"],
  },
  {
    id: "mountain-imagery",
    name: "Mountain Imagery",
    category: "visualization",
    categoryLabel: "Visualization",
    icon: "sun",
    accent: "sand",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Borrow the steadiness of something that weather passes over.",
    whatIsIt:
      "You picture a mountain in detail, then let yourself take on its qualities — grounded, unhurried, unchanged by the weather that crosses it. Seasons and storms come and go; the mountain stays.",
    howTo: [
      { title: "Picture a mountain", detail: "Any mountain. See its base, its slopes, its summit." },
      { title: "Let it be solid", detail: "Notice its weight and stillness." },
      { title: "Bring the weather", detail: "Imagine storms, snow, sun crossing it in turn." },
      { title: "Become it", detail: "Let your own posture take on the same grounded quality." },
      { title: "Rest as the mountain", detail: "Let thoughts and moods be weather passing over." },
    ],
    whyItHelps:
      "The image gives a felt sense of a useful idea: moods are events that move across you rather than facts about who you are. Holding it in the body makes it more available than the idea alone.",
    evidenceStrength: "Traditional",
    evidence:
      "A well-known imagery practice from mindfulness-based stress reduction. The wider MBSR programme is well studied, but this individual exercise has not been trialed separately.",
    keyReferences: [],
    whenNotTo: [
      "If a stern or immovable image feels harsh rather than steadying, loving-kindness may suit you better.",
    ],
    benefits: ["Groundedness", "Perspective", "Stability"],
    feelings: ["overwhelmed", "frustrated", "insecurity", "resentment"],
    goals: ["emotional-balance", "confidence", "reflection"],
    places: ["home", "outside"],
  },
  {
    id: "gentle-stretching",
    name: "Gentle Stretching",
    category: "movement",
    categoryLabel: "Movement",
    icon: "footprints",
    accent: "sage",
    difficulty: "Gentle",
    durations: [5, 10],
    tagline: "Unhurried movement to find where you have been holding on.",
    whatIsIt:
      "A short sequence of slow, easy stretches — neck, shoulders, back, hips — held only as long as is comfortable. The aim is attention and release, not flexibility.",
    howTo: [
      { title: "Start at the top", detail: "Slow neck rolls, then shoulder circles." },
      { title: "Open the chest", detail: "Clasp your hands behind you and lift gently." },
      { title: "Fold forward", detail: "Let your head and arms hang heavy. Bend your knees freely." },
      { title: "Twist", detail: "Seated or standing, turn gently to each side." },
      { title: "Finish still", detail: "Stand or sit quietly and notice what changed." },
    ],
    whyItHelps:
      "Stress settles into the body as held tension long before we notice it mentally. Moving through the usual holding places surfaces it and gives it somewhere to go.",
    evidenceStrength: "Traditional",
    evidence:
      "Stretching is widely recommended for tension and comfort. Trials tend to study full yoga or exercise programmes rather than brief stretching alone, so treat the specific claim modestly.",
    keyReferences: [],
    whenNotTo: [
      "Never stretch into pain — ease off at the first sharp sensation.",
      "Work within your range if you have joint or back problems.",
    ],
    benefits: ["Released tension", "Body awareness", "Comfort"],
    feelings: ["overwhelmed"],
    goals: ["stress-relief", "energy", "emotional-balance"],
    places: ["home", "desk", "outside"],
    needsMovement: true,
  },
  {
    id: "awe-walk",
    name: "Awe Walk",
    category: "movement",
    categoryLabel: "Movement",
    icon: "sun",
    accent: "sand",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Walk with the deliberate intention of noticing something vast.",
    whatIsIt:
      "An ordinary walk taken with one instruction: look for things that are large, intricate, or unexpected. Sky, old trees, architecture, the detail in something small. Attention goes outward.",
    howTo: [
      { title: "Go outside", detail: "Anywhere will do — a park, a street, a garden." },
      { title: "Put the phone away", detail: "Attention outward is the whole practice." },
      { title: "Look for scale", detail: "Something vast, ancient, or intricate." },
      { title: "Actually stop", detail: "When something catches you, pause and take it in." },
      { title: "Let yourself feel small", detail: "In the good sense — one part of something much larger." },
    ],
    whyItHelps:
      "Awe appears to shrink self-focus, and self-focused rumination is a large part of what makes low mood and anxiety feel inescapable. Walking adds the well-established benefits of gentle movement outdoors.",
    evidenceStrength: "Emerging",
    evidence:
      "A randomized study in older adults found that adding an awe-seeking instruction to weekly walks increased positive emotion and reduced self-focus relative to ordinary walks. Promising, but a small literature so far.",
    keyReferences: [
      "Sturm et al. (2020), Emotion — awe walks and prosocial emotion in older adults",
      "Kaplan (1995), Journal of Environmental Psychology — attention restoration theory",
    ],
    whenNotTo: [
      "Needs somewhere you feel safe walking — otherwise try imagery indoors instead.",
    ],
    benefits: ["Perspective", "Lifted mood", "Less rumination"],
    feelings: ["lonely", "overwhelmed", "boredom"],
    goals: ["emotional-balance", "energy", "creativity", "reflection"],
    places: ["outside", "walking"],
    needsMovement: true,
  },
  {
    id: "qigong-flow",
    name: "Qigong Flow",
    category: "movement",
    categoryLabel: "Movement",
    icon: "waves",
    accent: "sage",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Slow, repeating movements paired with the breath.",
    whatIsIt:
      "A short sequence of slow, flowing movements coordinated with breathing — raising and lowering the arms, shifting weight, gentle turns. Repetitive by design, so the mind can settle into it.",
    howTo: [
      { title: "Stand easy", detail: "Feet about hip-width, knees soft, shoulders down." },
      { title: "Find the breath", detail: "Take a few slow breaths before moving." },
      { title: "Raise and lower", detail: "Float the arms up on the inhale, lower on the exhale." },
      { title: "Add weight shifts", detail: "Rock slowly from one foot to the other with the breath." },
      { title: "Repeat and close", detail: "Continue the cycle, then stand still for a moment." },
    ],
    whyItHelps:
      "Combines three things that each help on their own: slow breathing, gentle movement, and a repetitive pattern that occupies attention without demanding much of it.",
    evidenceStrength: "Emerging",
    evidence:
      "Reviews of qigong and tai chi report benefits for stress, mood, and balance, but study quality varies considerably and blinding is difficult. The direction is encouraging rather than settled.",
    keyReferences: [],
    whenNotTo: [
      "Use a chair-based version or skip if standing and shifting weight is unsteady for you.",
    ],
    benefits: ["Calm energy", "Balance", "Embodiment"],
    feelings: ["anxious"],
    goals: ["energy", "stress-relief", "emotional-balance"],
    places: ["home", "outside"],
    needsMovement: true,
  },
  {
    id: "three-good-things",
    name: "Three Good Things",
    category: "gratitude",
    categoryLabel: "Gratitude",
    icon: "sparkles",
    accent: "sand",
    difficulty: "Gentle",
    durations: [2, 5],
    tagline: "Name three things that went well, and why they did.",
    whatIsIt:
      "At the end of the day you write down three things that went well, however ordinary, and for each one note what caused it. The 'why' matters as much as the item.",
    howTo: [
      { title: "Look back at the day", detail: "Anything that went well counts. Small is fine." },
      { title: "Write the first", detail: "Describe what happened in a sentence." },
      { title: "Say why it happened", detail: "What brought it about? Your part in it counts." },
      { title: "Do two more", detail: "Three is the whole practice." },
      { title: "Read them back", detail: "Take a moment with the list before closing it." },
    ],
    whyItHelps:
      "Attention drifts toward what went wrong by default. Deliberately accounting for what went well, and for your role in it, gradually widens what you notice.",
    evidenceStrength: "Moderate",
    evidence:
      "One of the few positive psychology exercises tested in a randomized trial with follow-up, where it was associated with increased happiness and reduced depressive symptoms over several months.",
    keyReferences: [
      "Seligman et al. (2005), American Psychologist — empirical validation of positive interventions",
      "Emmons & McCullough (2003), Journal of Personality and Social Psychology — counting blessings",
    ],
    whenNotTo: [
      "On a genuinely hard day, forcing this can feel dismissive. Self-compassion may fit better.",
    ],
    benefits: ["Brighter outlook", "Noticing more", "Better sleep"],
    feelings: ["lonely", "insecurity"],
    goals: ["emotional-balance", "reflection", "confidence"],
    places: ["home", "bed", "desk"],
  },
  {
    id: "gratitude-letter",
    name: "Gratitude Letter",
    category: "gratitude",
    categoryLabel: "Gratitude",
    icon: "heart",
    accent: "sand",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "Write to someone who helped you and was never properly thanked.",
    whatIsIt:
      "You write a specific letter to one person who made a difference to you and was never fully thanked — naming what they did and what it meant. Sending it is optional; writing it is the practice.",
    howTo: [
      { title: "Choose one person", detail: "Someone whose help you never properly acknowledged." },
      { title: "Name what they did", detail: "Be concrete and specific, not general." },
      { title: "Say what it meant", detail: "Describe the difference it made to you, then and since." },
      { title: "Write to them directly", detail: "Use 'you'. Keep it to a page." },
      { title: "Decide about sending", detail: "Sending it deepens the effect, but is entirely optional." },
    ],
    whyItHelps:
      "Specific, person-directed gratitude tends to land harder than general thankfulness, and it works against loneliness by bringing a real relationship clearly to mind.",
    evidenceStrength: "Moderate",
    evidence:
      "The gratitude visit is among the better-tested positive interventions, associated with the largest short-term happiness gains in trial work, though the effect typically fades over weeks.",
    keyReferences: [
      "Seligman et al. (2005), American Psychologist — empirical validation of positive interventions",
    ],
    whenNotTo: [
      "If the relationship is complicated or painful, expressive writing gives you more room than a thank-you.",
    ],
    benefits: ["Connection", "Warmth", "Meaning"],
    feelings: ["lonely"],
    goals: ["emotional-balance", "reflection", "confidence"],
    places: ["home", "desk"],
  },
  {
    id: "examen",
    name: "The Examen",
    category: "prayer",
    categoryLabel: "Prayer",
    icon: "moon",
    accent: "sand",
    difficulty: "Gentle",
    durations: [10, 20],
    tagline: "A structured look back over the day, held prayerfully.",
    whatIsIt:
      "A daily review from the Ignatian tradition: you look back over the day with gratitude, notice where you felt closest to and furthest from what you value, and look ahead to tomorrow.",
    howTo: [
      { title: "Become still", detail: "Settle and ask for light on the day." },
      { title: "Give thanks", detail: "Name what you are grateful for from today." },
      { title: "Review the day", detail: "Walk through it hour by hour, without judging." },
      { title: "Notice the movements", detail: "Where were you most alive? Where most distant?" },
      { title: "Look toward tomorrow", detail: "Ask for what you need for the day ahead." },
    ],
    whyItHelps:
      "Combines gratitude, structured reflection, and an intention for tomorrow. For those with a faith practice, holding it prayerfully adds meaning that a plain review does not carry.",
    evidenceStrength: "Traditional",
    evidence:
      "A centuries-old Ignatian practice. Its individual components overlap with better-studied gratitude and reflection exercises, but the Examen itself has not been trialed.",
    keyReferences: ["Ignatian spiritual tradition; components overlap with studied gratitude practices"],
    whenNotTo: [
      "If reviewing the day turns into an inventory of failures, three good things is the gentler shape.",
    ],
    benefits: ["Meaning", "Reflection", "Gratitude"],
    feelings: ["lonely", "guilt"],
    goals: ["reflection", "emotional-balance"],
    places: ["home", "bed"],
    religiousOnly: true,
  },
  {
    id: "lectio-divina",
    name: "Lectio Divina",
    category: "prayer",
    categoryLabel: "Prayer",
    icon: "book",
    accent: "sand",
    difficulty: "Moderate",
    durations: [10, 20],
    tagline: "Read a short sacred passage slowly, several times over.",
    whatIsIt:
      "A contemplative way of reading: you take a very short passage and move through four unhurried stages — reading, reflecting, responding, and resting — letting a word or phrase settle.",
    howTo: [
      { title: "Choose a short passage", detail: "A few lines is plenty." },
      { title: "Read slowly", detail: "Read it through once, unhurried, aloud if you can." },
      { title: "Reflect", detail: "Read again. Notice which word or phrase stays with you." },
      { title: "Respond", detail: "Read a third time and respond inwardly, in your own words." },
      { title: "Rest", detail: "Set the text down and simply rest in the quiet." },
    ],
    whyItHelps:
      "The slow repetition gives a restless mind a gentle anchor, and for those to whom the text means something, the reflection carries meaning that a neutral focus object would not.",
    evidenceStrength: "Traditional",
    evidence:
      "A monastic practice with a very long history. Modern trial evidence is essentially absent; its value here is meaning and contemplative depth for those it speaks to.",
    keyReferences: ["Christian monastic tradition; limited modern trials"],
    whenNotTo: [
      "Only meaningful if the text holds significance for you — focused attention offers a similar shape without it.",
    ],
    benefits: ["Depth", "Meaning", "Quiet focus"],
    feelings: ["lonely"],
    goals: ["reflection", "focus", "emotional-balance"],
    places: ["home"],
    religiousOnly: true,
  },
  {
    id: "bhramari",
    name: "Bhramari (Humming Breath)",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "waves",
    accent: "blue",
    difficulty: "Gentle",
    durations: [2, 5, 10],
    tagline: "A long, low hum on every exhale. Easier than it sounds, and oddly settling.",
    whatIsIt:
      "You breathe in normally, then hum softly all the way through the exhale, like a bee. Ears can be lightly covered to make the sound fill your head. The hum is quiet — this is not singing.",
    howTo: [
      { title: "Sit comfortably", detail: "Upright but relaxed. Close your eyes if that feels right." },
      { title: "Inhale through the nose", detail: "An ordinary breath in, unhurried." },
      { title: "Hum the exhale out", detail: "Low and soft, lips closed, all the way to the end of the breath." },
      { title: "Let it be long", detail: "The hum naturally stretches the exhale. Do not force it." },
      { title: "Repeat", detail: "Continue for the full session, resting between rounds if you need to." },
    ],
    whyItHelps:
      "Humming does two things at once: it lengthens the exhale, which is the part of the breath that calms, and the vibration gives your attention something physical and immediate to rest on.",
    evidenceStrength: "Emerging",
    evidence:
      "Humming is well documented to raise nasal nitric oxide dramatically, and small trials report benefits for sleep and anxiety. The mechanism evidence is much firmer than the clinical evidence, so treat it as a promising calming practice rather than a proven treatment.",
    keyReferences: [
      "Weitzberg & Lundberg (2002), American Journal of Respiratory and Critical Care Medicine — humming and nasal nitric oxide",
    ],
    whenNotTo: [
      "Skip during an ear infection or if humming aggravates ringing in the ears.",
    ],
    benefits: ["Settling", "Longer exhale", "Easy focus"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "sleep", "emotional-balance"],
    places: ["home", "bed"],
    acuteCalming: true,
  },
  {
    id: "ujjayi",
    name: "Ujjayi (Ocean Breath)",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "waves",
    accent: "blue",
    difficulty: "Moderate",
    durations: [5, 10, 20],
    tagline: "A soft ocean sound at the back of the throat, steadying the breath.",
    whatIsIt:
      "You narrow the back of the throat very slightly so the breath makes a quiet, steady sound — like distant surf. The sound is a feedback signal: as long as it stays even, so is your breathing.",
    howTo: [
      { title: "Find the sensation", detail: "Exhale through an open mouth as if fogging a window." },
      { title: "Close the mouth", detail: "Keep that same slight throat narrowing, breathing through the nose." },
      { title: "Listen", detail: "A soft, steady ocean sound on both the inhale and exhale." },
      { title: "Even out the length", detail: "Aim for the in-breath and out-breath to sound equally long." },
      { title: "Continue", detail: "Let the sound stay quiet. Strain means you are trying too hard." },
    ],
    whyItHelps:
      "The slight resistance naturally slows the breath, and the audible feedback makes irregularity obvious — so the practice largely corrects itself without you having to count.",
    evidenceStrength: "Emerging",
    evidence:
      "Slow, resistance-based breathing has reasonable support for calming physiological arousal, but studies of Ujjayi specifically are few and usually embedded in wider yoga programmes.",
    keyReferences: [],
    whenNotTo: [
      "Ease off if your throat feels scratchy or the sound becomes effortful.",
    ],
    benefits: ["Calm alertness", "Even breathing", "Steady attention"],
    feelings: ["anxious"],
    goals: ["focus", "stress-relief", "emotional-balance"],
    places: ["home", "desk"],
  },
  {
    id: "kapalabhati",
    name: "Kapalabhati (Skull-Shining Breath)",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "sun",
    accent: "sand",
    difficulty: "Deeper",
    durations: [2, 5],
    tagline: "Short, sharp exhales through the nose. Wakes you up quickly.",
    whatIsIt:
      "A rapid technique: sharp, active exhales driven from the belly, with the inhale simply falling in between. Done in short rounds with normal breathing in between. This is a stimulating practice, not a calming one.",
    howTo: [
      { title: "Sit upright", detail: "Spine tall, one hand on the belly if it helps you feel the motion." },
      { title: "Exhale sharply", detail: "A short, quick pull inward at the navel, pushing air out the nose." },
      { title: "Let the inhale happen", detail: "Do not pull it in — release the belly and air enters on its own." },
      { title: "Build a round", detail: "20 to 30 of these, then stop and breathe normally." },
      { title: "Rest between rounds", detail: "Several normal breaths before starting another round." },
    ],
    whyItHelps:
      "The rapid rhythm raises alertness and shifts the body toward an activated state, which is why it suits flatness or sluggishness rather than agitation.",
    evidenceStrength: "Emerging",
    evidence:
      "Studies report short-term effects on alertness and cognitive processing, but samples are small and the practice is hard to blind. The traditional cleansing claims are not supported by physiological evidence.",
    keyReferences: [],
    whenNotTo: [
      "Not suitable if you are pregnant, have high blood pressure, heart conditions, hernia, or recent abdominal surgery.",
      "Stop immediately if you feel dizzy, tingly, or lightheaded — that is over-breathing, not progress.",
      "Avoid if you are prone to panic; the rapid breathing can mimic and trigger it.",
    ],
    benefits: ["Alertness", "Energy", "Clearer head"],
    feelings: [],
    goals: ["energy", "focus"],
    places: ["home"],
    breathHolds: true,
  },
  {
    id: "bhastrika",
    name: "Bhastrika (Bellows Breath)",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "sand",
    difficulty: "Deeper",
    durations: [2, 5],
    tagline: "Forceful in and out through the nose, like a bellows. Strong stuff.",
    whatIsIt:
      "Both the inhale and the exhale are active and forceful, moving air rapidly in and out through the nose. Traditionally practised in short rounds, often followed by a held breath and a return to stillness.",
    howTo: [
      { title: "Sit tall", detail: "Shoulders relaxed, arms loose." },
      { title: "Breathe in forcefully", detail: "A strong, full inhale through the nose." },
      { title: "Breathe out forcefully", detail: "Equally strong out through the nose. Both directions are active." },
      { title: "Keep the rhythm even", detail: "About 10 to 15 breaths, in and out matched in strength." },
      { title: "Stop and settle", detail: "Return to normal breathing and notice the after-effect before repeating." },
    ],
    whyItHelps:
      "A deliberate sympathetic surge followed by stillness. The contrast is the point — the settling afterwards tends to feel deeper than the state you started in.",
    evidenceStrength: "Emerging",
    evidence:
      "Evidence for rapid forceful breathing is early and mostly limited to short-term measures of arousal and endurance. Rigorous trials are scarce.",
    keyReferences: [],
    whenNotTo: [
      "Not suitable if you are pregnant, have high blood pressure, heart or lung conditions, glaucoma, or epilepsy.",
      "Stop at once if you feel dizzy or faint.",
      "Avoid if you are prone to panic or air hunger — this practice deliberately drives arousal upward.",
    ],
    benefits: ["Strong energy", "Heat", "Alertness"],
    feelings: [],
    goals: ["energy", "confidence"],
    places: ["home"],
    breathHolds: true,
  },
  {
    id: "sheetali",
    name: "Sheetali (Cooling Breath)",
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "leaf",
    accent: "sage",
    difficulty: "Gentle",
    durations: [2, 5, 10],
    tagline: "Draw air across the tongue. It genuinely feels cooling.",
    whatIsIt:
      "You inhale through a curled tongue — or through lightly clenched teeth if your tongue does not curl — and exhale through the nose. The incoming air passes over moisture and feels distinctly cool.",
    howTo: [
      { title: "Curl the tongue", detail: "Into a tube if you can. If not, part the lips and press the teeth together lightly." },
      { title: "Inhale through it", detail: "A slow breath in across the tongue. Notice the coolness." },
      { title: "Close the mouth", detail: "Draw the tongue back in and close the lips." },
      { title: "Exhale through the nose", detail: "Slow and unhurried." },
      { title: "Repeat", detail: "Continue gently for the session." },
    ],
    whyItHelps:
      "Evaporative cooling across the tongue produces a strong, immediate physical sensation, and the slow nasal exhale does the usual calming work. The vivid sensory cue makes it easy to stay with when the mind is racing.",
    evidenceStrength: "Traditional",
    evidence:
      "A long-standing yogic cooling practice. Direct trial evidence is very limited; the cooling sensation is real and immediate, the wider claims are traditional rather than demonstrated.",
    keyReferences: [],
    whenNotTo: [
      "Skip in cold weather or if you are already chilled.",
      "Not ideal with asthma or a respiratory infection, as it draws cool air in through the mouth.",
    ],
    benefits: ["Cooling", "Quick settling", "Vivid focus"],
    feelings: ["anxious", "overwhelmed"],
    goals: ["stress-relief", "sleep", "emotional-balance"],
    places: ["home", "outside", "bed"],
  },
  {
    id: "mantra-repetition",
    name: "Mantra Repetition",
    category: "meditation",
    categoryLabel: "Meditation",
    icon: "brain",
    accent: "lavender",
    difficulty: "Gentle",
    durations: [5, 10, 20],
    tagline: "Repeat one phrase you actually believe in, until it crowds out the rest.",
    whatIsIt:
      "You choose a short phrase that points at something you genuinely value — steadiness, courage, kindness, patience — and repeat it silently, over and over. No particular tradition or language is required; the phrase is yours to pick.",
    howTo: [
      { title: "Choose your phrase", detail: "Something short that represents an ideal you hold. A word or a few words." },
      { title: "Settle", detail: "Sit comfortably and take a few unhurried breaths." },
      { title: "Begin repeating", detail: "Silently, at whatever pace feels natural. It need not match the breath." },
      { title: "Return when you drift", detail: "You will drift. Notice it, and pick the phrase back up without comment." },
      { title: "Let it thin out", detail: "Toward the end, let the repetition soften and simply sit for a moment." },
    ],
    whyItHelps:
      "Attention has limited room. An untended mind fills that room with whatever is loudest — usually rehearsal, worry, and replay. Repeating one chosen phrase occupies the same space deliberately, so instead of trying to stop thinking, you are giving the mind one thing worth holding. For overthinking in particular, having somewhere specific to return to tends to work better than trying to go blank.",
    evidenceStrength: "Mixed",
    evidence:
      "Mantra-based meditation has been studied for decades with real reported effects on anxiety and blood pressure, but the literature is uneven: many trials are small, hard to blind, and some carry funding or allegiance conflicts. Reviews disagree on how much of the benefit is specific to mantra versus common to sitting quietly. The framing above is a rationale for why it is easy to stick with, not a demonstrated mechanism.",
    keyReferences: [],
    whenNotTo: [
      "If repetition starts to feel like forcing or self-pressure, switch to open awareness or a breath practice.",
      "Choose the phrase yourself — an imposed one tends not to hold attention.",
    ],
    benefits: ["Somewhere to return", "Less rumination", "Steady focus"],
    feelings: ["overwhelmed", "anxious", "lonely", "frustrated", "insecurity", "resentment"],
    goals: ["focus", "reflection", "emotional-balance", "stress-relief"],
    places: ["home", "desk", "outside", "bed"],
  },
]

/* ---------------- Question definitions ---------------- */

export const FEELING_OPTIONS: { value: Feeling; label: string; feeling: string; impact: string }[] = [
  {
    "value": "anxious",
    "label": "Anxiety",
    "feeling": "A persistent state of dread, worry, or nervousness about future uncertainties.",
    "impact": "It triggers physical tension, a racing heart, and overthinking, making it difficult to focus on the present moment."
  },
  {
    "value": "frustrated",
    "label": "Frustration",
    "feeling": "Aggravation that occurs when your efforts are blocked or goals are hindered.",
    "impact": "It often leads to irritability and can quickly escalate into anger if the obstacle isn\u2019t resolved."
  },
  {
    "value": "lonely",
    "label": "Loneliness",
    "feeling": "A painful sense of emptiness stemming from a lack of meaningful connection or feeling misunderstood.",
    "impact": "It can occur even when surrounded by people, leading to feelings of isolation and alienation."
  },
  {
    "value": "overwhelmed",
    "label": "Overwhelm",
    "feeling": "The sensation that the demands on your time, energy, or emotions are far exceeding your capacity to cope.",
    "impact": "It causes mental paralysis, making even simple, everyday tasks feel monumentally difficult."
  },
  {
    "value": "guilt",
    "label": "Guilt",
    "feeling": "A heavy internal remorse born from the belief that you have violated your own moral code or hurt someone else.",
    "impact": "It traps the mind in a cycle of self-blame, regret, and a desire to undo past actions."
  },
  {
    "value": "boredom",
    "label": "Boredom",
    "feeling": "A restless, empty state characterized by a lack of interest in your current environment or activities.",
    "impact": "It creates a frustrating paradox where you want to be engaged in something meaningful but lack the motivation or options to do so."
  },
  {
    "value": "resentment",
    "label": "Resentment",
    "feeling": "A slow-burning, bitter anger directed at a person, group, or situation due to perceived unfair treatment.",
    "impact": "It eats away at peace of mind because it involves replaying past grievances over and over again."
  },
  {
    "value": "insecurity",
    "label": "Insecurity",
    "feeling": "A profound lack of confidence accompanied by self-doubt and a fear of being judged or exposed as inadequate.",
    "impact": "It drives people to constantly compare themselves to others, creating social anxiety and a fear of failure."
  }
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

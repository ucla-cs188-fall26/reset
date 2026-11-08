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

export const defaultOnboarding: OnboardingData = {
  comfort: [],
  considerations: [],
  limitations: [],
  completed: false,
}

export const PRACTICES: Practice[] = [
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
    feelings: ["anxious", "overwhelmed", "restless"],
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
    feelings: ["anxious", "overwhelmed", "calm", "focused"],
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
    feelings: ["anxious", "overwhelmed", "restless", "focused"],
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
    feelings: ["anxious", "restless", "overwhelmed"],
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
    durations: [10, 20],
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
    feelings: ["restless", "overwhelmed", "anxious", "unmotivated"],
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
    feelings: ["restless", "overwhelmed", "anxious"],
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
    feelings: ["focused", "restless", "calm"],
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
    feelings: ["calm", "focused"],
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
    feelings: ["lonely", "sad", "overwhelmed"],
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
    feelings: ["sad", "lonely", "overwhelmed", "unmotivated"],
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
    feelings: ["sad", "unmotivated", "lonely", "calm"],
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
    feelings: ["overwhelmed", "sad", "anxious"],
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
    feelings: ["restless", "unmotivated", "anxious", "overwhelmed"],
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
    feelings: ["unmotivated", "anxious", "calm"],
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
    feelings: ["lonely", "sad", "calm"],
    goals: ["reflection", "emotional-balance"],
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

const ACUTE_FEELINGS: Feeling[] = ["anxious", "overwhelmed"]

function buildReason(practice: Practice, answers: FinderAnswers): string {
  const feelingMatch = answers.feeling && practice.feelings.includes(answers.feeling)
  const goalMatch = answers.goal && practice.goals.includes(answers.goal)
  const acute =
    answers.feeling && ACUTE_FEELINGS.includes(answers.feeling) && answers.time !== undefined && answers.time <= 5

  if (acute && practice.acuteCalming) {
    return `In head-to-head research, brief breathing like this calms an ${FEELING_LABEL[answers.feeling!]} moment faster than meditation.`
  }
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

export function recommend(answers: FinderAnswers, onboarding: OnboardingData): Recommendation[] {
  const traumaFlag = onboarding.considerations.includes("trauma")
  const panicFlag = onboarding.considerations.includes("panic")
  const acute =
    answers.feeling !== undefined &&
    ACUTE_FEELINGS.includes(answers.feeling) &&
    answers.time !== undefined &&
    answers.time <= 5

  const scored = PRACTICES.map((practice) => {
    let score = 0

    if (answers.feeling && practice.feelings.includes(answers.feeling)) score += 5
    if (answers.goal && practice.goals.includes(answers.goal)) score += 5
    if (answers.place && practice.places.includes(answers.place)) score += 3

    // Time fit
    if (answers.time !== undefined) {
      const fits = practice.durations.some((d) => d <= answers.time!)
      if (fits) score += 2
      else score -= 2
    }

    /* Evidence-informed rules (Balban 2023; decision tree) */

    // Acute distress + little time: extended-exhale breathwork beats meditation head-to-head
    if (acute) {
      if (practice.acuteCalming) score += 4
      if (practice.category === "meditation") score -= 2
    }

    // Evidence-strength nudge: prefer better-evidenced practices at equal fit
    if (practice.evidenceStrength === "Strong") score += 1
    else if (practice.evidenceStrength === "Moderate") score += 0.5

    /* Safety gates — applied before ranking, non-overridable */

    // Trauma-sensitive routing: suppress open-monitoring / prolonged inward practices,
    // prefer grounding and movement (Britton 2021; Farias 2020)
    if (traumaFlag) {
      if (practice.traumaSensitive) score -= 100
      if (practice.needsMovement || practice.acuteCalming) score += 1.5
    }

    // Breath-holds can trigger air hunger / panic in panic-prone users
    if (panicFlag && practice.breathHolds) score -= 100

    // Physical limitations exclude movement
    if (practice.needsMovement && onboarding.limitations.includes("mobility")) score -= 100

    // Religious preference
    if (practice.religiousOnly) {
      if (onboarding.religious === "spiritual") score += 1
      else if (onboarding.religious === "secular") score -= 100
    }

    // Onboarding comfort boosts familiar categories
    if (onboarding.comfort.includes(practice.category)) score += 1.5

    // Beginners: prefer the simplest, most portable practices (adherence rule)
    if (onboarding.experience === "new") {
      if (practice.difficulty === "Gentle") score += 1
      if (practice.difficulty === "Deeper") score -= 2
    }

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

/* Gentle care note shown when the goal or considerations suggest first-line clinical care */
export function careNote(answers: FinderAnswers, onboarding: OnboardingData): string | null {
  if (answers.goal === "sleep" && onboarding.considerations.includes("sleep")) {
    return "For ongoing sleep trouble, the most effective treatment is CBT-I with a professional. These practices are gentle companions, not a replacement."
  }
  if (onboarding.considerations.includes("low-mood") && (answers.feeling === "sad" || answers.goal === "emotional-balance")) {
    return "If low mood has been with you a while, these practices work best alongside proper support. You deserve both."
  }
  return null
}

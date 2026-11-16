import { STATE_PRACTICES } from "./state-practices"
import type { Step } from "./practice-data"
import { BREATHING_GUIDANCE } from "./breathing-guidance"

export const DEFERRED_GUIDANCE: Record<string, string> = {
  "autogenic-training": "Define and review the complete suggestion sequence.",
  "gentle-stretching": "Define movements and supported variants before illustrating.",
  "qigong-flow": "Define and review the complete movement sequence.",
}

export interface BreathPhase extends Step {
  seconds: number
}
export interface PracticeGuidance {
  mode: "cards" | "quiet" | "paced" | "timed" | "audio"
  preparation: string
  example?: string
  steps: Step[]
  closing: string
  phases?: BreathPhase[]
  maxCycles?: number
}

const steps = (items: [string, string][]): Step[] => items.map(([title, detail]) => ({ title, detail }))
const cards = (preparation: string, items: [string, string][], closing: string, example?: string): PracticeGuidance =>
  ({ mode: "cards", preparation, steps: steps(items), closing, example })
const quiet = (preparation: string, title: string, detail: string, closing: string, example?: string): PracticeGuidance =>
  ({ mode: "quiet", preparation, steps: [{ title, detail }], closing, example })
const timed = (...args: Parameters<typeof cards>): PracticeGuidance => ({ ...cards(...args), mode: "timed" })

/** Authored guides with text, visual examples, and timed breath phases.
 * Audio-led entries still need recordings. Four entries remain deferred.
 */
export const PRACTICE_GUIDANCE: Record<string, PracticeGuidance> = {
  ...Object.fromEntries(STATE_PRACTICES.map(practice => [practice.id, {
    mode: "cards" as const, preparation: practice.whatIsIt,
    steps: practice.howTo, closing: practice.closing,
  }])),
  "yoga-nidra": {
    mode: "audio",
    preparation: "Lie on your bed or a mat and get comfortable. The recording guides your attention through the body with long quiet pauses. If sleep comes, let yourself drift. You can move or stop at any time.",
    steps: [{ title: "Rest into sleep", detail: "Listen to the voice. There is no need to follow every word or become perfectly relaxed." }],
    closing: "Take your time. You can stay with the rest or move gently when you are ready.",
  },
  ...BREATHING_GUIDANCE,
  "cyclic-sighing": quiet(
    "Sit or stand comfortably. Read one complete cycle before starting; follow your own comfortable pace.",
    "Two inhales, one long exhale",
    "Inhale through your nose. Add a smaller second sip of air. Let a longer, unforced exhale leave through your mouth. Repeat gently; return to ordinary breathing whenever you need to.",
    "Let the pattern go and return to your natural breathing. Notice how you feel without trying to change it."),
  "resonance-breathing": {
    mode: "paced", preparation: "Sit comfortably and let your shoulders soften. The guide alternates five seconds in and five seconds out. Follow only while it feels easy; you can switch to your own pace.",
    steps: [{ title: "An even rhythm", detail: "A gentle inhale, then an equally unhurried exhale. No holds or force." }],
    phases: [
      { title: "Inhale", detail: "Breathe in gently through your nose.", seconds: 5 },
      { title: "Exhale", detail: "Let the breath leave softly, without pushing.", seconds: 5 },
    ], closing: "Let go of the count and return to your usual breath." },
  "box-breathing": {
    mode: "paced", preparation: "Sit or stand comfortably. Preview the pattern: inhale, hold, exhale, pause — four seconds each. If holds feel uncomfortable, stop the pattern and breathe naturally.",
    steps: [{ title: "Four equal phases", detail: "Inhale → hold → exhale → pause. Keep the effort gentle." }],
    phases: [
      { title: "Inhale", detail: "Breathe in gently.", seconds: 4 },
      { title: "Hold", detail: "Rest briefly with the breath in. Do not strain.", seconds: 4 },
      { title: "Exhale", detail: "Let the breath out gently.", seconds: 4 },
      { title: "Pause", detail: "Rest briefly before the next inhale. Breathe whenever you need to.", seconds: 4 },
    ], closing: "Release the counting. Let your breathing find its ordinary rhythm." },
  "bhramari": quiet(
    "Sit comfortably. This is a quiet hum, not singing. Read the sequence before putting the screen aside.",
    "Hum softly on the exhale",
    "Take an ordinary breath through your nose. With lips closed, let a soft hum accompany the exhale. Let the next inhale come naturally. Repeat at your own pace, with ordinary breaths between rounds whenever you want.",
    "Stop humming and take a few ordinary breaths. Notice the quiet that follows."),
  "body-scan": timed(
    "Lie or sit comfortably. The guide moves automatically from head to feet, then rests with the whole body. Each area gets an equal share of your session. Pause whenever you want longer in one place.",
    [
      ["Head and face", "Notice the contact and sensations around your scalp, forehead, eyes, and jaw. Warmth, tension, or little sensation are all things you can notice."],
      ["Shoulders and arms", "Bring attention to your shoulders, then each arm, hand, and fingertip. Notice where they meet clothing or a supporting surface."],
      ["Chest and back", "Notice the front and back of your torso. Let breathing happen naturally. There is no need to control it."],
      ["Belly and hips", "Move attention to your belly, waist, and hips. Notice their weight and where your body is supported."],
      ["Legs and feet", "Travel through your thighs, knees, lower legs, ankles, and feet. Take your time with each area."],
      ["The whole body", "Let attention include your whole body and the surface supporting it. Rest here for as long as you like."],
    ], "Look around the room. Move your fingers and toes, then return to your day at your own pace."),
  "progressive-muscle-relaxation": cards(
    "Sit or lie comfortably. For each area, use gentle tension for about five seconds, then release and rest for about ten. Keep breathing. Skip any area that hurts; noticing it without tensing is an option.",
    [
      ["Feet", "Gently curl your toes for about five seconds. Let go completely, then notice your feet at rest for about ten seconds."],
      ["Legs", "Gently tighten your thigh muscles for about five seconds. Release and let your legs rest for about ten seconds."],
      ["Hands", "Make loose fists and gently tighten for about five seconds. Open your hands and rest for about ten seconds."],
      ["Arms", "Bend your elbows and gently tense your upper arms for about five seconds. Release and let them be supported for about ten seconds."],
      ["Shoulders", "Lift your shoulders slightly toward your ears for about five seconds. Let them drop and rest for about ten seconds."],
      ["Rest", "Stop deliberately tensing. Notice the difference between effort and release. Stay with ordinary breathing for the remaining time if you like."],
    ], "Let all effort go. Move gently and take your time before standing."),
  "focused-attention": quiet(
    "Sit in a position you can maintain comfortably. Choose the feeling of breathing as your anchor, or the contact of your feet with the floor.",
    "Notice, then return", "Rest attention on your anchor. When a thought, sound, or feeling takes you away, notice that and return. Returning is the practice; you do not need an empty mind.",
    "Let your attention widen to the room before moving on.", "You notice you are planning dinner. Quietly recognize that, then return to the feeling of your feet on the floor."),
  "open-awareness": quiet(
    "Sit comfortably. Let sounds and sensations arrive without choosing one thing to concentrate on.",
    "Let experience come and go", "Notice what is present: a sound, a thought, a point of contact. You do not need to name everything or hold onto it. If you get caught in a thought, notice that and open your attention again.",
    "Notice where you are sitting and look around before continuing your day.", "A car passes, a thought appears, your sleeve brushes your wrist. Each can be noticed without following it."),
  "noting": quiet(
    "Sit comfortably. You will use a light, silent label when something draws your attention.",
    "One word, then let go", "When you notice an experience, give it a simple label such as thinking, hearing, or feeling. Then let attention rest again. There is no need to label every moment or analyze why it happened.",
    "Let the labels stop. Notice the room and return to what comes next.", "You realize you are rehearsing a conversation. Silently say ‘planning,’ then let your attention settle again."),
  "loving-kindness": cards(
    "Sit comfortably. Read each phrase, then give yourself time to repeat it silently. Warm feelings are welcome but not required; you can skip any stage.",
    [["Begin with yourself", "May I be at ease. May I be well. May I meet this day with kindness."],
      ["Someone dear", "Bring to mind someone you care about. May you be at ease. May you be well. May you meet this day with kindness."],
      ["Someone familiar", "If you like, include someone you know only a little. Offer the same wishes, without needing to feel a particular way."],
      ["Widen gently", "Extend the wishes as far as feels comfortable: may we be at ease, may we be well. Or stay with one person."],
      ["Rest", "Let the words become quiet. Notice what is here without judging the result."]],
    "Bring attention back to your surroundings. Nothing special needs to have happened."),
  "self-compassion-break": cards(
    "Pause wherever you are. Choose a difficulty you can acknowledge without needing to retell the whole story.",
    [["Acknowledge this moment", "Try: ‘This is difficult right now.’ Use words that sound like you."],
      ["Remember you are not alone", "Try: ‘Other people struggle too. I do not have to get everything right.’"],
      ["Offer kindness", "Try: ‘What would be a kind next step?’ Rest a hand somewhere comforting if you want, or simply let your hands rest."]],
    "Choose one small, kind action to carry into the next part of your day."),
  "mantra-repetition": quiet(
    "Choose a short word or phrase that matters to you. Keep it in mind; you do not need to enter or save it here.",
    "Return to your phrase", "Repeat your chosen phrase silently at a natural pace. It does not have to match your breath. When you notice your mind has wandered, begin the phrase again without criticism.",
    "Let the repetition soften and stop. Sit quietly for a moment before returning.", "A phrase might be ‘one thing at a time’ or a word such as ‘kindness.’ Choose your own."),
  "legs-up-the-wall": quiet(
    "Use a clear space beside a wall. Sit side-on with one hip near it. Lower your back as you bring your legs up the wall. Adjust until supported and comfortable. Start only once settled.",
    "Let yourself rest", "Let your arms and legs rest, and breathe naturally. No repeated movement or breathing pattern is needed. Come out if the position stops feeling comfortable.",
    "Bend your knees, roll onto one side, and pause before sitting up slowly."),
  "walking-meditation": quiet(
    "Choose a clear, familiar place to walk. Read this first, then put the phone away. Keep your eyes on your surroundings.",
    "Feel the steps", "Walk at an easy pace. Notice a foot lifting, moving forward, and meeting the ground. When attention wanders, return to the next step. Pause and turn with care when needed.",
    "Stop somewhere safe. Feel both feet on the ground before moving on."),
  "awe-walk": quiet(
    "Choose somewhere you feel comfortable walking. Read the invitation, then put the phone away; you do not need to check it during the walk.",
    "Look outward", "Notice something large, intricate, or unexpected: the sky, a tree, a building, or a small pattern. When something catches your attention, stop somewhere safe and give it a moment.",
    "Recall one thing you noticed. There is no need to photograph it or write it down."),
  "expressive-writing": quiet(
    "Get a notebook or open your own writing app somewhere private. Your writing is for you; this app does not collect it.",
    "What is weighing on you?", "Write about what is on your mind and how it feels. No editing or polished story is needed. If you get stuck, begin with ‘What I am finding hard to say is…’ You can stop whenever you want.",
    "Finish the sentence you are on, then close the page. You do not have to reread it.", "‘I keep thinking about that conversation. I felt left out, and I am not sure what I wanted to say.’"),
  "values-writing": cards(
    "Bring paper or your own writing app. Choose a value that matters to you, rather than one you think you should choose.",
    [["Choose one value", "Family, curiosity, honesty, craft, kindness, courage — or something else. Write the one that feels meaningful today."],
      ["Why does it matter?", "Write why this value matters to you personally. What does it make room for in your life?"],
      ["Find a real moment", "Describe a recent moment when you acted on it, however small. Stay with what happened rather than assessing your whole life."],
      ["Keep writing", "Add whatever else comes to mind. You can go back to an earlier prompt or stay here until you are ready to finish."]],
    "Read back if you want, then put the page aside.", "‘Curiosity matters to me because I like understanding people. Yesterday I asked a friend how their new job really felt.’"),
  "morning-pages": quiet(
    "Bring a notebook or your own writing app. This is a timed free-writing adaptation: you do not need to fill a particular number of pages.",
    "Start with whatever is here", "Write what is in your head, even if it seems ordinary. Keep going without editing. If you stall, write ‘I have nothing to say’ until something else comes.",
    "Stop when you are ready and close the page. Rereading is optional.", "‘I am tired. I need to buy groceries. I keep thinking about the thing I did not finish yesterday…’"),
  "worry-window": cards(
    "Bring paper or your own writing app. Use this as a bounded time to write worries down, rather than solve everything.",
    [["List what is worrying you", "Write each worry plainly. A short sentence for each is enough."],
      ["Find what is actionable", "For a worry you can act on, name one concrete next step. You do not need a complete solution."],
      ["Leave the rest on the page", "For a worry without an action right now, let writing it down be enough."],
      ["Close the window", "Choose when you will return to the list. If a worry returns before then, briefly note it and remind yourself of that time."]],
    "Put the list away and choose an ordinary activity to return to.", "‘I might miss the deadline’ → ‘Tomorrow morning, ask which part is needed first.’"),
  "guided-visualization": cards(
    "This version explores a calm scene. Choose a real or imagined place. Describing or thinking about it is enough; vivid mental pictures are not required.",
    [["Choose your scene", "Imagine a place you would like to spend a quiet moment. Decide where you are sitting or standing."],
      ["Notice the light", "What is nearby? Think about colors, shapes, or the space around you."],
      ["Add other details", "Imagine a sound, a comfortable temperature, or the texture of something nearby. Choose details that suit you."],
      ["Stay a moment", "Let the scene remain simple. Rest with one detail you like rather than trying to make the image perfect."]],
    "Let the scene fade and look around your actual surroundings. Keep one detail if you want."),
  "best-possible-self": cards(
    "Choose whether to imagine or write in your own notebook. Picture a plausible good future, not a perfect life.",
    [["Choose a horizon", "Pick a point in the future that you can imagine: perhaps a year from now."],
      ["An ordinary good day", "Things have gone reasonably well with your effort and support. What are you doing on an ordinary day?"],
      ["Make it concrete", "Who is around? What are you spending time on? What matters about those details? Write or imagine them."],
      ["One small step", "Name one manageable action that points toward something in that picture."]],
    "Return to today. The picture is a possibility to explore, not a standard to judge yourself against."),
  "safe-place-imagery": cards(
    "Choose a real or imagined place that feels comfortable to you. Keep your eyes open if you prefer. If the imagery is unwelcome, stop and notice the room instead.",
    [["Choose a place", "Where might you feel at ease for a moment? It can be ordinary and need not look like anyone else's idea of calm."],
      ["Look around in your mind", "Think about light, color, and what is nearby. A description is enough if you do not see pictures."],
      ["Add comfortable details", "Choose a sound, temperature, or texture you would welcome. Leave out any detail that does not fit."],
      ["Give it a name", "If you like, give this place a word you can remember. Stay for a moment with the detail that feels easiest."]],
    "Notice your actual surroundings and the surface supporting you. Return in your own time."),
  "mountain-imagery": cards(
    "Sit comfortably. This is a metaphor to explore; you can think in words if you do not picture images.",
    [["Picture a mountain", "Imagine its broad base, slopes, and summit. Notice the sense of weight and support."],
      ["Find your own support", "Notice where your body meets the chair or floor. Let your posture be comfortable rather than rigid."],
      ["Weather passes", "Imagine sun, cloud, or rain moving across the mountain. The weather changes while the ground remains."],
      ["Let experience pass", "For a moment, treat thoughts and moods like passing weather. You do not need to push them away."]],
    "Let the image go. Notice the room and move when you are ready."),
  "gratitude-journaling": cards(
    "Bring a notebook or your own writing app. Small ordinary moments count; you do not have to make a hard day sound good.",
    [["Recall one moment", "What is one thing you appreciated today? It might be a warm drink, help from someone, or a moment of quiet."],
      ["Why did it matter?", "Write what that moment meant to you. Give it a little detail."],
      ["Find another, if you like", "Repeat with up to two more moments. Stay with one if that is enough."],
      ["Let it register", "Read back a line and pause with it. You do not need to manufacture a feeling."]],
    "Close the notebook when you are ready.", "‘My friend checked in. It mattered because I felt remembered.’"),
  "three-good-things": cards(
    "Think or write in your own notebook. Look for three things that went well, however small, and consider what helped them happen.",
    [["The first thing", "Name something that went well. What helped it happen — your action, someone else's help, or circumstance?"],
      ["The second thing", "Find another moment. What made that one possible? Small and ordinary is enough."],
      ["The third thing", "Name one more if you can. If nothing else comes, you can finish with what you have."],
      ["Look back", "Notice the people, actions, or circumstances that supported these moments."]],
    "Let the exercise end without needing the whole day to have been good.", "‘Lunch was pleasant because I stepped away from my desk and sat outside.’"),
  "gratitude-letter": cards(
    "Choose someone you would like to thank, and bring a notebook or your own writing app. Writing the letter is a complete practice; sending it is optional.",
    [["Speak to one person", "Begin with their name. Write to them using ‘you.’"],
      ["Name what they did", "Describe one specific thing they did, rather than only saying they are a good person."],
      ["Say what it meant", "Explain how it affected you then, or what you still remember about it."],
      ["Finish in your own words", "Add anything else you want them to know. There is no required length."]],
    "Set the letter aside. You can decide another time whether to share it.", "‘I still remember when you stayed to help me finish. It made a difficult day feel less lonely.’"),
  "centering-prayer": quiet(
    "Choose a sacred word that expresses your intention to be present to God. Sit comfortably and let the word be simple.",
    "Return gently", "Introduce your sacred word silently. When you notice yourself engaged with thoughts, gently return to it. Let the word be a reminder of your intention rather than something to force or count.",
    "Let the word rest and remain in silence for a moment before returning."),
  "examen": cards(
    "Settle for a prayerful review of your day in the Ignatian tradition. Give each stage the time you need.",
    [["Become still", "Ask for light to see the day with honesty and kindness."],
      ["Give thanks", "Recall something you are grateful for today. Spend a moment with it."],
      ["Review the day", "Move through the day in your mind. Notice people, events, and your responses without turning it into a scorecard."],
      ["Notice what moved you", "Where did you feel alive or connected? Where did you feel distant? Bring one moment into prayer."],
      ["Look toward tomorrow", "Ask for what you need for the day ahead. Choose one intention if it helps."]],
    "Close in your own words, then return to the evening."),
  "lectio-divina": cards(
    "Bring a short sacred passage that is meaningful to you, from your own book or reading app. Keep it available for the first stages.",
    [["Read", "Read the passage slowly. There is no need to cover more than a few lines."],
      ["Reflect", "Read it again. Notice a word or phrase that stays with you, and give it time."],
      ["Respond", "Read once more if you like, then respond inwardly in your own words or prayer."],
      ["Rest", "Set the passage aside and rest quietly. Nothing further needs to be worked out."]],
    "Close the practice in your own time. Carry a word or phrase with you if you want."),
}

/** Time is measured in active seconds, so paused sessions keep their phase. */
export function breathCue(phases: BreathPhase[], elapsed: number) {
  const cycle = phases.reduce((sum, phase) => sum + phase.seconds, 0)
  let offset = Math.max(0, elapsed) % cycle
  for (const [index, phase] of phases.entries()) {
    if (offset < phase.seconds) return { phase, index, remaining: Math.ceil(phase.seconds - offset), progress: offset / phase.seconds }
    offset -= phase.seconds
  }
  throw new Error("A breath guide requires positive phase durations")
}

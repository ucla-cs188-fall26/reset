import type { PracticeGuidance } from "./practice-guidance"

const closing = "Let the technique go. Rest with ordinary breathing."
export const BREATHING_GUIDANCE: Record<string, PracticeGuidance> = {
  "4-7-8-breathing": {
    mode: "paced", maxCycles: 4,
    preparation: "Rest your tongue just behind your upper front teeth. Exhale through your mouth before Begin. Follow four counts in, seven held, eight out, only without strain. After four rounds, rest. Use your own counting pace if this feels too slow.",
    steps: [{ title: "Four rounds, then rest", detail: "Inhale through your nose for four counts, hold for seven, then exhale gently through your mouth for eight. Keep your tongue behind your upper front teeth. Stop the pattern if you feel air hunger or discomfort." }],
    phases: [
      { title: "Inhale", seconds: 4, detail: "Gently through your nose." },
      { title: "Hold", seconds: 7, detail: "Only while comfortable. Breathe whenever you need to." },
      { title: "Exhale", seconds: 8, detail: "Gently through your mouth, tongue behind your upper front teeth." },
    ], closing,
  },
  kapalabhati: {
    mode: "cards",
    preparation: "Sit upright. This is an activating breath, not a calming one. Read the cautions before starting. The demonstration slows the action so you can see it; it is not a pace to chase.",
    steps: [
      { title: "Feel the belly move", detail: "Rest a hand on your belly. A short inward pull sends air out through your nose. Release the belly and allow the inhale to happen on its own." },
      { title: "A short round", detail: "Try up to 20 short exhales at a comfortable pace. Each inhale is passive. Stop sooner if uncomfortable; do not keep going to fill the timer." },
      { title: "Rest with ordinary breaths", detail: "Release all effort. Stay with normal breathing for the remaining time. Stop if you feel dizzy, tingly, or lightheaded." },
    ], closing,
  },
  bhastrika: {
    mode: "cards",
    preparation: "Sit upright with relaxed shoulders. Both directions are active, unlike Kapalabhati. This short introductory round has no breath holds. Read the cautions before starting.",
    steps: [
      { title: "Active in, active out", detail: "Through the nose, deliberately expand your chest on the inhale and let it contract on the exhale. Both directions have effort; keep your shoulders relaxed." },
      { title: "One short round", detail: "Take up to 10 active in-and-out breaths, without straining. Stop sooner if uncomfortable. The slowed example shows the movement, not a required speed." },
      { title: "Let the effort stop", detail: "Return to ordinary breathing without holding your breath. Rest for the remaining time. Stop if dizzy, tingly, or lightheaded." },
    ], closing,
  },
  "alternate-nostril-breathing": {
    mode: "quiet",
    preparation: "Use your right hand. Fold the index and middle fingers toward your palm. Your thumb closes your right nostril; your ring finger closes your left. The drawing faces you, so your right appears on the left of the screen.",
    steps: [{ title: "In left. Out right. Reverse.", detail: "Close your right nostril with your right thumb and inhale left. Switch: close your left with your ring finger, release the thumb, and exhale right. Inhale right, switch, and exhale left. The guide starts at four seconds in and eight out, with no holds. Adjust the pace and follow only while comfortable." }], closing,
  },
  sheetali: {
    mode: "quiet",
    preparation: "Curl the sides of your tongue into a loose tube and let it extend a little beyond your lips. If it does not curl comfortably, choose ordinary nasal breathing rather than forcing it.",
    steps: [{ title: "A cool inhale. A soft exhale.", detail: "Inhale gently across your curled tongue. Draw your tongue in, close your lips, and exhale through your nose. Repeat at your own comfortable pace, without holds. Skip if you are chilled or mouth breathing irritates your airways." }], closing,
  },
  ujjayi: {
    mode: "cards",
    preparation: "Keep your throat comfortable. First learn the soft fogging sensation, then keep it as your lips close. There is no sound recording in this guide yet.",
    steps: [
      { title: "As if fogging a mirror", detail: "With your mouth open, let out a soft, unvoiced ‘haa’. Notice the slight narrowing at the back of your throat. Avoid squeezing." },
      { title: "Close your lips", detail: "Keep that light sensation while breathing through your nose in both directions. Listen for your own faint, even sound. No need to make it loud or match the example’s speed." },
      { title: "Keep it easy", detail: "Continue at your own pace. If your throat feels scratchy or effortful, release the narrowing and breathe normally." },
    ], closing,
  },
}

/** Short foreground copy. Longer explanations remain available on demand. */
export const QUICK_SETUP: Record<string, string> = {
  "yoga-nidra": "Lie back and listen. A quiet body scan with long pauses, and permission to drift into sleep.",
  "4-7-8-breathing": "Tongue behind your upper front teeth. Exhale before Begin. Four comfortable rounds, then rest.",
  "kapalabhati": "Sit tall. The belly pulls in to exhale; the inhale happens by itself.",
  "bhastrika": "Sit tall. Both inhale and exhale are active. One short round, then rest.",
  "alternate-nostril-breathing": "Right hand: thumb on your right nostril, ring finger on your left. Fold your index and middle fingers toward your palm.",
  "sheetali": "Curl your tongue into a loose tube. Inhale across it; close your lips to exhale through your nose. Never force the curl.",
  "ujjayi": "Start with a soft ‘haa’, as if fogging a mirror. Then close your lips and breathe through your nose.",
  "cyclic-sighing": "Get comfortable. Two inhales, then one long, easy exhale.",
  "resonance-breathing": "Get comfortable. Follow the count only while it feels easy.",
  "box-breathing": "Four gentle phases. Stop the pattern if holding feels uncomfortable.",
  "bhramari": "Breathe in normally. Hum softly as you breathe out.",
  "body-scan": "Get comfortable. Notice one area at a time, without changing it.",
  "progressive-muscle-relaxation": "Gently tense, then release. Skip any area that hurts.",
  "focused-attention": "Feel your feet on the floor. When you drift, return.",
  "open-awareness": "Sit comfortably. Let sounds, thoughts, and sensations come and go.",
  "noting": "Notice a distraction, name it lightly, then let it pass.",
  "loving-kindness": "Offer one kind phrase at a time. No particular feeling required.",
  "self-compassion-break": "Acknowledge the hard moment. Offer yourself a little kindness.",
  "mantra-repetition": "Choose a word or phrase you want to return to.",
  "legs-up-the-wall": "Settle beside a wall. Take your time getting comfortable.",
  "walking-meditation": "Read this, then put your phone away. Feel each easy step.",
  "awe-walk": "Head somewhere comfortable to walk. Notice something unexpected.",
  "expressive-writing": "Grab a notebook. Write freely about what is weighing on you.",
  "values-writing": "Grab a notebook. Start with one thing that matters to you.",
  "morning-pages": "Grab a notebook. Write whatever is in your head, unedited.",
  "worry-window": "Grab a notebook. Give your worries a little space and a boundary.",
  "guided-visualization": "Imagine a calm place. Thinking in words works too.",
  "best-possible-self": "Imagine or write about a plausible good future.",
  "safe-place-imagery": "Choose a place that feels comfortable to you, real or imagined.",
  "mountain-imagery": "Picture a mountain. Let thoughts be the weather passing over it.",
  "gratitude-journaling": "Grab a notebook. Recall something small you appreciated.",
  "three-good-things": "Think or write about three things that went well.",
  "gratitude-letter": "Write to someone you appreciate. Sending it is optional.",
  "centering-prayer": "Choose a sacred word. Let it gently bring you back.",
  "examen": "Take a quiet, prayerful look back over your day.",
  "lectio-divina": "Bring a short sacred passage that matters to you.",
}

export const COMICS = {
  "legs-up-the-wall": {
    src: "/guides/legs-up-wall-comic-v2.png",
    panels: [
      { title: "Sit beside the wall", detail: "One hip near the wall, knees bent." },
      { title: "Lie back, legs up", detail: "Lower your back as you bring your legs up. Adjust until comfortable." },
      { title: "Roll onto your side", detail: "To finish, lower your knees, roll to one side, then sit up slowly." },
    ],
  },
  "focused-attention": {
    src: "/guides/attention-comic.png",
    panels: [
      { title: "Find your anchor", detail: "Feel your feet touching the floor." },
      { title: "Notice you drifted", detail: "A thought carried you away. That is normal." },
      { title: "Gently return", detail: "Feel your feet again. Repeat whenever you notice." },
    ],
  },
} as const

export function comicFor(id: string) {
  return COMICS[id as keyof typeof COMICS]
}

export const QUIET_CUES: Record<string, string> = {
  "alternate-nostril-breathing": "In left, out right. In right, out left. Switch gently, without holding your breath.",
  "sheetali": "In across the curled tongue. Tongue in, lips closed, out through the nose. Keep it comfortable.",
  "cyclic-sighing": "Inhale through your nose, add a small sip, then let out a long, easy exhale.",
  "bhramari": "Inhale naturally. With lips closed, hum softly on the exhale. Rest between rounds whenever you like.",
  "focused-attention": "Feel your feet on the floor. When you notice a thought has carried you away, gently return.",
  "open-awareness": "Let sounds, thoughts, and sensations arrive and pass. Nothing to chase or hold onto.",
  "noting": "Notice what caught your attention. Silently name it: thinking, hearing, feeling. Then let it go.",
  "mantra-repetition": "Repeat your phrase silently at your own pace. When you drift, begin again gently.",
  "legs-up-the-wall": "Let your body be supported. Breathe naturally. No pattern to follow.",
  "walking-meditation": "Put your phone away. Feel each foot lift, move, and meet the ground.",
  "awe-walk": "Put your phone away. Look for something vast, intricate, or unexpected. Pause somewhere safe to notice it.",
  "expressive-writing": "What is weighing on you, and how does it feel? Write freely. No editing needed.",
  "morning-pages": "Write whatever is in your head. If you stall, write ‘I have nothing to say’ until something comes.",
  "centering-prayer": "Let your sacred word rest silently in awareness. Return to it gently when thoughts carry you away.",
}

export const VISUAL_STEP_CUES: Record<string, string[]> = {
  "kapalabhati": [
    "A short belly pull sends air out. Release and let the inhale happen by itself.",
    "Up to 20 short exhales, then rest. Stop sooner if uncomfortable.",
    "Let all effort go. Stay with ordinary breathing.",
  ],
  "bhastrika": [
    "Expand on the inhale, contract on the exhale. Both directions are active.",
    "Up to 10 active breaths, then rest. No holds or straining.",
    "Return to ordinary breathing. Let the effort stop.",
  ],
  "ujjayi": [
    "A soft, unvoiced ‘haa’. Feel a little narrowing at the back of your throat.",
    "Lips closed. Keep a faint, even sound as you breathe through your nose.",
    "Let your own breath set the pace. Release the narrowing if it feels scratchy or effortful.",
  ],
  "body-scan": [
    "Notice your scalp, forehead, eyes, and jaw. Nothing to change.",
    "Notice your shoulders, arms, hands, and fingertips. Feel where they are supported.",
    "Notice your chest and back. Let breathing happen naturally.",
    "Notice your belly and hips, and their weight against the surface below.",
    "Move through your legs to your feet. Take your time.",
    "Notice your whole body being supported. Rest here as long as you like.",
  ],
  "progressive-muscle-relaxation": [
    "Gently curl your toes for five seconds. Release and rest for ten.",
    "Gently tighten your thighs for five seconds. Release and rest for ten.",
    "Make gentle fists for five seconds. Open your hands and rest for ten.",
    "Bend your elbows; gently tense your arms for five seconds. Release for ten.",
    "Lift your shoulders gently for five seconds. Drop them and rest for ten.",
    "Let all effort go. Notice how resting feels.",
  ],
}

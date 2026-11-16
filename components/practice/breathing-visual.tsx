"use client"

import { useReducedMotion } from "motion/react"
import { nostrilCue } from "@/lib/visual-breath-timing"

const ink = "#3b493d"
const sage = "#718772"
const skin = "#ddc3a8"

/** Slowed instructional examples, driven by the same paused clock as the session. */
export function BreathingVisual({ id, step, seconds, inhale: inhaleSeconds = 4, exhale: exhaleSeconds = 8 }: { id: string; step: number; seconds: number; inhale?: number; exhale?: number }) {
  const reduce = useReducedMotion()
  const motion = (value: number) => reduce ? 0 : value
  if (id === "kapalabhati" || id === "bhastrika") {
    const kapal = id === "kapalabhati"
    const resting = step === 2 || (step === 1 && seconds >= 40)
    const t = seconds % (kapal ? 2 : 4)
    const out = kapal ? t < .5 : t >= 2
    const amount = resting ? 0 : kapal ? (t < .5 ? Math.sin(t / .5 * Math.PI) : 0) : (1 - Math.cos(t / 4 * 2 * Math.PI)) / 2
    const label = resting ? "Ordinary breathing" : out ? kapal ? "Belly in · active exhale" : "Active exhale" : kapal ? "Release · passive inhale" : "Active inhale"
    return <figure className="my-5 rounded-3xl bg-secondary p-4" aria-label={`${kapal ? "Kapalabhati" : "Bhastrika"} movement example`}>
      <svg viewBox="0 0 320 240" className="w-full" role="img" aria-label={label}>
        <circle cx="150" cy="36" r="22" fill={skin} />
        <path d="M168 31 l14 8 -14 4" fill={skin} />
        <path d={`M133 63 Q104 100 113 167 L185 167 Q${kapal ? 193 - motion(amount * 27) : 180 + motion(amount * 15)} 115 167 63Z`} fill={sage} />
        <path d="M126 78 Q109 115 135 133 L169 133" fill="none" stroke={skin} strokeWidth="12" strokeLinecap="round" />
        <path d="M113 174 Q77 182 75 200 H221 Q211 181 185 174" fill="#a6b29d" />
        {!resting && <g stroke={ink} fill="none" strokeWidth="3" strokeLinecap="round">
          <path d={out ? "M192 40 H240 m-8 -6 8 6 -8 6" : "M240 40 H192 m8 -6 -8 6 8 6"} />
          {kapal && out && <path d="M241 132 H202 m8 -6 -8 6 8 6" />}
        </g>}
        <text x="160" y="229" textAnchor="middle" fill={ink} fontSize="14">{label}</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">{resting ? "Let the effort stop. Rest at your own pace." : "Slowed example. Stop sooner whenever you need to."}</figcaption>
    </figure>
  }
  if (id === "alternate-nostril-breathing") {
    const cue = nostrilCue(seconds, inhaleSeconds, exhaleSeconds)
    const phase = cue.index
    const leftOpen = phase === 0 || phase === 3
    const inhale = phase === 0 || phase === 2
    const openX = leftOpen ? 181 : 139
    const closedX = leftOpen ? 139 : 181
    const label = ["Inhale left", "Exhale right", "Inhale right", "Exhale left"][phase]
    return <figure className="my-5 rounded-3xl bg-secondary p-4" aria-label="Alternate nostril hand placement">
      <svg viewBox="0 0 320 270" className="w-full" role="img" aria-label={`${label}. Close your ${leftOpen ? "right nostril with your thumb" : "left nostril with your ring finger"}.`}>
        <rect x="102" y="16" width="116" height="156" rx="56" fill={skin} />
        <path d="M120 68 h19 M181 68 h19 M159 80 l-7 33 h16 M142 145 q18 8 36 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="139" cy="116" rx="8" ry="5" fill={ink} /><ellipse cx="181" cy="116" rx="8" ry="5" fill={ink} />
        <path d={`M${leftOpen ? 85 : 234} 189 Q${leftOpen ? 104 : 213} 134 ${closedX} 116`} fill="none" stroke="#b68b6e" strokeWidth="16" strokeLinecap="round" />
        <circle cx={closedX} cy="116" r="9" fill="#b68b6e" stroke={ink} strokeWidth="2" />
        <g transform={`translate(0 ${motion(Math.sin(seconds * 2) * 3)})`} stroke={sage} strokeWidth="4" fill="none">
          <path d={inhale ? `M${openX} 210 V143 m-6 8 6 -8 6 8` : `M${openX} 143 V210 m-6 -8 6 8 6 -8`} />
        </g>
        <text x="62" y="92" textAnchor="middle" fill={ink} fontSize="12">Your right</text>
        <text x="261" y="92" textAnchor="middle" fill={ink} fontSize="12">Your left</text>
        <text x="160" y="250" textAnchor="middle" fill={ink} fontSize="16">{label}</text>
      </svg>
      <figcaption className="text-center text-sm"><span className="mb-2 block text-2xl font-medium tabular-nums">{cue.remaining}<span className="text-sm"> sec</span></span>{leftOpen ? "Right thumb closes your right nostril." : "Right ring finger closes your left nostril."}<span className="mt-2 block text-xs text-muted-foreground">Facing you. Switch gently, without holds. Follow only while comfortable.</span></figcaption>
    </figure>
  }
  if (id === "sheetali") {
    const inhale = seconds % 8 < 4
    return <figure className="my-5 rounded-3xl bg-secondary p-4" aria-label="Sheetali mouth positioning">
      <svg viewBox="0 0 320 210" className="w-full" role="img" aria-label={inhale ? "Inhale across a loosely curled tongue" : "Tongue in, lips closed; exhale through your nose"}>
        <path d="M146 25 l-9 42 q23 12 46 0 l-9 -42" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <path d={inhale ? "M105 110 Q160 76 215 110 Q160 152 105 110Z" : "M105 110 Q160 125 215 110"} fill={inhale ? "#604942" : "none"} stroke="#a66d62" strokeWidth="5" />
        {inhale && <><path d="M140 115 Q133 166 160 169 Q187 166 180 115" fill="#d89689" stroke="#a66d62" strokeWidth="3" /><ellipse cx="160" cy="121" rx="17" ry="9" fill="#80564e" /><path d="M160 188 V137 m-6 8 6 -8 6 8" stroke={sage} strokeWidth="4" fill="none" /></>}
        {!inhale && <path d="M190 72 Q240 80 250 134 m-8 -7 8 7 3 -11" stroke={sage} strokeWidth="4" fill="none" />}
      </svg>
      <figcaption className="text-center text-sm">{inhale ? "Loose tongue curl · inhale gently" : "Tongue in, lips closed · exhale through nose"}<span className="mt-2 block text-xs text-muted-foreground">Illustrated example. Let your own breath set the pace.</span></figcaption>
    </figure>
  }
  if (id === "ujjayi") {
    const open = step === 0
    const phase = seconds % 8
    const breathingOut = phase >= 3
    const fog = reduce ? .6 : breathingOut ? Math.sin((phase - 3) / 5 * Math.PI) : 0
    return <figure className="my-5 rounded-3xl bg-secondary p-4" aria-label="Ujjayi mouth and throat cue">
      <svg viewBox="0 0 320 215" className="w-full" role="img" aria-label={open ? "Mouth open, softly fog an imaginary mirror" : "Lips closed, breathe through the nose with a soft throat sound"}>
        <path d="M94 160 V127 Q65 111 72 67 Q78 17 126 26 Q155 29 160 70 L180 85 L162 92 V114 Q158 137 133 132 V163" fill={skin} />
        <path d={open ? "M161 102 q-13 7 0 13" : "M150 108 h14"} fill="none" stroke={ink} strokeWidth="3" />
        <circle cx="111" cy="146" r="12" fill={sage} opacity=".6" />
        {open ? <>
          <rect x="237" y="39" width="34" height="120" rx="10" fill="#b8cbd0" stroke="#8da8b0" strokeWidth="2" />
          <g opacity={fog} data-testid="ujjayi-fog">
            {[0, 1, 2, 3].map(i => <ellipse key={i} cx={195 + i * 16 + motion(fog * 8)} cy={109 + Math.sin(i * 2) * 8} rx={8 + i * 3} ry={5 + i * 4} fill="#edf4f2" opacity={.4 + i * .15} />)}
            <ellipse cx="251" cy="106" rx={11 + motion(fog * 3)} ry={22 + motion(fog * 13)} fill="#f6faf8" />
          </g>
        </> : <g transform={`translate(${motion((phase / 8) * 16)} 0)`}><path d={breathingOut ? "M185 82 h49 m-6 -5 6 5 -6 5" : "M234 82 h-49 m6 -5 -6 5 6 5"} stroke={sage} strokeWidth="3" fill="none" /></g>}
        <text x="160" y="198" textAnchor="middle" fill={ink} fontSize="14">{open ? breathingOut ? "Exhale softly · fog the mirror" : "An easy breath in" : breathingOut ? "Exhale through the nose" : "Inhale through the nose"}</text>
      </svg>
      <figcaption className="text-center text-xs text-muted-foreground">Listen to your own breath. Keep the throat comfortable.</figcaption>
    </figure>
  }
  return null
}

"use client"

import { useId } from "react"
import { useReducedMotion } from "@/lib/use-reduced-motion"

const AREAS = ["Head and face", "Shoulders and arms", "Chest and back", "Belly and hips", "Legs and feet", "The whole body"]
const BANDS = [[30, 76], [84, 187], [106, 153], [158, 204], [210, 331], [30, 331]]

/** The light follows active session time; pausing freezes the entire drawing. */
export function BodyScanVisual({ step, progress, seconds }: { step: number; progress: number; seconds: number }) {
  const id = useId().replace(/:/g, "")
  const reduce = useReducedMotion()
  const [from, to] = BANDS[step] ?? BANDS[5]
  const whole = step >= 5
  const sweep = from + (to - from) * (reduce ? .5 : Math.min(1, Math.max(0, progress)))
  const softness = reduce ? .75 : .65 + .15 * Math.sin(seconds * Math.PI / 4)
  const body = "M145 77 Q121 80 115 99 L94 175 Q91 186 99 190 Q109 194 113 182 L134 122 L132 197 L130 293 L127 323 Q125 333 136 334 L145 332 Q151 330 151 320 L157 224 L163 224 L169 320 Q169 330 175 332 L184 334 Q195 333 193 323 L190 293 L188 197 L186 122 L207 182 Q211 194 221 190 Q229 186 226 175 L205 99 Q199 80 175 77Z"
  return <figure className="my-5 overflow-hidden rounded-[2rem] bg-secondary p-4" aria-label={`Animated body scan: ${AREAS[step]}`}>
    <svg viewBox="0 0 320 370" className="mx-auto h-80 w-full" role="img" aria-label={`A soft light moves through ${AREAS[step].toLowerCase()}`}>
      <defs>
        <clipPath id={`${id}-body`}><circle cx="160" cy="49" r="26" /><path d={body} /></clipPath>
        <linearGradient id={`${id}-light`} x1="0" x2="0" y1={sweep - 45} y2={sweep + 45} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#91ab93" stopOpacity="0" />
          <stop offset=".5" stopColor="#45694f" stopOpacity=".95" />
          <stop offset="1" stopColor="#91ab93" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="#b9c9b0" stopOpacity=".45" /><stop offset="1" stopColor="#b9c9b0" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="160" cy="182" rx="130" ry="174" fill={`url(#${id}-halo)`} opacity={softness} />
      <circle cx="160" cy="49" r="26" fill="#d1d9cd" />
      <path d={body} fill="#d1d9cd" />
      <g clipPath={`url(#${id}-body)`}>
        <rect x="85" y="20" width="150" height="325" fill={whole ? "#68866b" : `url(#${id}-light)`} opacity={whole ? softness : 1} />
        {!whole && <ellipse data-testid="body-scan-light" cx="160" cy={sweep} rx="100" ry={reduce ? 9 : 9 + softness * 4} fill="#e4edda" opacity=".5" />}
      </g>
      <path d="M148 52 Q152 55 156 52 M164 52 Q168 55 172 52" stroke="#718772" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="160" cy="348" rx="65" ry="6" fill="#d8ddcf" opacity=".5" />
    </svg>
    <figcaption className="text-center text-sm text-muted-foreground">{whole ? "Let your whole body rest here." : "Follow the light. Nothing to tense or change."}</figcaption>
  </figure>
}

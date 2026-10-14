"use client"

import Image from "next/image"
import { useReducedMotion } from "motion/react"
import { comicFor } from "@/lib/guidance-presentation"
import { BreathingVisual } from "./breathing-visual"
import { sighExpansion } from "@/lib/visual-breath-timing"
import { BodyScanVisual } from "./body-scan-visual"

export function Comic({ id, panel }: { id: string; panel?: number }) {
  const comic = comicFor(id)
  if (!comic) return null
  return <figure className="my-5" aria-label={`${id === "legs-up-the-wall" ? "Legs up the wall" : "Returning attention"} illustrated guide`}>
    {panel === undefined ? <>
      <Image src={comic.src} alt={comic.panels.map(p => `${p.title}: ${p.detail}`).join(" ")} width={2048} height={683} className="w-full rounded-2xl" />
      <figcaption className="mt-3 grid grid-cols-3 gap-3">{comic.panels.map((p, i) => <div key={p.title}><span className="text-xs font-medium text-primary">0{i + 1}</span><p className="mt-1 text-xs font-medium leading-snug">{p.title}</p></div>)}</figcaption>
    </> : <>
      <div className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-3xl" role="img" aria-label={comic.panels[panel].detail}>
        <Image src={comic.src} alt="" width={2048} height={683} className="absolute h-full w-auto max-w-none" style={{ width: "300%", left: `${-panel * 100}%` }} />
      </div>
    </>}
  </figure>
}

/** Instructional SVGs use active session time, never an independent animation loop. */
export function GuidanceVisual({ id, step = 0, seconds = 0, inhale = 4, exhale = 8, stepProgress = 0 }: { id: string; step?: number; seconds?: number; inhale?: number; exhale?: number; stepProgress?: number }) {
  const reduce = useReducedMotion()
  if (id === "body-scan") return <BodyScanVisual step={step} progress={stepProgress} seconds={seconds} />
  if (["kapalabhati", "bhastrika", "alternate-nostril-breathing", "sheetali", "ujjayi"].includes(id)) return <BreathingVisual id={id} step={step} seconds={seconds} inhale={inhale} exhale={exhale} />
  if (id === "legs-up-the-wall") return <Comic id={id} panel={1} />
  if (id === "focused-attention") return <Comic id={id} panel={2} />
  if (id === "progressive-muscle-relaxation") {
    const areas = ["feet", "legs", "hands", "arms", "shoulders", "all"]
    const area = areas[step] ?? "all"
    const fill = (part: string) => area === part || area === "all" ? "#68826c" : "#dedfd5"
    return <figure className="my-5 rounded-3xl bg-secondary p-3" aria-label={`Body guide: ${area === "all" ? "whole body" : area} highlighted`}>
      <svg viewBox="0 0 320 220" className="mx-auto h-48 w-full" role="img" aria-label={`Bring attention to ${area === "all" ? "your whole body" : `your ${area}`}`}>
        <ellipse cx="160" cy="205" rx="65" ry="7" fill="#e7e3d6" />
        <circle cx="160" cy="33" r="20" fill={fill("head")} />
        <path d="M139 58 Q160 48 181 58 L190 77 L130 77Z" fill={fill("shoulders")} />
        <rect x="137" y="69" width="46" height="49" rx="13" fill={fill("chest")} />
        <rect x="137" y="116" width="46" height="24" rx="8" fill={fill("hips")} />
        <path d="M135 65 L120 113 M185 65 L200 113" stroke={fill("arms")} strokeWidth="15" strokeLinecap="round" />
        <circle cx="117" cy="128" r="9" fill={fill("hands")} /><circle cx="203" cy="128" r="9" fill={fill("hands")} />
        <path d="M147 144 L145 187 M173 144 L175 187" stroke={fill("legs")} strokeWidth="18" strokeLinecap="round" />
        <path d="M145 194 L133 198 M175 194 L187 198" stroke={fill("feet")} strokeWidth="12" strokeLinecap="round" />
      </svg>
    </figure>
  }
  if (id === "cyclic-sighing") {
    const t = seconds % 8
    const stage = t < 2 ? 0 : t < 3 ? 1 : 2
    const expansion = sighExpansion(seconds)
    return <figure className="my-5 rounded-3xl bg-secondary p-5" aria-label="Animated example of two inhales followed by a longer exhale">
      <svg viewBox="0 0 320 170" className="h-44 w-full" role="img" aria-label={["Inhale", "Small top-up", "Long exhale"][stage]}>
        <circle cx="160" cy="78" r="60" fill="#e1e6dc" />
        <g style={{ transformOrigin: "160px 78px", transform: `scale(${reduce ? 1 : 1 + expansion})` }}>
          <path d="M157 49 C145 31 122 46 121 72 C119 95 139 109 154 93 L154 60Z M163 49 C175 31 198 46 199 72 C201 95 181 109 166 93 L166 60Z" fill="#718772" />
          <path d="M160 31 V60" stroke="#4f6754" strokeWidth="6" strokeLinecap="round" />
        </g>
        <text x="160" y="159" textAnchor="middle" fill="#3b493d" fontSize="16">{["Inhale", "Small top-up", "Long exhale"][stage]}</text>
      </svg>
      <figcaption className="text-center text-xs text-muted-foreground">An example rhythm. Follow your own comfortable pace.</figcaption>
    </figure>
  }
  if (id === "walking-meditation") {
    const stage = Math.floor(seconds % 6 / 2)
    const lift = reduce ? 0 : Math.sin((seconds % 6) / 6 * Math.PI) * 28
    return <figure className="my-5 rounded-3xl bg-secondary p-4" aria-label="Walking demonstration: lift, move, place">
      <svg viewBox="0 0 320 180" className="h-44 w-full" role="img" aria-label={["Lift your foot", "Move it forward", "Place it gently"][stage]}>
        <path d="M30 137 H290" stroke="#cbcbbd" strokeWidth="3" />
        <path d="M110 25 V115 L138 128 Q145 139 132 139 H96 Q89 137 92 126 L94 25" fill="#a6b29d" />
        <g style={{ transform: `translate(${reduce ? 0 : seconds % 6 / 6 * 55 - 20}px, ${-lift}px)` }}>
          <path d="M170 25 V113 L202 126 Q210 138 195 138 H157 Q150 136 153 123 L154 25" fill="#526f5a" />
        </g>
        <text x="160" y="169" textAnchor="middle" fill="#3b493d" fontSize="16">{["Lift", "Move", "Place"][stage]}</text>
      </svg>
      <figcaption className="text-center text-xs text-muted-foreground">Then put your phone away and walk at your pace.</figcaption>
    </figure>
  }
  if (id === "loving-kindness") {
    const radius = [25, 42, 58, 76, 76][step] ?? 25
    return <figure className="my-5 rounded-3xl bg-secondary p-3" aria-label="Kindness extending from yourself toward others">
      <svg viewBox="0 0 320 200" className="h-44 w-full" role="img" aria-label="A circle widens as you include others">
        {[25, 42, 58, 76].map(r => <circle key={r} cx="160" cy="100" r={r} fill="none" stroke={r <= radius ? "#718772" : "#d5d8ce"} strokeWidth={r === radius ? 4 : 1.5} />)}
        <path d="M160 108 C130 90 148 76 160 88 C172 76 190 90 160 108Z" fill="#a8614f" />
      </svg>
    </figure>
  }
  return null
}

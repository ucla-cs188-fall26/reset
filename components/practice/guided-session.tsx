"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Pause, Play } from "lucide-react"
import { motion } from "motion/react"
import type { Practice } from "@/lib/practice-data"
import { breathCue, type PracticeGuidance } from "@/lib/practice-guidance"
import { QUIET_CUES, VISUAL_STEP_CUES } from "@/lib/guidance-presentation"
import { motionTokens } from "@/lib/motion-tokens"
import { createSessionClock, elapsedSeconds, pauseSessionClock, remainingSeconds, resumeSessionClock } from "@/lib/session-clock"
import { GhostButton, PrimaryButton } from "./ui-kit"
import { GuidanceVisual } from "./guidance-visual"
import { BreathingPacer } from "./breathing-pacer"
import { useBreathHaptics } from "@/lib/use-breath-haptics"

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

/** Preparation lives on the detail page; Begin now starts the practice directly. */
export function GuidedSession({ practice, guide, minutes, onEnd, onCancel }: {
  practice: Practice; guide: PracticeGuidance; minutes: number
  onEnd: (elapsed: number) => void; onCancel: () => void
}) {
  const [clock, setClock] = useState(() => createSessionClock(minutes * 60, Date.now()))
  const [now, setNow] = useState(() => Date.now())
  const [manualStep, setStep] = useState(0)
  const [pace, setPace] = useState({ inhale: 4, exhale: 8 })
  const [draftPace, setDraftPace] = useState(pace)
  const [paceStartedMs, setPaceStartedMs] = useState(0)
  const [stepStartedMs, setStepStartedMs] = useState(0)
  const [ownPace, setOwnPace] = useState(false)
  const ended = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const remaining = remainingSeconds(clock, now)
  const running = clock.deadlineMs !== null && remaining > 0
  const activeMs = clock.totalMs - Math.max(0, clock.deadlineMs === null ? clock.pausedRemainingMs ?? 0 : clock.deadlineMs - now)
  const step = guide.mode === "timed" ? Math.min(guide.steps.length - 1, Math.floor(activeMs / clock.totalMs * guide.steps.length)) : manualStep
  const alternate = practice.id === "alternate-nostril-breathing"
  const paced = guide.mode === "paced" || alternate
  const cycleSeconds = guide.phases?.reduce((sum, phase) => sum + phase.seconds, 0) ?? 0
  const roundsDone = Boolean(guide.maxCycles && activeMs >= guide.maxCycles * cycleSeconds * 1000)
  const cue = guide.mode === "paced" && guide.phases && !ownPace && remaining > 0 && !roundsDone ? breathCue(guide.phases, activeMs / 1000) : null
  const active = guide.steps[step]
  const shortCue = VISUAL_STEP_CUES[practice.id]?.[step] ?? QUIET_CUES[practice.id]
  const showGuidance = Boolean(shortCue || guide.example || guide.mode === "paced")
  const hasNext = guide.mode === "cards" && step < guide.steps.length - 1
  useBreathHaptics(cue ? `${Math.floor(activeMs / 1000 / cycleSeconds)}:${cue.index}` : null, cue?.phase.title, running)

  useEffect(() => { heading.current?.focus() }, [manualStep])
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setNow(Date.now()), 100)
    return () => window.clearInterval(timer)
  }, [running])

  function togglePause() {
    const time = Date.now()
    setClock(current => current.deadlineMs === null ? resumeSessionClock(current, time) : pauseSessionClock(current, time))
    setNow(time)
  }
  function finish() {
    if (ended.current) return
    ended.current = true
    onEnd(elapsedSeconds(clock, Date.now()))
  }
  function changeStep(next: number) {
    setStep(next)
    setStepStartedMs(activeMs)
  }

  return (
    <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onCancel} aria-label="Leave session" className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"><ArrowLeft className="h-5 w-5" /></button>
        <span className="text-sm tabular-nums text-muted-foreground" role="timer" aria-label={`${formatTime(remaining)} remaining`}>{formatTime(remaining)}</span>
        <button type="button" disabled={remaining === 0} onClick={togglePause} aria-label={running ? "Pause" : "Resume"} className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary disabled:opacity-40">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
      </div>
      <p className="mt-6 text-sm font-medium text-primary">{practice.name}</p>
      {remaining === 0 && <p role="status" className="mt-3 text-sm text-muted-foreground">Time is up. Finish in your own time.</p>}
      <div className="my-5 flex-1">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">{!running && remaining > 0 ? "Paused" : guide.mode === "timed" ? `Auto guide · ${step + 1} / ${guide.steps.length}` : guide.mode === "cards" ? `${step + 1} / ${guide.steps.length}` : cue || alternate ? "Follow comfortably" : "At your pace"}</p>
        <h1 ref={heading} tabIndex={-1} aria-live={guide.mode === "timed" ? "polite" : "off"} className="text-3xl font-semibold focus:outline-none">{(remaining === 0 || roundsDone) && paced ? "Breathe naturally" : cue?.phase.title ?? active.title}</h1>
          <motion.div key={guide.mode === "timed" ? "continuous" : step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: motionTokens.duration.fast }}>
            {!(alternate && remaining === 0) && <GuidanceVisual id={practice.id} step={step} seconds={(activeMs - (alternate ? paceStartedMs : stepStartedMs)) / 1000} inhale={pace.inhale} exhale={pace.exhale} stepProgress={Math.min(1, activeMs / clock.totalMs * guide.steps.length - step)} />}
            <p className="mt-4 text-base leading-relaxed" aria-live={cue ? "off" : "polite"}>{(remaining === 0 || roundsDone) && paced ? guide.closing : cue?.phase.detail ?? shortCue ?? active.detail}</p>
          </motion.div>
        {guide.mode === "timed" && remaining > 0 && <p className="mt-3 text-sm text-muted-foreground">Moves automatically. Pause to stay with this area.</p>}
        {alternate && remaining > 0 && <details className="mt-5 text-sm text-muted-foreground">
          <summary className="cursor-pointer py-2">Adjust pace · {pace.inhale}s in / {pace.exhale}s out</summary>
          <p className="mt-2">No holds. Choose a pace that feels easy.</p>
          {(["inhale", "exhale"] as const).map(kind => <label key={kind} className="mt-4 block">
            <span className="flex justify-between"><span>{kind === "inhale" ? "Inhale" : "Exhale"}</span><span>{draftPace[kind]} seconds</span></span>
            <input type="range" min="2" max={kind === "inhale" ? 8 : 12} step="1" value={draftPace[kind]} aria-label={`${kind === "inhale" ? "Inhale" : "Exhale"} seconds`} onChange={event => setDraftPace(current => ({ ...current, [kind]: Number(event.target.value) }))} className="mt-2 h-8 w-full accent-primary" />
          </label>)}
          <GhostButton onClick={() => { setPace(draftPace); setPaceStartedMs(activeMs) }}>Use this pace</GhostButton>
          <p className="text-xs">Starts a new round with an inhale on the left.</p>
        </details>}
        {cue && <div className="my-8 rounded-3xl bg-secondary p-6 text-center">
          <BreathingPacer cue={cue} />
          {guide.maxCycles && <p className="mb-4 text-sm">Round {Math.floor(activeMs / 1000 / cycleSeconds) + 1} of {guide.maxCycles}</p>}
          <span className="text-6xl font-medium tabular-nums" aria-label={`${cue.remaining} seconds in this phase`}>{cue.remaining}</span>
          <div className="mt-5 flex justify-center gap-3" aria-hidden="true">{Array.from({ length: cue.phase.seconds }, (_, i) => <span key={i} className={`h-3 w-3 rounded-full ${i < cue.phase.seconds - cue.remaining + 1 ? "bg-primary" : "bg-border"}`} />)}</div>
          <p className="mt-5 text-sm text-muted-foreground">{guide.phases?.map(p => p.title).join(" → ")}</p>
        </div>}
        {showGuidance && <details className="mt-6 text-sm text-muted-foreground">
          <summary className="cursor-pointer py-2">A little guidance</summary>
          <p className="mt-2 leading-relaxed">{active.detail}</p>
          {guide.example && <p className="mt-3 leading-relaxed">For example: {guide.example}</p>}
          {guide.mode === "paced" && remaining > 0 && !roundsDone && <GhostButton onClick={() => setOwnPace(value => !value)}>{ownPace ? "Use the pacer" : "Use my own pace"}</GhostButton>}
        </details>}
      </div>
      {guide.mode === "cards" ? <>
        <PrimaryButton disabled={!running && remaining > 0} onClick={hasNext ? () => changeStep(step + 1) : finish}>{hasNext ? "Next" : "Finish practice"}</PrimaryButton>
        <div className="mt-1 flex justify-between">
          {step > 0 ? <GhostButton onClick={() => changeStep(step - 1)}>Previous</GhostButton> : <span />}
          {hasNext && <GhostButton onClick={finish}>{remaining > 0 ? "End early" : "Finish practice"}</GhostButton>}
        </div>
      </> : <PrimaryButton onClick={finish}>Finish practice</PrimaryButton>}
    </div>
  )
}

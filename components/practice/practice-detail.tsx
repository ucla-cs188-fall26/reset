"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowLeft, ChevronDown, Star } from "lucide-react"
import { PracticeIcon } from "./practice-icon"
import { Comic } from "./guidance-visual"
import { QUICK_SETUP } from "@/lib/guidance-presentation"
import { GuidedSession } from "./guided-session"
import { AudioSession } from "./audio-session"
import nidraAudio from "@/content/yoga-nidra-audio.json"
import { PRACTICE_GUIDANCE } from "@/lib/practice-guidance"
import { motionTokens } from "@/lib/motion-tokens"
import { PrimaryButton, GhostButton, accentBg, accentTint } from "./ui-kit"
import type { Practice } from "@/lib/practice-data"
import {
  createSessionClock,
  elapsedSeconds,
  guidedStepIndex,
  pauseSessionClock,
  remainingSeconds,
  resumeSessionClock,
} from "@/lib/session-clock"

/**
 * Depth kept one tap away rather than deleted. Someone reaching for this
 * app is often in no state to read four sections and a citation list, but
 * the evidence is what makes these recommendations trustworthy — so it
 * stays, collapsed, for the moments when they are curious instead.
 */
function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {title}
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
          strokeWidth={2}
        />
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  )
}

function FavoriteToggle({ favorite, onToggle }: { favorite: boolean; onToggle: () => void }) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {/* Keyed on state so the star settles in once each time it is set. */}
      <motion.span
        key={String(favorite)}
        initial={reduce || !favorite ? false : { scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
        className="flex"
      >
        <Star
          className={favorite ? "h-5 w-5 fill-primary text-primary" : "h-5 w-5"}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </motion.span>
    </motion.button>
  )
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, "0")}`
}

/* --------- Timer session view --------- */
function Session({
  practice,
  minutes,
  onEnd,
  onCancel,
}: {
  practice: Practice
  minutes: number
  onEnd: (elapsedSeconds: number) => void
  onCancel: () => void
}) {
  const totalSec = minutes * 60
  const [clock, setClock] = useState(() => createSessionClock(totalSec, Date.now()))
  const [remaining, setRemaining] = useState(totalSec)
  const endedRef = useRef(false)
  const running = clock.deadlineMs !== null
  const stepIndex = guidedStepIndex(totalSec, remaining, practice.howTo.length)
  const activeStep = practice.howTo[stepIndex]

  useEffect(() => {
    if (!running) return undefined

    function update() {
      const nextRemaining = remainingSeconds(clock, Date.now())
      setRemaining(nextRemaining)
      if (nextRemaining <= 0 && !endedRef.current) {
        endedRef.current = true
        onEnd(totalSec)
      }
    }

    update()
    const timer = window.setInterval(update, 250)
    return () => window.clearInterval(timer)
  }, [clock, onEnd, running, totalSec])

  function toggleRunning() {
    const now = Date.now()
    setClock((current) =>
      current.deadlineMs === null
        ? resumeSessionClock(current, now)
        : pauseSessionClock(current, now),
    )
  }

  function finishEarly() {
    if (endedRef.current) return
    endedRef.current = true
    onEnd(elapsedSeconds(clock, Date.now()))
  }

  return (
    <div className="flex min-h-full flex-col items-center px-6 pb-10 pt-6">
      <div className="flex w-full items-center">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Leave session"
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center">
          <div className={`animate-breathe absolute inset-0 rounded-full ${accentTint[practice.accent]}`} />
          <div
            className="animate-breathe absolute inset-10 rounded-full bg-primary/20"
            style={{ animationDelay: "-3s" }}
          />
          <div className="relative flex flex-col items-center">
            <span
              role="timer"
              aria-label={`${formatClock(remaining)} remaining`}
              className="text-5xl font-semibold tabular-nums tracking-tight text-foreground"
            >
              {formatClock(remaining)}
            </span>
            <span className="mt-2 text-sm text-muted-foreground">{running ? "Breathe" : "Paused"}</span>
          </div>
        </div>
        <div className="mt-10 max-w-sm text-center" aria-live="polite" aria-atomic="true">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
            Step {stepIndex + 1} of {practice.howTo.length}
          </p>
          <h2 className="mt-2 text-xl font-medium text-foreground">{activeStep.title}</h2>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{activeStep.detail}</p>
        </div>
      </div>

      <div className="flex w-full max-w-sm flex-col items-center gap-1">
        <PrimaryButton onClick={toggleRunning}>{running ? "Pause" : "Resume"}</PrimaryButton>
        <GhostButton onClick={finishEarly}>End early</GhostButton>
      </div>
    </div>
  )
}

/* --------- Practice detail (read) --------- */
export function PracticeDetail({
  practice,
  duration,
  inSession,
  favorite = false,
  onSessionChange,
  onToggleFavorite,
  onBack,
  onFinish,
}: {
  practice: Practice
  duration: number
  inSession: boolean
  favorite?: boolean
  onSessionChange: (inSession: boolean) => void
  onToggleFavorite?: () => void
  onBack: () => void
  onFinish: (durationUsed: number) => void
}) {

  const guide = PRACTICE_GUIDANCE[practice.id]
  const InfoContainer = guide ? "details" : "div"

  if (inSession && practice.id === "yoga-nidra") {
    return <AudioSession onEnd={onFinish} onCancel={() => onSessionChange(false)} />
  }

  if (inSession && guide) {
    return <GuidedSession key={practice.id} practice={practice} guide={guide} minutes={duration} onEnd={onFinish} onCancel={() => onSessionChange(false)} />
  }

  if (inSession) {
    return (
      <Session
        practice={practice}
        minutes={duration}
        onEnd={onFinish}
        onCancel={() => onSessionChange(false)}
      />
    )
  }

  return (
    <div className="flex min-h-full flex-col px-6 pb-12 pt-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        {onToggleFavorite && <FavoriteToggle favorite={favorite} onToggle={onToggleFavorite} />}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mt-6 flex flex-col items-center text-center">
          <span className={`flex h-20 w-20 items-center justify-center rounded-[1.75rem] ${accentBg[practice.accent]}`}>
            <PracticeIcon name={practice.icon} className="h-9 w-9" />
          </span>
          <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground">{practice.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <span>{practice.id === "yoga-nidra" ? `${Math.floor(nidraAudio.durationSeconds / 60)}:${String(Math.round(nidraAudio.durationSeconds % 60)).padStart(2, "0")} audio` : `${duration} min`}</span>
            <span aria-hidden="true">·</span>
            <span>{practice.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>{practice.categoryLabel}</span>
          </div>
          <p className="mt-4 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground">
            {guide ? QUICK_SETUP[practice.id] : practice.tagline}
          </p>

          {guide && <Comic id={practice.id} />}
          {practice.id === "yoga-nidra" && <p className="mt-3 text-xs text-muted-foreground">Female AI narration · offline · no ending alarm</p>}

          {["kapalabhati", "bhastrika"].includes(practice.id) && <aside aria-label="Before you begin" className="mt-5 rounded-2xl border border-border bg-secondary p-4 text-left text-sm leading-relaxed">
            <p className="font-medium">Before you begin</p>
            {practice.whenNotTo.map(caution => <p key={caution} className="mt-2">{caution}</p>)}
          </aside>}

          {/* The one action, reachable without scrolling past anything. */}
          <PrimaryButton onClick={() => onSessionChange(true)} className="mt-7">
            Begin
          </PrimaryButton>
        </div>

        <InfoContainer className="mt-8">
          {guide && <summary className="cursor-pointer py-3 text-sm text-muted-foreground">More about this practice</summary>}
          {guide && <Disclosure title="How to practice"><p className="text-sm leading-relaxed">{guide.preparation}</p></Disclosure>}
          <Disclosure title="What it is">
            <p className="text-pretty text-base leading-relaxed text-foreground/85">{practice.whatIsIt}</p>
          </Disclosure>

          <Disclosure title="Why it helps">
            <p className="text-pretty text-base leading-relaxed text-foreground/85">{practice.whyItHelps}</p>
          </Disclosure>

          <Disclosure title="Evidence">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{practice.evidence}</p>
            {practice.keyReferences.length > 0 && (
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {practice.keyReferences.map((reference) => (
                  <li key={reference}>· {reference}</li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Summaries are general guidance, not medical advice.
            </p>
          </Disclosure>

          <Disclosure title="When to choose something else">
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {practice.whenNotTo.map((caution) => (
                <li key={caution}>· {caution}</li>
              ))}
            </ul>
          </Disclosure>

          <Disclosure title="What it may help with">
            <div className="flex flex-wrap gap-2">
              {practice.benefits.map((b) => (
                <span
                  key={b}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${accentBg[practice.accent]}`}
                >
                  {b}
                </span>
              ))}
            </div>
          </Disclosure>
        </InfoContainer>
      </motion.div>

    </div>
  )
}

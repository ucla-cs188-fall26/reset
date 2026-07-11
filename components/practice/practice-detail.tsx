"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { PracticeIcon } from "./practice-icon"
import { PrimaryButton, GhostButton, accentBg, accentTint } from "./ui-kit"
import type { Practice } from "@/lib/practice-data"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-primary">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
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
  onEnd: () => void
  onCancel: () => void
}) {
  const totalSec = minutes * 60
  const [remaining, setRemaining] = useState(totalSec)
  const [running, setRunning] = useState(true)
  const endedRef = useRef(false)

  useEffect(() => {
    if (!running) return
    if (remaining <= 0) {
      if (!endedRef.current) {
        endedRef.current = true
        onEnd()
      }
      return
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [running, remaining, onEnd])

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
            <span className="text-5xl font-semibold tabular-nums tracking-tight text-foreground">
              {formatClock(remaining)}
            </span>
            <span className="mt-2 text-sm text-muted-foreground">{running ? "Breathe" : "Paused"}</span>
          </div>
        </div>
        <h2 className="mt-12 text-xl font-medium text-foreground">{practice.name}</h2>
        <p className="mt-1 text-sm text-muted-foreground">Let the rhythm carry you.</p>
      </div>

      <div className="flex w-full max-w-sm flex-col items-center gap-1">
        <PrimaryButton onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Resume"}</PrimaryButton>
        <GhostButton onClick={onEnd}>End early</GhostButton>
      </div>
    </div>
  )
}

/* --------- Practice detail (read) --------- */
export function PracticeDetail({
  practice,
  duration,
  onBack,
  onFinish,
}: {
  practice: Practice
  duration: number
  onBack: () => void
  onFinish: (durationUsed: number) => void
}) {
  const [inSession, setInSession] = useState(false)
  const [showSources, setShowSources] = useState(false)

  if (inSession) {
    return (
      <Session
        practice={practice}
        minutes={duration}
        onEnd={() => onFinish(duration)}
        onCancel={() => setInSession(false)}
      />
    )
  }

  return (
    <div className="flex min-h-full flex-col px-6 pb-28 pt-6">
      <div className="flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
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
            <span>{duration} min</span>
            <span aria-hidden="true">·</span>
            <span>{practice.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>{practice.categoryLabel}</span>
          </div>
          <p className="mt-4 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground">
            {practice.tagline}
          </p>
        </div>

        <Section title="What it is">
          <p className="text-pretty text-base leading-relaxed text-foreground/85">{practice.whatIsIt}</p>
        </Section>

        <Section title="How to do it">
          <ol className="flex flex-col gap-3">
            {practice.howTo.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-3xl border border-border bg-card p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-medium text-foreground">{step.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Why it helps">
          <p className="text-pretty text-base leading-relaxed text-foreground/85">{practice.whyItHelps}</p>
          <div className="mt-4 rounded-3xl bg-secondary p-5">
            <p className="text-sm font-medium text-secondary-foreground">Evidence</p>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{practice.evidence}</p>
            <button
              type="button"
              onClick={() => setShowSources((s) => !s)}
              className="mt-3 text-sm font-medium text-primary"
            >
              {showSources ? "Hide sources" : "Sources"}
            </button>
            <AnimatePresence initial={false}>
              {showSources && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 space-y-1.5 overflow-hidden text-sm text-muted-foreground"
                >
                  <li>· Peer-reviewed research on {practice.categoryLabel.toLowerCase()} and well-being.</li>
                  <li>· Clinical mindfulness and relaxation literature.</li>
                  <li>· Summaries curated for general guidance, not medical advice.</li>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </Section>

        <Section title="Expected benefits">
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
        </Section>
      </motion.div>

      {/* Sticky action */}
      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md bg-gradient-to-t from-background via-background to-transparent px-6 pb-6 pt-8">
        <PrimaryButton onClick={() => setInSession(true)}>Start Practice</PrimaryButton>
      </div>
    </div>
  )
}

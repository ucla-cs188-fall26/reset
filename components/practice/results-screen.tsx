"use client"

import { FEELING_SUPPORT } from "@/lib/feeling-support"
import { motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { PracticeIcon } from "./practice-icon"
import { Chip, EvidenceBadge, PrimaryButton, accentBg } from "./ui-kit"
import { GOAL_OPTIONS, TIME_OPTIONS, type Goal, type Feeling } from "@/lib/practice-data"
import type { Recommendation } from "@/lib/recommend"

export function ResultsScreen({
  description,
  feeling,
  recommendations,
  more = [],
  onBrowse,
  onRefresh,
  careNote,
  time,
  goal,
  onTimeChange,
  onGoalChange,
  onOpen,
  onBack,
}: {
  description?: string
  feeling?: Feeling
  recommendations: Recommendation[]
  more?: Recommendation[]
  onBrowse?: () => void
  onRefresh?: () => void
  careNote?: string | null
  time: number
  goal?: Goal
  onTimeChange: (minutes: number) => void
  onGoalChange: (goal: Goal) => void
  onOpen: (practiceId: string) => void
  onBack: () => void
}) {
  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-6">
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

      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">For this moment</p>
        <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
          {recommendations.length === 3 ? "Three things that may help." : recommendations.length === 0 ? "Let’s find something that fits." : "Something that may help."}
        </h1>
        {feeling && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{FEELING_SUPPORT[feeling]}</p>}
        {description && <p className="mt-3 break-words text-sm text-muted-foreground">You shared: “{description}”</p>}
      </motion.header>

      {/* Refinement happens here, after a recommendation exists — never before it. */}
      <section className="mt-6 flex flex-col gap-3" aria-label="Refine these suggestions">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Time
          </span>
          {TIME_OPTIONS.map((option) => (
            <Chip
              key={option.value}
              label={`${option.label} min`}
              selected={time === option.value}
              onClick={() => onTimeChange(option.value)}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            For
          </span>
          {GOAL_OPTIONS.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              selected={goal === option.value}
              onClick={() => onGoalChange(option.value)}
            />
          ))}
        </div>
      </section>

      {careNote && (
        <aside className="mt-6 rounded-3xl border border-border bg-secondary p-5" aria-label="Care note">
          <p className="text-sm font-medium text-secondary-foreground">A gentle note</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{careNote}</p>
        </aside>
      )}

      {recommendations.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-border bg-card p-6 text-center">
          <p className="text-base text-foreground">Nothing fits those limits right now.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Try allowing a little more time, or loosen what we&apos;re holding in mind.
          </p>
          <PrimaryButton onClick={onBack} className="mt-6">
            Start over
          </PrimaryButton>
        </div>
      ) : (
        <ul className="mt-7 flex flex-col gap-3">
          {recommendations.map((rec, i) => (
            <motion.li
              key={rec.practice.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => onOpen(rec.practice.id)}
                className="w-full overflow-hidden rounded-[1.75rem] border border-border bg-card p-5 text-left shadow-[0_4px_20px_rgba(60,60,40,0.04)] transition-colors hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accentBg[rec.practice.accent]}`}
                  >
                    <PracticeIcon name={rec.practice.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                      {rec.practice.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                      <span>{rec.duration} min</span>
                      <span aria-hidden="true">·</span>
                      <span>{rec.practice.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rec.practice.categoryLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Every card carries its own reason, not just the first. */}
                <p className="mt-4 text-pretty text-sm leading-relaxed text-foreground/80">
                  {rec.reason}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {rec.explore ? (
                    <span className="rounded-full bg-lavender px-3 py-1 text-xs font-medium text-lavender-foreground">
                      Explore a different kind of practice
                    </span>
                  ) : null}
                  <EvidenceBadge strength={rec.practice.evidenceStrength} />
                  <span className="text-sm font-medium text-primary">
                    {i === 0 ? "Start practice" : "View"}
                  </span>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      )}
      {onRefresh && recommendations.some(rec => rec.explore) && <button type="button" onClick={onRefresh} className="mt-6 min-h-11 rounded-2xl border border-border text-sm font-medium text-primary">Try different suggestions</button>}
      {more.length > 0 && <section className="mt-10" aria-label="More options">
        <h2 className="text-xl font-semibold">More for this moment</h2>
        <p className="mt-2 text-sm text-muted-foreground">Other practices that fit your time and preferences.</p>
        <div className="mt-4 divide-y divide-border">{more.map(rec => <button key={rec.practice.id} type="button" onClick={() => onOpen(rec.practice.id)} className="flex w-full items-center gap-3 py-4 text-left">
          <span className={`rounded-xl p-3 ${accentBg[rec.practice.accent]}`}><PracticeIcon name={rec.practice.icon} className="h-5 w-5" /></span>
          <span><span className="block font-medium">{rec.practice.name}</span><span className="mt-1 block text-xs text-muted-foreground">{rec.duration} min · {rec.practice.categoryLabel}</span></span>
        </button>)}</div>
      </section>}
      {onBrowse && <button type="button" onClick={onBrowse} className="mt-6 min-h-11 rounded-2xl border border-border text-sm font-medium text-primary">Browse all practices</button>}
    </div>
  )
}

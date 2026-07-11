"use client"

import { motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { PracticeIcon } from "./practice-icon"
import { PrimaryButton, accentBg } from "./ui-kit"
import type { Recommendation } from "@/lib/practice-data"

export function ResultsScreen({
  recommendations,
  onOpen,
  onBack,
}: {
  recommendations: Recommendation[]
  onOpen: (practiceId: string) => void
  onBack: () => void
}) {
  const [top, ...alternatives] = recommendations

  if (!top) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-lg text-muted-foreground">No match just now. Let&apos;s try again.</p>
        <PrimaryButton onClick={onBack} className="max-w-xs">
          Start over
        </PrimaryButton>
      </div>
    )
  }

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
        className="mt-6"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">For this moment</p>
        <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
          Here&apos;s what may help most.
        </h1>
      </motion.header>

      {/* Top recommendation */}
      <motion.button
        type="button"
        onClick={() => onOpen(top.practice.id)}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        whileTap={{ scale: 0.985 }}
        className="mt-7 w-full overflow-hidden rounded-[2rem] border border-border bg-card p-6 text-left shadow-[0_8px_30px_rgba(60,60,40,0.06)]"
      >
        <span className={`flex h-16 w-16 items-center justify-center rounded-3xl ${accentBg[top.practice.accent]}`}>
          <PracticeIcon name={top.practice.icon} className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">{top.practice.name}</h2>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{top.duration} min</span>
          <span aria-hidden="true">·</span>
          <span>{top.practice.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{top.practice.categoryLabel}</span>
        </div>
        <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/80">{top.reason}</p>
        <span className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground">
          Start Practice
        </span>
      </motion.button>

      {alternatives.length > 0 && (
        <section className="mt-8" aria-label="Other options">
          <h3 className="mb-3 px-1 text-sm font-medium text-muted-foreground">Or consider</h3>
          <ul className="flex flex-col gap-2">
            {alternatives.map((rec, i) => (
              <motion.li
                key={rec.practice.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => onOpen(rec.practice.id)}
                  className="flex w-full items-center gap-4 rounded-3xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/30"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accentBg[rec.practice.accent]}`}
                  >
                    <PracticeIcon name={rec.practice.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-foreground">{rec.practice.name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {rec.duration} min · {rec.practice.categoryLabel}
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

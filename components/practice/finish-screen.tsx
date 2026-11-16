"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { PrimaryButton } from "./ui-kit"

const FEELINGS = [
  { value: "much-worse", label: "Much worse", level: 0 },
  { value: "no-change", label: "No change", level: 1 },
  { value: "better", label: "Better", level: 2 },
  { value: "much-better", label: "Much better", level: 3 },
] as const

export function FinishScreen({
  practiceName,
  closingNote,
  onDone,
}: {
  practiceName: string
  closingNote?: string
  /** Reports the outcome rating (0-3) so the recommender can learn from it. */
  onDone: (rating: number | null) => void
}) {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-16">
      {/* Completion animation */}
      <div className="flex flex-col items-center text-center">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <motion.span
            className="absolute inset-0 rounded-full bg-sage-soft"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
          >
            <Check className="h-8 w-8" strokeWidth={2.25} />
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <h1 className="mt-8 text-balance text-3xl font-semibold tracking-tight text-foreground">
            You showed up.
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground">
            {closingNote ?? `Nicely done with ${practiceName}.`}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12 flex flex-1 flex-col"
      >
        <h2 className="text-center text-lg font-medium text-foreground">How did that feel?</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {FEELINGS.map((f) => {
            const isSelected = selected === f.value
            return (
              <motion.button
                key={f.value}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(f.value)}
                aria-pressed={isSelected}
                className={`flex h-24 flex-col items-center justify-center gap-3 rounded-3xl border transition-colors duration-300 ${
                  isSelected
                    ? "border-transparent bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-foreground hover:border-primary/40"
                }`}
              >
                {/* Sentiment arc, quiet and non-emoji */}
                <span className="flex items-end gap-1" aria-hidden="true">
                  {[0, 1, 2, 3].map((bar) => (
                    <span
                      key={bar}
                      className={`w-1.5 rounded-full transition-all ${
                        bar <= f.level
                          ? isSelected
                            ? "bg-primary-foreground"
                            : "bg-primary"
                          : isSelected
                            ? "bg-primary-foreground/30"
                            : "bg-border"
                      }`}
                      style={{ height: `${8 + bar * 5}px` }}
                    />
                  ))}
                </span>
                <span className="text-sm font-medium">{f.label}</span>
              </motion.button>
            )
          })}
        </div>


      </motion.div>

      <div className="pt-6">
        <PrimaryButton
          onClick={() => onDone(FEELINGS.find((f) => f.value === selected)?.level ?? null)}
        >
          {selected ? "Done" : "Skip reflection"}
        </PrimaryButton>
      </div>
    </div>
  )
}

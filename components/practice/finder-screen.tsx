"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { GhostButton, OptionCard, PrimaryButton, ProgressBar } from "./ui-kit"
import {
  FEELING_OPTIONS,
  GOAL_OPTIONS,
  PLACE_OPTIONS,
  TIME_OPTIONS,
  type FinderAnswers,
  type Feeling,
  type Goal,
  type Place,
} from "@/lib/practice-data"

type Phase = "feeling" | "goal" | "time" | "place" | "reflection"
const ORDER: Phase[] = ["feeling", "goal", "time", "place", "reflection"]

export function FinderScreen({
  onComplete,
  onExit,
}: {
  onComplete: (answers: FinderAnswers) => void
  onExit: () => void
}) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [answers, setAnswers] = useState<FinderAnswers>({})

  const phase = ORDER[index]
  const total = ORDER.length
  const isLast = index === total - 1

  function next() {
    if (isLast) {
      onComplete(answers)
      return
    }
    setDir(1)
    setIndex((i) => i + 1)
  }

  function back() {
    if (index === 0) {
      onExit()
      return
    }
    setDir(-1)
    setIndex((i) => i - 1)
  }

  const canContinue =
    phase === "feeling"
      ? Boolean(answers.feeling)
      : phase === "goal"
        ? Boolean(answers.goal)
        : phase === "time"
          ? answers.time !== undefined
          : phase === "place"
            ? Boolean(answers.place)
            : true

  return (
    <div className="flex min-h-full flex-col px-6 pb-8 pt-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={back}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <div className="flex-1">
          <ProgressBar current={index + 1} total={total} />
        </div>
        <div className="w-10 shrink-0" />
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={phase}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col pt-10"
          >
            {phase === "feeling" && (
              <>
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
                  How are you feeling?
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {FEELING_OPTIONS.map((o) => (
                    <OptionCard
                      key={o.value}
                      label={o.label}
                      selected={answers.feeling === o.value}
                      onClick={() => setAnswers((a) => ({ ...a, feeling: o.value as Feeling }))}
                    />
                  ))}
                </div>
              </>
            )}

            {phase === "goal" && (
              <>
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
                  What would help most?
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {GOAL_OPTIONS.map((o) => (
                    <OptionCard
                      key={o.value}
                      label={o.label}
                      selected={answers.goal === o.value}
                      onClick={() => setAnswers((a) => ({ ...a, goal: o.value as Goal }))}
                    />
                  ))}
                </div>
              </>
            )}

            {phase === "time" && (
              <>
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
                  How much time do you have?
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {TIME_OPTIONS.map((o) => {
                    const selected = answers.time === o.value
                    return (
                      <motion.button
                        key={o.value}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setAnswers((a) => ({ ...a, time: o.value }))}
                        aria-pressed={selected}
                        className={`flex h-28 flex-col items-center justify-center rounded-3xl border transition-colors duration-300 ${
                          selected
                            ? "border-transparent bg-primary text-primary-foreground shadow-sm"
                            : "border-border bg-card text-foreground hover:border-primary/40"
                        }`}
                      >
                        <span className="text-4xl font-semibold tracking-tight">{o.label}</span>
                        <span
                          className={`mt-1 text-sm ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                        >
                          {o.sub}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </>
            )}

            {phase === "place" && (
              <>
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
                  Where are you?
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {PLACE_OPTIONS.map((o) => (
                    <OptionCard
                      key={o.value}
                      label={o.label}
                      selected={answers.place === o.value}
                      onClick={() => setAnswers((a) => ({ ...a, place: o.value as Place }))}
                    />
                  ))}
                </div>
              </>
            )}

            {phase === "reflection" && (
              <>
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
                  Anything on your mind?
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Entirely optional. A moment to put it into words, if you&apos;d like.
                </p>
                <textarea
                  value={answers.reflection ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, reflection: e.target.value }))}
                  placeholder="Anything you'd like to share?"
                  rows={5}
                  className="mt-8 w-full resize-none rounded-3xl border border-border bg-card p-5 text-base leading-relaxed text-foreground placeholder:text-muted-foreground/70 focus:border-primary/50 focus:outline-none"
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-4">
        {phase === "reflection" ? (
          <div className="flex flex-col items-center gap-1">
            <PrimaryButton onClick={next}>See recommendations</PrimaryButton>
            {!answers.reflection && (
              <GhostButton onClick={next} className="mt-1">
                Skip
              </GhostButton>
            )}
          </div>
        ) : (
          <PrimaryButton onClick={next} disabled={!canContinue}>
            Next
          </PrimaryButton>
        )}
      </div>
    </div>
  )
}

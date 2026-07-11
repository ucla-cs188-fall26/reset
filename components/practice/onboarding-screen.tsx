"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { GhostButton, OptionCard, PrimaryButton, ProgressBar } from "./ui-kit"
import { defaultOnboarding, type Category, type OnboardingData } from "@/lib/practice-data"

type StepId = "experience" | "comfort" | "religious" | "considerations" | "limitations" | "length"

interface StepConfig {
  id: StepId
  title: string
  hint?: string
  multi: boolean
  optional?: boolean
  options: { value: string; label: string }[]
}

const STEPS: StepConfig[] = [
  {
    id: "experience",
    title: "How familiar are you with contemplative practice?",
    multi: false,
    options: [
      { value: "new", label: "New to it" },
      { value: "some", label: "Some experience" },
      { value: "experienced", label: "Experienced" },
    ],
  },
  {
    id: "comfort",
    title: "Which of these feel comfortable to you?",
    hint: "Choose any that apply. We will lean toward what feels familiar.",
    multi: true,
    optional: true,
    options: [
      { value: "meditation", label: "Meditation" },
      { value: "breathwork", label: "Breathwork" },
      { value: "visualization", label: "Visualization" },
      { value: "movement", label: "Movement" },
      { value: "prayer", label: "Prayer" },
    ],
  },
  {
    id: "religious",
    title: "How would you like practices framed?",
    hint: "This simply shapes the language and whether prayer is suggested.",
    multi: false,
    options: [
      { value: "secular", label: "Secular only" },
      { value: "open", label: "Open to either" },
      { value: "spiritual", label: "Include spiritual" },
    ],
  },
  {
    id: "considerations",
    title: "Anything you'd like us to hold in mind?",
    hint: "Optional and private. This is not a diagnosis — it only helps us suggest gently. Practices are not a substitute for professional care.",
    multi: true,
    optional: true,
    options: [
      { value: "anxiety", label: "Anxiety" },
      { value: "low-mood", label: "Low mood" },
      { value: "sleep", label: "Trouble sleeping" },
      { value: "stress", label: "High stress" },
    ],
  },
  {
    id: "limitations",
    title: "Any physical considerations?",
    hint: "Optional. This helps us avoid suggesting something uncomfortable.",
    multi: true,
    optional: true,
    options: [
      { value: "stillness", label: "Sitting still is hard" },
      { value: "mobility", label: "Limited mobility" },
      { value: "eyes-open", label: "Prefer eyes open" },
    ],
  },
  {
    id: "length",
    title: "How long do you usually like to practice?",
    multi: false,
    options: [
      { value: "2", label: "2 minutes" },
      { value: "5", label: "5 minutes" },
      { value: "10", label: "10 minutes" },
      { value: "20", label: "20+ minutes" },
    ],
  },
]

export function OnboardingScreen({
  onComplete,
  onExit,
}: {
  onComplete: (data: OnboardingData) => void
  onExit: () => void
}) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [single, setSingle] = useState<Record<string, string>>({})
  const [multi, setMulti] = useState<Record<string, string[]>>({})

  const step = STEPS[index]
  const isLast = index === STEPS.length - 1

  const selectedMulti = multi[step.id] ?? []
  const selectedSingle = single[step.id]
  const hasSelection = step.multi ? selectedMulti.length > 0 : Boolean(selectedSingle)

  function assemble(): OnboardingData {
    const comfort = (multi["comfort"] ?? []) as Category[]
    const lengthVal = single["length"] ? Number(single["length"]) : undefined
    return {
      ...defaultOnboarding,
      experience: (single["experience"] as OnboardingData["experience"]) ?? undefined,
      comfort,
      religious: (single["religious"] as OnboardingData["religious"]) ?? undefined,
      considerations: multi["considerations"] ?? [],
      limitations: multi["limitations"] ?? [],
      preferredLength: lengthVal,
      completed: true,
    }
  }

  function advance() {
    if (isLast) {
      onComplete(assemble())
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

  function toggle(value: string) {
    if (step.multi) {
      setMulti((prev) => {
        const cur = prev[step.id] ?? []
        return {
          ...prev,
          [step.id]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value],
        }
      })
    } else {
      setSingle((prev) => ({ ...prev, [step.id]: value }))
    }
  }

  return (
    <div className="flex min-h-full flex-col px-6 pb-8 pt-6">
      {/* Header: back + progress */}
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
          <ProgressBar current={index + 1} total={STEPS.length} />
        </div>
        <button
          type="button"
          onClick={() => onComplete(assemble())}
          className="shrink-0 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Skip
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col pt-10"
          >
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground">
              {step.title}
            </h2>
            {step.hint && (
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{step.hint}</p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-3">
              {step.options.map((opt) => (
                <OptionCard
                  key={opt.value}
                  label={opt.label}
                  selected={step.multi ? selectedMulti.includes(opt.value) : selectedSingle === opt.value}
                  onClick={() => toggle(opt.value)}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-4">
        {step.optional && !hasSelection ? (
          <GhostButton onClick={advance} className="mx-auto">
            {isLast ? "Finish" : "Skip this"}
          </GhostButton>
        ) : (
          <PrimaryButton onClick={advance} disabled={!step.optional && !hasSelection}>
            {isLast ? "Finish" : "Continue"}
          </PrimaryButton>
        )}
      </div>
    </div>
  )
}

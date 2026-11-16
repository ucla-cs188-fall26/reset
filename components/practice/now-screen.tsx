"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { PracticeIcon } from "./practice-icon"
import { SafetySheet } from "./safety-sheet"
import { accentBg } from "./ui-kit"
import { FEELING_OPTIONS, type Feeling, type RecentEntry } from "@/lib/practice-data"
import type { Profile } from "@/lib/recommend"

function greeting(hour: number): string {
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

export function NowScreen({
  profile,
  recents,
  onChooseFeeling,
  onProfileChange,
  onOpenRecent,
  onBrowse,
  now = new Date(),
}: {
  profile: Profile
  recents: RecentEntry[]
  onChooseFeeling: (feeling: Feeling) => void
  onProfileChange: (next: Profile) => void
  onOpenRecent: (practiceId: string) => void
  onBrowse?: () => void
  now?: Date
}) {
  const [safetyOpen, setSafetyOpen] = useState(false)
  const hasSafetyInfo =
    profile.considerations.length > 0 || profile.limitations.length > 0 || profile.religiousOptIn

  return (
    <div className="relative flex min-h-full flex-col px-6 pb-10 pt-12">
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
          {greeting(now.getHours())}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground">
          How are you right now?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Pick one. We&apos;ll find something that fits.
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 grid grid-cols-2 gap-3"
      >
        {FEELING_OPTIONS.map((option) => (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChooseFeeling(option.value)}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="flex h-16 items-center justify-center rounded-3xl border border-border bg-card text-base font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {option.label}
          </motion.button>
        ))}
      </motion.div>

      <details className="mt-5 text-sm text-muted-foreground">
        <summary className="cursor-pointer py-2 text-primary">What do these feelings mean?</summary>
        <dl className="mt-3 space-y-5">
          {FEELING_OPTIONS.map(option => <div key={option.value}>
            <dt className="font-semibold text-foreground">{option.label}</dt>
            <dd className="mt-1 leading-relaxed"><strong>The feeling:</strong> {option.feeling}</dd>
            <dd className="mt-1 leading-relaxed"><strong>The impact:</strong> {option.impact}</dd>
          </div>)}
        </dl>
      </details>

      {onBrowse && <button type="button" onClick={onBrowse} className="mt-5 min-h-11 rounded-2xl border border-border text-sm font-medium text-primary">Browse all practices</button>}

      {/* Darker than muted-foreground: at 14px on the page background that
          token lands just under the 4.5:1 contrast minimum. */}
      <button
        type="button"
        onClick={() => setSafetyOpen(true)}
        className="mt-6 self-start rounded-full text-sm text-[oklch(0.42_0.012_80)] underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {hasSafetyInfo ? "Update what we hold in mind" : "Something to hold in mind?"}
      </button>

      {recents.length > 0 && (
        <section className="mt-10" aria-label="Recent practices">
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Recently</h2>
          <ul className="flex flex-col gap-2">
            {recents.slice(0, 3).map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onOpenRecent(entry.practiceId)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentBg[entry.accent]}`}
                  >
                    <PracticeIcon name={entry.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {entry.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {entry.duration} min · {entry.categoryLabel}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AnimatePresence>
        {safetyOpen && (
          <SafetySheet
            profile={profile}
            onChange={onProfileChange}
            onClose={() => setSafetyOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

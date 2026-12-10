"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { PracticeIcon } from "./practice-icon"
import { SafetySheet } from "./safety-sheet"
import { accentBg } from "./ui-kit"
import { FEELING_OPTIONS, type Accent, type Feeling, type IconName, type RecentEntry } from "@/lib/practice-data"
import type { Profile } from "@/lib/recommend"
import { unavailableReason, type FavoriteEntry } from "@/lib/favorites"
import { interpretFeelingInput } from "@/lib/feeling-input"
import type { NowAnswers } from "@/lib/recommend"

function greeting(hour: number): string {
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

/** One-tap shortcut back into a practice, shared by Favorites and Recently. */
function PracticeShortcut({
  name,
  icon,
  accent,
  detail,
  note,
  disabled = false,
  onOpen,
}: {
  name: string
  icon: IconName
  accent: Accent
  detail: string
  note?: string
  disabled?: boolean
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={disabled}
      className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-border"
    >
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentBg[accent]}`}>
        <PracticeIcon name={icon} className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{name}</span>
        <span className="block text-xs text-muted-foreground">{detail}</span>
        {note && <span className="mt-0.5 block text-xs text-foreground">{note}</span>}
      </span>
    </button>
  )
}

export function NowScreen({
  profile,
  recents,
  favorites = [],
  onChooseFeeling,
  onDescribeFeeling,
  onProfileChange,
  onOpenRecent,
  onBrowse,
  now = new Date(),
}: {
  profile: Profile
  recents: RecentEntry[]
  /** Every starred practice, including ones current settings exclude. */
  favorites?: (FavoriteEntry & { duration: number })[]
  onChooseFeeling: (feeling: Feeling) => void
  onDescribeFeeling?: (answers: NowAnswers, description: string) => void
  onProfileChange: (next: Profile) => void
  /** Opens a practice from Favorites or Recently. */
  onOpenRecent: (practiceId: string) => void
  onBrowse?: () => void
  now?: Date
}) {
  const [safetyOpen, setSafetyOpen] = useState(false)
  const [description, setDescription] = useState("")
  const [inputError, setInputError] = useState("")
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
          Describe how you feel, or pick a feeling below.
        </p>
      </motion.header>

      {onDescribeFeeling && (
        <form className="mt-6" onSubmit={(event) => {
          event.preventDefault()
          const interpreted = interpretFeelingInput(description)
          if (!interpreted) {
            setInputError("We couldn’t match that yet. Try describing a feeling or goal, like tired, lonely, sleep, or focus, or choose a feeling below.")
            return
          }
          setInputError("")
          onDescribeFeeling(interpreted, description.trim())
        }}>
          <label htmlFor="feeling-description" className="mb-2 block text-sm font-medium text-foreground">How are you feeling?</label>
          <input id="feeling-description" type="search" maxLength={300} value={description}
            onChange={(event) => { setDescription(event.target.value); setInputError("") }}
            placeholder="e.g. I’m exhausted and can’t sleep"
            aria-describedby={inputError ? "feeling-input-error" : "feeling-input-help"}
            aria-invalid={Boolean(inputError)}
            className="min-h-12 w-full rounded-lg border border-border bg-card px-3 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
          <p id="feeling-input-help" className="mt-2 text-sm text-muted-foreground">Matches common feelings and goals on your device.</p>
          {inputError && <p id="feeling-input-error" role="alert" className="mt-2 text-sm text-foreground">{inputError}</p>}
          <button type="submit" disabled={!description.trim()} className="mt-3 min-h-11 w-full rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Find practices</button>
        </form>
      )}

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

      {favorites.length > 0 && (
        <section className="mt-10" aria-label="Favorite practices">
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Favorites</h2>
          <ul className="flex flex-col gap-2">
            {favorites.map(({ practice, available, duration }) => (
              <li key={practice.id}>
                <PracticeShortcut
                  name={practice.name}
                  icon={practice.icon}
                  accent={practice.accent}
                  detail={`${duration} min · ${practice.categoryLabel}`}
                  note={available ? undefined : unavailableReason(practice, profile)}
                  disabled={!available}
                  onOpen={() => onOpenRecent(practice.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {recents.length > 0 && (
        <section className={favorites.length > 0 ? "mt-8" : "mt-10"} aria-label="Recent practices">
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Recently</h2>
          <ul className="flex flex-col gap-2">
            {recents.slice(0, 3).map((entry) => (
              <li key={entry.id}>
                <PracticeShortcut
                  name={entry.name}
                  icon={entry.icon}
                  accent={entry.accent}
                  detail={`${entry.duration} min · ${entry.categoryLabel}`}
                  onOpen={() => onOpenRecent(entry.practiceId)}
                />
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

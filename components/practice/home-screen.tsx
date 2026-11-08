"use client"

import { motion } from "motion/react"
import { ChevronRight } from "lucide-react"
import { PracticeIcon } from "./practice-icon"
import { PrimaryButton, accentBg } from "./ui-kit"
import type { RecentEntry } from "@/lib/practice-data"

function greeting(): string {
  const h = new Date().getHours()
  if (h < 5) return "Still awake"
  if (h < 12) return "Good morning"
  if (h < 18) return "Good afternoon"
  return "Good evening"
}

export function HomeScreen({
  recents,
  onFind,
  onOpenRecent,
}: {
  recents: RecentEntry[]
  onFind: () => void
  onOpenRecent: (practiceId: string) => void
}) {
  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-16">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-1 flex-col items-center justify-center text-center"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">{greeting()}</p>
        <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground">
          How are you feeling?
        </h1>
        <p className="mx-auto mt-4 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground">
          Take a breath. In a few gentle questions, we&apos;ll find a practice for this moment.
        </p>

        <div className="mt-10 w-full max-w-sm">
          <PrimaryButton onClick={onFind}>Find a Practice</PrimaryButton>
        </div>
      </motion.header>

      {recents.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
          aria-label="Recent practices"
        >
          <h2 className="mb-3 px-1 text-sm font-medium text-muted-foreground">Recent</h2>
          <ul className="flex flex-col gap-2">
            {recents.slice(0, 3).map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => onOpenRecent(r.practiceId)}
                  className="flex w-full items-center gap-4 rounded-3xl border border-border bg-card p-3 text-left transition-colors hover:border-primary/30"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accentBg[r.accent]}`}
                  >
                    <PracticeIcon name={r.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-foreground">{r.name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {r.categoryLabel} · {r.duration} min · {r.when}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                </button>
              </li>
            ))}
          </ul>
        </motion.section>
      )}
    </div>
  )
}

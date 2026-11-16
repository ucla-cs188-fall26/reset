"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Accent, EvidenceStrength } from "@/lib/practice-data"

export const accentBg: Record<Accent, string> = {
  sage: "bg-sage-soft text-sage-foreground",
  blue: "bg-blue-soft text-blue-soft-foreground",
  sand: "bg-sand text-sand-foreground",
  lavender: "bg-lavender text-lavender-foreground",
}

export const accentTint: Record<Accent, string> = {
  sage: "bg-sage-soft",
  blue: "bg-blue-soft",
  sand: "bg-sand",
  lavender: "bg-lavender",
}

export const accentText: Record<Accent, string> = {
  sage: "text-[oklch(0.45_0.06_150)]",
  blue: "text-blue-soft-foreground",
  sand: "text-sand-foreground",
  lavender: "text-lavender-foreground",
}

/** Large, calm pill button. One obvious action per screen. */
export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  className,
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  type?: "button" | "submit"
  className?: string
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "flex h-14 w-full items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-opacity",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
    >
      {children}
    </motion.button>
  )
}

export function GhostButton({
  children,
  onClick,
  className,
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      {children}
    </motion.button>
  )
}

/** Thin, quiet progress indicator. */
export function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100)
  return (
    <div
      role="progressbar"
      aria-label={`Step ${current} of ${total}`}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      className="h-1 w-full overflow-hidden rounded-full bg-border"
    >
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
      />
    </div>
  )
}

/** Compact selectable chip. Used to refine results without leaving the screen. */
export function Chip({
  label,
  selected,
  onClick,
  className,
}: {
  label: string
  selected: boolean
  onClick: () => void
  className?: string
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      aria-pressed={selected}
      className={cn(
        "flex h-9 shrink-0 items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        selected
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
        className,
      )}
    >
      {label}
    </motion.button>
  )
}

/** Quiet label for a practice's evidence strength. */
export function EvidenceBadge({ strength }: { strength: EvidenceStrength }) {
  // Darkened deliberately: sage-on-sage failed contrast at this text size.
  const tone =
    strength === "Strong" || strength === "Moderate"
      ? "bg-sage-soft text-[oklch(0.42_0.06_150)]"
      : "bg-secondary text-muted-foreground"

  return (
    <span
      className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", tone)}
      title={`Evidence: ${strength}`}
    >
      {strength === "Traditional" ? "Traditional" : `${strength} evidence`}
    </span>
  )
}

/** A single selectable option card. */
export function OptionCard({
  label,
  selected,
  onClick,
  size = "md",
}: {
  label: string
  selected: boolean
  onClick: () => void
  size?: "md" | "lg"
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      aria-pressed={selected}
      className={cn(
        "flex items-center justify-center rounded-3xl border text-center font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        size === "lg" ? "h-24 text-lg" : "h-16 text-base",
        selected
          ? "border-transparent bg-primary text-primary-foreground shadow-sm"
          : "border-border bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-primary/40",
      )}
    >
      {label}
    </motion.button>
  )
}

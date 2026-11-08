"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Accent } from "@/lib/practice-data"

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
        "disabled:cursor-not-allowed disabled:opacity-40",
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
        "flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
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
    <div className="h-1 w-full overflow-hidden rounded-full bg-border">
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
      />
    </div>
  )
}

/** A single selectable option card. */
export function OptionCard({
  label,
  selected,
  onClick,
  accent = "sage",
  size = "md",
}: {
  label: string
  selected: boolean
  onClick: () => void
  accent?: Accent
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
        "flex items-center justify-center rounded-3xl border text-center font-medium transition-colors duration-300",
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

"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { X } from "lucide-react"
import { PrimaryButton } from "./ui-kit"
import { cn } from "@/lib/utils"
import type { Profile } from "@/lib/recommend"

const CONSIDERATIONS: { value: string; label: string }[] = [
  { value: "anxiety", label: "Anxiety" },
  { value: "panic", label: "Panic or air hunger" },
  { value: "trauma", label: "Trauma sensitivity" },
  { value: "low-mood", label: "Low mood" },
  { value: "sleep", label: "Trouble sleeping" },
  { value: "stress", label: "High stress" },
]

const LIMITATIONS: { value: string; label: string }[] = [
  { value: "stillness", label: "Sitting still is hard" },
  { value: "mobility", label: "Limited mobility" },
  { value: "eyes-open", label: "Prefer eyes open" },
]

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        checked
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-primary/40",
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
          checked ? "border-primary-foreground/60 bg-primary-foreground/20" : "border-border",
        )}
      >
        {checked ? "✓" : ""}
      </span>
    </button>
  )
}

export function SafetySheet({
  profile,
  onChange,
  onClose,
}: {
  profile: Profile
  onChange: (next: Profile) => void
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  function toggleIn(list: string[], value: string): string[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
  }

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px]"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Things to hold in mind"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        className="relative max-h-[88%] overflow-y-auto rounded-t-[2rem] border-t border-border bg-background px-6 pb-8 pt-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Anything to hold in mind?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Optional and private. This stays on your device and is not a diagnosis — it only helps
              us avoid suggesting something that may not suit you.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <section className="mt-6" aria-label="Considerations">
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">How things have been</h3>
          <div className="flex flex-col gap-2">
            {CONSIDERATIONS.map((option) => (
              <Toggle
                key={option.value}
                label={option.label}
                checked={profile.considerations.includes(option.value)}
                onChange={() =>
                  onChange({
                    ...profile,
                    considerations: toggleIn(profile.considerations, option.value),
                  })
                }
              />
            ))}
          </div>
        </section>

        <section className="mt-6" aria-label="Physical considerations">
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">Physical considerations</h3>
          <div className="flex flex-col gap-2">
            {LIMITATIONS.map((option) => (
              <Toggle
                key={option.value}
                label={option.label}
                checked={profile.limitations.includes(option.value)}
                onChange={() =>
                  onChange({
                    ...profile,
                    limitations: toggleIn(profile.limitations, option.value),
                  })
                }
              />
            ))}
          </div>
        </section>

        <section className="mt-6" aria-label="Framing">
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">Framing</h3>
          <Toggle
            label="Include spiritual and prayer practices"
            checked={profile.religiousOptIn}
            onChange={(next) => onChange({ ...profile, religiousOptIn: next })}
          />
        </section>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          RESET is a general wellness tool, not medical care, therapy, or crisis support.
        </p>
        {/* Client-side links: the iOS shell serves index.html for full loads of extensionless paths. */}
        <nav aria-label="Safety and legal" className="mt-2 flex flex-wrap gap-x-4 text-xs">
          {[["/safety/", "Safety and urgent help"], ["/privacy/", "Privacy"], ["/terms/", "Terms"]].map(([href, label]) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center text-[oklch(0.42_0.012_80)] underline underline-offset-4">
              {label}
            </Link>
          ))}
        </nav>

        <PrimaryButton onClick={onClose} className="mt-5">
          Done
        </PrimaryButton>
      </motion.div>
    </div>
  )
}

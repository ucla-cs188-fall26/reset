import Link from "next/link"
import type { ReactNode } from "react"

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl bg-background px-6 pb-16 pt-[calc(2rem+env(safe-area-inset-top))] text-foreground">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        ← Back to Practice
      </Link>
      <p className="mt-10 text-sm font-medium uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
      <div className="legal-content mt-10 space-y-8 text-base leading-relaxed text-foreground/85">{children}</div>
      <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
        Draft for MVP review · Last updated July 11, 2026
      </p>
    </main>
  )
}

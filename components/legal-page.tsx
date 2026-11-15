import Link from "next/link"
import type { ReactNode } from "react"
import { APP_NAME, CONTACT_EMAIL, POLICY_UPDATED } from "@/lib/app-info"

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
    // The body already pads for the safe area, so only spacing is added here.
    <main className="mx-auto min-h-screen w-full max-w-2xl bg-background px-6 pb-16 pt-8 text-foreground">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        ← Back to {APP_NAME}
      </Link>
      <p className="mt-10 text-sm font-medium uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
      <div className="legal-content mt-10 space-y-8 text-base leading-relaxed text-foreground/85">{children}</div>
      <div className="mt-12 space-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
        <p>
          {CONTACT_EMAIL ? (
            <>
              Questions: <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </>
          ) : (
            <>Questions can be sent through the support link on {APP_NAME}&apos;s App Store page.</>
          )}
        </p>
        <p>Last updated {POLICY_UPDATED}</p>
      </div>
    </main>
  )
}

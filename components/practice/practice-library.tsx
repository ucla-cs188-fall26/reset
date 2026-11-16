"use client"

import { useState } from "react"
import { ArrowLeft, Search } from "lucide-react"
import { FEELING_OPTIONS, GOAL_OPTIONS, PRACTICES } from "@/lib/practice-data"
import { isPracticeAvailable } from "@/lib/practice-availability"
import { isEligible, type Profile } from "@/lib/recommend"
import { PracticeIcon } from "./practice-icon"
import { accentBg } from "./ui-kit"

export function PracticeLibrary({ profile, onOpen, onBack }: {
  profile: Profile; onOpen: (id: string) => void; onBack: () => void
}) {
  const [query, setQuery] = useState("")
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const practices = PRACTICES.filter(p => {
    if (!isPracticeAvailable(p.id)) return false
    const searchable = [p.name, p.categoryLabel, p.difficulty, p.evidenceStrength,
      ...p.feelings,
      ...FEELING_OPTIONS.filter(option => p.feelings.includes(option.value)).map(option => option.label),
      ...GOAL_OPTIONS.filter(option => p.goals.includes(option.value)).map(option => option.label),
    ].join(" ").toLowerCase()
    return terms.every(term => searchable.includes(term))
  })
  return <section className="px-6 pb-10 pt-6" aria-label="Practice library">
    <button onClick={onBack} aria-label="Go back" className="flex h-10 w-10 items-center justify-center rounded-full"><ArrowLeft className="h-5 w-5" /></button>
    <h1 className="mt-5 text-3xl font-semibold">All practices</h1>
    <p className="mt-3 text-sm text-muted-foreground">Find a familiar practice, or explore something new.</p>
    <label className="mt-6 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 focus-within:ring-2 focus-within:ring-ring">
      <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="sr-only">Search practices</span>
      <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Name, feeling, or goal" className="min-w-0 w-full bg-transparent text-base outline-none" />
    </label>
    <ul className="mt-5 divide-y divide-border">
      {practices.map(p => {
        const available = isEligible(p, profile, Infinity)
        return <li key={p.id}>
          <button disabled={!available} onClick={() => onOpen(p.id)} className="flex w-full items-center gap-3 py-4 text-left disabled:opacity-60">
            <span className={`rounded-2xl p-3 ${accentBg[p.accent]}`}><PracticeIcon name={p.icon} className="h-5 w-5" /></span>
            <span><span className="block font-medium">{p.name}</span><span className="mt-1 block text-xs text-muted-foreground">{p.durations[0]} min · {p.categoryLabel}</span>
              {!available && <span className="mt-1 block text-xs">{p.religiousOnly && !profile.religiousOptIn ? "Enable spiritual practices in your preferences" : "Excluded by your preferences or past feedback"}</span>}
            </span>
          </button>
        </li>
      })}
    </ul>
    {practices.length === 0 && <p role="status" className="mt-8 text-sm">No practices found. Try another name, feeling, or goal.</p>}
  </section>
}

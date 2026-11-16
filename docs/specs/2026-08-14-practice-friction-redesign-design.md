# Practice — Friction Redesign

**Date:** 2026-08-14
**Status:** Approved design, pending implementation plan
**Scope:** Entry flow, profile model, recommendation engine, catalog expansion, results UI

## Problem

The app takes 11 screens to produce a single recommendation, and the
recommendation it produces is repetitive and occasionally unsafe in its
duration handling.

Measured against the current code:

- **Onboarding is 6 required steps** (`components/practice/onboarding-screen.tsx`),
  followed by a **5-step check-in on every single session**
  (`components/practice/finder-screen.tsx`). First run costs 11 screens
  before any value is delivered; every later run costs 5.
- **A question is asked twice.** Onboarding's `length` and the check-in's
  `time` capture the same fact.
- **Required questions carry trivial weight.** `place` is required to
  continue but contributes `+3`. `experience` moves the score by 1–2
  points. `comfort` contributes `+1.5`.
- **Safety and preference share one number line.** Hard exclusions are
  `score -= 100`, filtered by `score > -50`. Constraints are expressed in
  the same units as preferences, so the guarantee is numeric coincidence
  rather than logic.
- **No diversity guard.** Five breathwork practices exist and the top three
  may all be breathwork. The committed `results.png` screenshot shows Box
  Breathing and 4-7-8 Breathing ranked 1 and 2 — same category, same
  duration.
- **History is recorded and never read.** `RecentEntry` is persisted but
  never influences ranking, so results do not change between sessions.
- **Duration can silently exceed the stated budget.** `chosenDuration`
  falls back to `Math.min(...practice.durations)` when nothing fits,
  handing the user a longer practice than the time they reported having.
- **Evidence strength is below the noise floor.** The `+1` / `+0.5` nudge
  is smaller than several preference weights, so an explicitly
  evidence-informed product barely ranks on evidence.
- **The catalog is thin and lopsided.** 16 practices, of which 4 are paced
  breathing variants; visualization, movement, gratitude, and prayer have
  one each.

## Decisions

| # | Decision | Rationale |
|---|---|---|
| 1 | One question, then results | The product's value is answering "what should I do right now"; 11 screens contradicts it |
| 2 | Safety is one optional affordance on that screen | Preserves safety routing without an upfront gate |
| 3 | Eligibility booleans → normalized fit → diversity selection | Separates guarantees from preferences; makes both testable |
| 4 | Catalog to ~33, filling thin categories | Diversity enforcement is only as good as the category breadth behind it |
| 5 | No runtime LLM or ML | See "Architecture decision: no runtime inference" |
| 6 | Restructure layout, keep the visual language | The palette and typography are the app's strongest asset; the layout is not |

## Architecture decision: no runtime inference

Ranking, safety, and personalization remain fully on-device and
deterministic. This is recorded explicitly so it is not relitigated.

- **Offline-first is an existing product promise.** `README.md` states the
  app requires no account, cloud database, or external API. Ranking inputs
  include `anxiety`, `panic`, `trauma`, and `low-mood`. Transmitting those
  is a materially different privacy product requiring a different consent
  story.
- **Latency contradicts the goal.** Deterministic ranking over ~33 items is
  sub-millisecond. A network call is 1–3s plus spinner plus failure
  states — the largest possible regression against a redesign whose
  purpose is immediacy.
- **Safety must be auditable.** `panic && breathHolds → ineligible` is a
  boolean that can be unit-tested and inspected. "The model usually avoids
  this" is not a safety guarantee.
- **The problem is too small.** ~33 items and ~5 signals is a constrained
  lookup, not a ranking problem. There is also no training data and no
  users, so any learned model faces a permanent cold start.

The current engine is not deficient because it is rule-based. It is
deficient because the rules are wrong. Correcting the rules delivers the
full desired outcome.

LLM assistance during *authoring* of catalog content is permitted; it
creates no runtime dependency. A future opt-in reflection-summary feature
is out of scope and, if built, must never feed ranking or safety.

## Flow

**Current:** welcome → onboarding (6) → home → check-in (5) → results →
detail → session → finish

**Proposed:** `now` (1 tap) → results → detail → session → finish

Refinement moves *after* the first recommendation rather than gating it.

### Disposition of the removed questions

- **`place`** — removed as a question. Contributed `+3` while being
  required. The `places` field remains on `Practice`, unused by ranking
  until a future feature needs it.
- **`time`** — no longer asked. Defaults to the learned typical length, or
  5 minutes when unknown. Adjustable via a chip on the results screen that
  re-ranks in place.
- **`goal`** — derived from `feeling`, overridable via a chip on results.

Derivation table:

| Feeling | Derived goal |
|---|---|
| anxious | stress-relief |
| overwhelmed | stress-relief |
| restless | stress-relief |
| sad | emotional-balance |
| lonely | emotional-balance |
| unmotivated | energy |
| calm | reflection |
| focused | focus |

**Known risk:** `goal` is weighted 0.25. If the derivation is wrong and
users do not touch the override chip, ranking quality degrades invisibly.
Accepted deliberately to save a screen. Mitigation: the override chip is
visible on the results screen rather than hidden behind a menu.

## Profile model

`OnboardingData` becomes `Profile`. Every field is optional; the app is
fully functional with an empty profile.

```ts
interface Profile {
  version: 2
  considerations: string[]   // optional safety sheet
  limitations: string[]      // optional safety sheet
  religiousOptIn: boolean    // default false
  affinity: Record<Category, number>  // learned, 0..1
  completions: number        // learned
  typicalLength?: number     // learned
}
```

**Removed as questions:**

- `experience` — cost a screen, moved score by 1–2 points. Inferred from
  `completions`: `<3` new, `3–15` some, `>15` experienced.
- `preferredLength` — duplicated `time`. Now learned as the median of
  completed durations.
- `comfort` — replaced by `affinity`, learned from actual completions
  rather than stated preference.
- `religious` — not asked. `religiousOnly` practices are excluded until
  `religiousOptIn` is explicitly set, which is the correct default when
  nothing is known.

**Learned value definitions** (fixed formulas so they are testable):

- `affinity[c] = min(1, completionsInCategory(c) / 5)`
- `typicalLength = median(completedDurations)`, undefined below 3 completions

### Migration

`lib/persistence.ts` already stores the v1 `OnboardingData` shape on real
devices. A versioned migration is required; a silent type change will
corrupt existing installs.

v1 → v2:

- `considerations`, `limitations` — carried across unchanged
- `religious === "spiritual"` → `religiousOptIn: true`, otherwise `false`
- `comfort[]` → seeds `affinity[c] = 0.4` for each listed category
- `experience`, `preferredLength` — dropped
- Unrecognized or unparseable stored data → fresh default profile, never a
  crash

## Recommendation engine

Extracted to a new `lib/recommend.ts`. `lib/practice-data.ts` is 864 lines
holding both the catalog and the scoring logic; it is reduced to catalog
and types only.

Three stages, each independently testable.

### Stage 1 — eligibility (boolean, non-overridable)

```
panic        && breathHolds       → ineligible
trauma       && traumaSensitive   → ineligible
mobility     && needsMovement     → ineligible
religiousOnly && !religiousOptIn  → ineligible
no duration <= timeBudget         → ineligible
```

Safety leaves the numeric space entirely. No preference weight can
resurrect a gated practice, which is the defect in the current `-100` /
`> -50` construction.

The final rule replaces the `chosenDuration` fallback: a practice with no
duration fitting the budget is excluded rather than silently overrunning.

### Stage 2 — fit (normalized 0..1)

Named exported constants, summing to 1.0:

```
FEELING_MATCH  0.30
GOAL_MATCH     0.25
ACUTE_BONUS    0.20   // acuteFeeling && time <= 5 && acuteCalming
                      // acuteFeeling = anxious | overwhelmed
EVIDENCE       0.10   // Strong 1.0, Moderate 0.6, Emerging 0.3,
                      // Mixed 0.3, Traditional 0.1
AFFINITY       0.10
GENTLENESS     0.05   // inferred-beginner && difficulty === "Gentle"
```

Evidence now materially affects ranking at 10% rather than sitting below
the noise floor.

The existing acute-distress rule (extended-exhale breathwork outperforms
meditation for acute calming, per the Balban 2023 basis already cited in
the code) is preserved as `ACUTE_BONUS`. The corresponding
`meditation → -2` penalty is dropped; boosting the better option is
sufficient and avoids penalizing a whole category.

### Stage 3 — selection

- **Recency decay**, read from the currently-unused `RecentEntry` history,
  applied to fit: `×0.4` if completed within 24h, `×0.7` within 3 days,
  `×1.0` otherwise.
- **Greedy diversity:** highest fit overall, then highest fit from an
  unused category, then highest from a third unused category. Repeats are
  permitted only when fewer than 3 categories have eligible practices.
- **Deterministic tiebreak** by `practice.id`, so ordering is stable and
  tests are not flaky.

Every returned recommendation carries its own `reason`. The current
results screen shows a reason only on the hero card, leaving the two
alternates unexplained.

## Catalog

Expand from 16 to ~33, prioritizing breadth over depth because diversity
selection draws across categories.

| Category | Now | Target |
|---|---|---|
| breathwork | 4 | 5 |
| meditation | 5 | 6 |
| relaxation | 2 | 4 |
| journaling | 2 | 4 |
| visualization | 1 | 4 |
| movement | 1 | 4 |
| gratitude | 1 | 3 |
| prayer | 1 | 3 |

### Evidence integrity

`Practice` carries `evidenceStrength`, `evidence`, and `keyReferences`.
Citations will not be fabricated for new entries.

This is enforced mechanically rather than by convention: a catalog
invariant test asserts that every practice marked `Strong` or `Moderate`
has at least one entry in `keyReferences`. New practices lacking a
verifiable citation ship as `Traditional`. The test is what prevents
fabricated evidence from entering the catalog, now or later.

## UI

Retain: palette, serif display type, card language, motion vocabulary.

Change:

- **New `now-screen.tsx`** absorbing the home screen and the first
  check-in step. The current home screen performs no function beyond a
  button, and its subtitle advertises the friction ("In a few gentle
  questions"). Anchored layout replacing content floated in vertical
  center.
- **Delete `finder-screen.tsx`** — the 5-step check-in.
- **`results-screen.tsx`:** three cards, each with its own reason and an
  evidence badge; time and goal refine chips that re-rank in place.
- **Optional safety sheet** reachable from a quiet link on `now`, not a
  blocking step.

## Testing

- **Eligibility:** one test per constraint, asserting both directions.
- **Fit:** weights sum to 1.0; monotonicity in each component.
- **Selection:** never three of one category when three categories are
  available; recency demotes a recently-completed practice; output is
  deterministic across runs.
- **Catalog invariants:** the citation rule above; every category meets its
  target count; `durations` non-empty for every practice.
- **Migration:** v1 fixture migrates to a valid v2 profile; corrupt input
  yields defaults without throwing.
- **E2E:** one tap from cold start to visible recommendations.

**Existing tests require rewriting, not extension.** `app/page.test.tsx`,
`lib/persistence.test.ts`, and `e2e/mvp-flow.spec.ts` encode the
11-screen flow and the `OnboardingData` shape. All 27 current tests pass
today; the plan must keep the suite green at each step rather than
leaving it broken mid-migration.

## Risks

1. **Derived `goal` may mismatch intent.** Weighted 0.25 and no longer
   asked. Mitigated by a visible override chip on results.
2. **Migration is the only change that can break existing installs.**
   Everything else is additive or replaceable. Requires fixture-based
   tests against the real v1 shape.
3. **Diversity enforcement is weakest where the catalog is thinnest.**
   Catalog expansion must land alongside the selection change, not after
   it, or early results will feel worse than today's.

## Out of scope

- Runtime LLM or ML of any kind
- Opt-in reflection summaries
- Accounts, sync, cloud storage
- Play Store publication, signing, permanent application ID
- Legal and clinical review of policy copy (tracked separately in README)

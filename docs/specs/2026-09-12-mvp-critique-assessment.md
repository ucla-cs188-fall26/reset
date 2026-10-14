# Pre-launch critique assessment

Date: 2026-09-12. Scope: small corrections to the shipped one-tap flow. No new screens, storage schema, backend, or ranking weights.

| Critique | Decision | Code evidence and rationale |
| --- | --- | --- |
| 1. Discarded note | Fix now by removing the field | `FinishScreen` held note state but `completeSession` accepted only a rating. Saving it alone would still leave no retrieval or deletion path. Remove the false invitation until a real journal is justified. Preserve ratings; allow skipping without creating an outcome. |
| 2. Brand/name | Human decision before release | “Practice” is already the displayed name, so “no name” overstates it. Placeholder identity is real: `capacitor.config.ts` and `android/app/build.gradle` use `com.example.practice`; native Java package and launcher artwork also need coordinated changes after a name/ID is chosen. No technical naming blocker and no reason to choose one unilaterally. Release signing remains unconfigured. |
| 3. Reason to return | Defer new retention features | Outcomes already affect fit, retirement, and “helpful before” reasons. The README incorrectly listed personalization as future work. `handleFinish` deduplicates recent entries by practice, and `deriveLearned` derives completion count/affinity from that bounded list. It is a shortcut list, not longitudinal history; do not build streaks or mood charts on it. Validate usefulness with early testers before adding history storage, reminders, or routines. |
| 4. Invisible exploration | Small copy fix now | `selectWithExploration` deliberately offers a different category and suppresses exploration in acute moments. “Explore a different kind of practice” explains the choice. Keep evidence visible as well; the old ternary replaced it with the exploration pill. No new carousel or onboarding explanation. |
| 5. Narrow search | Fix now | Match words across existing name, category, feeling/goal labels, difficulty and evidence strength. No extra filters or scoring system. Keep blocked matches disabled and parked guides absent. This is lexical discovery, not semantic search or a promise of clinical fit. |
| 6. Trust on results | Partly mitigated; small fix now, broader work later | Ordinary cards already showed difficulty, evidence and a distinct reason. The inferred goal affected ranking but no goal chip was selected because `page.tsx` passed only the explicit override. Pass `deriveGoal(answers)` so the assumption is visible and editable. Restore evidence on exploration cards. Keep detailed citations/disclosures in detail; moving every caution onto every result would swamp the decision. |

## Additional findings

- Recent shortcuts bypassed current eligibility: a previously completed practice could be opened after preferences or repeated negative feedback excluded it elsewhere. Filter the recent shortcuts through `isEligible`, and check eligibility again in the shared open handler. Stored history remains intact.
- Rating was mandatory despite the nullable completion callback. A visible Skip reflection action now returns `null`; completion is retained, but outcome learning receives no fabricated rating.
- README still described onboarding, seven screens and future personalization; privacy copy claimed five recent entries. Updated these factual descriptions to match the current implementation. This does not replace release policy review.
- `profile.completions` is derived from deduplicated recents, so it counts distinct retained practices, not lifetime sessions. This also limits experience/rotation learning. Correcting it deserves a separate session-history decision and migration tests, not a hidden change inside UI cleanup.
- Persistence deliberately swallows write failures. No new private writing is collected while the app lacks a durable-save status and retrieval contract. A future journal must handle these explicitly.
- `buildReason` still contains a broad “faster than meditation” research claim for acute breathing recommendations. This review did not validate clinical literature; evidence/caution copy still needs the pre-release content review already tracked in README. No new medical claims were introduced.

## Validation

Unit/component coverage checks rating vs skip, absence of discarded writing, multiword need search, disabled and parked matches, exploration evidence, selected inferred goal and restricted recents. Mobile browser coverage exercises skip through reload, actual local persistence, search and the existing one-tap/accessibility flow. Existing migration and ranking tests remain in place.

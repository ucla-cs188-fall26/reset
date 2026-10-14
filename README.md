# Practice

Practice is a quiet decision-support app that helps someone choose a fitting contemplative practice for the moment they are in. A one-tap feeling check-in supplies a starting goal and time budget, both adjustable on the results screen. The app then recommends up to three evidence-informed options and guides the selected session.

The Android MVP is offline-first. Optional preferences, recent completions, and outcome ratings stay on the device; the app does not require an account, cloud database, or external API.

## Product flow

Now (one feeling tap) → recommendations → practice details → guided session → optional rating

Browse all practices is also available directly from Now. Search matches names, categories, feelings, goals, difficulty, and evidence labels. Parked practices stay hidden.

The catalog currently includes breathwork, meditation, relaxation, visualization, movement, journaling, gratitude, and prayer. The catalog lives in `lib/practice-data.ts`; recommendation and eligibility rules live in `lib/recommend.ts`.

## Safety

Practice is a general wellness tool, not medical care, diagnosis, therapy, or crisis support. Recommendations are designed to avoid practices that may be unsuitable for considerations disclosed in the optional preferences sheet, but they cannot account for every person or situation.

Policy and safety copy in this repository is a product draft and must receive appropriate legal and clinical review before public release.

## Development

Requirements:

- Node.js 22
- npm 10+
- Android Studio, its bundled Java 21 runtime, and an Android SDK for native builds

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
```

## Android

The native shell uses Capacitor and embeds the Next.js static export.

```bash
npm run android:sync
npm run android:open
```

To create a debug APK:

```bash
npm run android:build
```

The temporary application ID is `com.example.practice`. Replace it with a permanent reverse-domain ID before creating a Play Console listing or signing a release. Store signing, final policy approval, and Play Console publication are intentionally outside this repository.

The generated launcher artwork is also a development placeholder. The existing v0/Next icons are not appropriate final branding; replace the Android adaptive icon and Play Store artwork before release.

## Architecture

- `app/` — Next.js routes, metadata, and legal/safety pages
- `components/practice/` — the product flow and shared UI
- `lib/practice-data.ts` — practice catalog
- `lib/recommend.ts` — deterministic ranking, eligibility, and outcome learning
- `lib/persistence.ts` — versioned on-device preferences
- `lib/session-clock.ts` — deadline-based session timing
- `android/` — generated Capacitor Android project

## Current scope and deferred work

Ratings already influence ranking and can retire repeatedly unhelpful practices. Recent entries retain the latest completion for up to 20 distinct practices; this is not a full session history. Reflection has an optional rating and no note field. There is no journal storage or retrieval UI.

Full history, mood trends, favorites, routines, and additional media remain candidates for later validation, not release promises. Body Scan and Yoga Nidra are parked after visual/voice review, alongside the other parked guides.

See [the pre-launch critique assessment](docs/specs/2026-09-12-mvp-critique-assessment.md) for the latest decisions and remaining limitations.

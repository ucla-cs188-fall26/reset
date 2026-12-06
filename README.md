# RESET

RESET recommends a short wellness practice (breathwork, meditation, movement, reflection) for how you feel right now, and adapts its suggestions to how each practice actually worked for you.

The iOS bundle ID is `com.sahilpuranik.reset`. The Android application ID is still the placeholder `com.example.practice` until a Play Store ID is chosen.

## Prerequisites

- Node.js 22 (see `.nvmrc`) and npm 10+. The Capacitor CLI refuses older versions.
- For the iOS build only: Xcode 26 or later (App Store uploads require the iOS 26 SDK)
- For the Android build only: Android Studio with its bundled Java 21 runtime and an Android SDK (compile/target SDK 36, min SDK 24)

No account, API key, backend, or environment variables are required. All data stays on the device.

## Install and run

```bash
git clone https://github.com/sahilpuranik/Reset.git
cd Reset
npm install
npm run dev
```

Open http://localhost:3000. The app is laid out for a phone. In Chrome DevTools, device mode with a phone preset (for example Pixel 7) matches what the end-to-end tests use.

To run the production static export instead:

```bash
npm run build
npm start          # serves ./out on http://localhost:3000
```

## Mobile behavior

Safety preferences, recent practices, favorites, and ratings are saved on the device and restored on launch. The current flow has no onboarding gate. Android packages the static app and its assets, so core practices work without a network connection. A browser tab can continue a loaded session offline, but reopening the website offline is not supported.

The layout respects safe-area insets on all four sides. Buttons suppress accidental text selection; reading text remains selectable and pinch zoom remains available.

For device acceptance testing, sync and install the Android build, enable airplane mode before launching, complete and rate a practice, then force-close and reopen. Confirm the recent practice and safety preferences remain. Check portrait and landscape layouts with a display cutout and larger system text.

## Tests and checks

```bash
npm test             # Vitest unit and component tests
npm run test:e2e     # Playwright end-to-end tests (mobile Chromium; builds and serves the app itself)
npm run typecheck    # TypeScript
npm run lint         # ESLint
```

The first time you run end-to-end tests, install the browser with `npx playwright install chromium`. If port 3000 is busy, use `PLAYWRIGHT_PORT=3123 npm run test:e2e`.

## Walk through the core scenario

1. **Now screen.** Under "How are you right now?", tap one of the eight feelings (Anxiety, Frustration, Loneliness, Overwhelm, Guilt, Boredom, Resentment, Insecurity). Optional: tap "Something to hold in mind?" first to set safety considerations, such as "Panic or air hunger", "Trauma sensitivity", or "Limited mobility". These permanently exclude practices that are unsuitable.
2. **Results screen.** You see up to three suggestions, each from a different category. Use the chips to change the time (2, 5, 10, or 20+ minutes) or the goal; the list re-ranks in place. Outside brief anxiety and overwhelm sessions, one card is labelled "Explore a different kind of practice". "Try different suggestions" swaps that discovery pick.
3. **Practice detail.** Open a card to see what the practice is, why it may help, its evidence level, and when to choose something else. Tap **Begin**.
4. **Guided session.** Follow the breathing pacer, timed visual guide, or step cards. You can pause, go to the previous step, or end early.
5. **Finish screen.** Answer "How did that feel?" with Much worse, No change, Better, or Much better, then tap **Done**. "Skip reflection" records the completion without a rating.
6. **Repeat.** Back on the Now screen the practice appears under "Recently". Choose the same feeling again. A practice done in the last 24 hours ranks lower, a practice you rated well shows "You found this helpful before.", and a practice rated "Much worse" twice in a row stops appearing.

"Browse all practices" on the Now screen opens the searchable library of every available practice. The star on a practice's detail screen adds it to "Favorites" on the Now screen; a favorite that safety settings or ratings later exclude stays listed but greyed out and cannot be started.

To reset the app to a first-run state in the browser, clear the site's local storage (key `practice.app-state`).

## iOS

The iOS shell is a Capacitor project in `ios/` (Swift Package Manager, iPhone only).

```bash
npm run ios:sync     # build the web app and copy it into ios/
npm run ios:open     # open in Xcode
```

App Store submission materials (listing text, privacy answers, review notes, screenshots, hostable privacy and support pages, and the remaining checklist) are in [`docs/app-store/`](docs/app-store/README.md). Regenerate store screenshots with `npm run store:screenshots`, and the app icon and launch image with `scripts/render-ios-art.sh`.

## Android

The native shell uses Capacitor and embeds the Next.js static export.

```bash
npm run android:sync     # build the web app and copy it into android/
npm run android:open     # open in Android Studio
npm run android:build    # lint, unit-test, and assemble a debug APK
```

Store signing, the permanent application ID, final launcher artwork, and store listing are not yet in this repository.

## Architecture

- `app/` – Next.js route (`page.tsx` holds the screen state machine) plus privacy, safety, and terms pages
- `components/practice/` – screens: Now, Results, Library, Detail, guided session, Finish, Safety sheet
- `lib/practice-data.ts` – practice catalog (39 authored, 6 currently parked and hidden)
- `lib/recommend.ts` – recommendation engine: hard eligibility gates, then weighted fit, recency decay, category diversity, and one discovery slot
- `lib/favorites.ts` – favorite toggling and the eligibility check that keeps excluded favorites from starting
- `lib/persistence.ts` – versioned on-device state (Capacitor Preferences on Android, localStorage on web)
- `docs/specs/` – design specs and decision records

## Safety

RESET is a general wellness tool. It is not medical care, diagnosis, therapy, or crisis support. Safety and policy copy in this repository is a draft and needs legal and clinical review before public release.

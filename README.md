# RESET

![RESET logo](public/reset-logo.png)

RESET recommends a short wellness practice (breathwork, meditation, movement, reflection) for how you feel right now, and adapts its suggestions to how each practice actually worked for you. You can also browse and search the full library and star favorites for one-tap access.

No account, API key, backend, or environment variables are required. All data stays on the device.

## Install and run (web — start here)

You need **Node.js 22** and npm 10+. Check with `node -v`; it must print `v22.x`. With nvm, `nvm install 22 && nvm use 22` (the repo's `.nvmrc` pins 22).

```bash
git clone https://github.com/ucla-cs188-fall26/reset.git
cd reset
npm install
npm run dev
```

Open http://localhost:3000. The app is laid out for a phone: in Chrome DevTools, turn on the device toolbar (Cmd+Shift+M on macOS, Ctrl+Shift+M on Windows/Linux) and pick a phone preset such as Pixel 7, which is what the end-to-end tests use.

If port 3000 is already in use, run `npm run dev -- -p 3001` and open http://localhost:3001 instead.

To start over from a first-run state, clear the site's local storage in DevTools (Application → Local storage → key `practice.app-state`) and reload.

## Verify it works

```bash
npm test             # Vitest unit and component tests
npm run test:e2e     # Playwright end-to-end tests (builds and serves the app itself)
```

The first time you run end-to-end tests, install the browser with `npx playwright install chromium`. If port 3000 is busy, use `PLAYWRIGHT_PORT=3123 npm run test:e2e`. `npm run typecheck` and `npm run lint` run TypeScript and ESLint.

## Project website

https://ucla-cs188-fall26.github.io/reset/

The CS 188 project site is a single static page served by GitHub Pages from the `/docs` folder on `main`: `docs/index.html`, with its stylesheet and images in `docs/site/`. It reuses screenshots from `docs/screenshots/` and `docs/app-store/screenshots/`. It needs no build step: open `docs/index.html` in a browser to preview it. To publish, set the repository's Pages source to "Deploy from a branch", `main`, `/docs` (Settings → Pages). `docs/.nojekyll` tells Pages to serve the folder as-is.

## Core usage scenarios

On the Now screen, you can also describe how you feel in the text field above the feeling buttons and select **Find practices** (or press Enter). Common feelings and goals, including tiredness, sadness, sleep, and focus, are matched locally to the existing recommendation engine. This uses phrase matching, not unrestricted natural-language understanding. Unmatched descriptions show a prompt to rephrase; safety preferences still apply. The description is shown with the results and is not added to saved history.

Our persona is **Jake**, a stressed college freshman who has a few minutes between classes and no patience for setup.

### Scenario 1: Start a practice right now

1. **Pick a feeling.** On the Now screen ("How are you right now?"), tap **Anxious**, one of eight feelings.
   *Why it helps Jake:* one tap to suggestions, with no sign-up or questionnaire.
2. **Choose from the results.** "Three things that may help." shows three practices, each from a different category where possible. "Stress relief" is preselected for Anxious; the time (2, 5, 10, 20+ min) and goal chips re-rank the list in place. Tap a card.
   *Why it helps Jake:* a short, varied choice that fits the time he actually has.
3. **Read and begin.** The detail screen gives a one-line setup and a **Begin** button, with the details (what it is, why it helps, evidence, when to choose something else) below. Tap **Begin**.
   *Why it helps Jake:* he can start immediately, and the evidence is there if he wants it.
4. **Do the guided session.** Follow the breathing pacer, timed guide, or step cards. You can pause, and step cards have Previous and Next. Tap **Finish practice** or **End early** when done.
   *Why it helps Jake:* he doesn't have to remember the instructions while stressed.
5. **Rate it.** Answer "How did that feel?" with Much worse, No change, Better, or Much better, then tap **Done**. ("Skip reflection" keeps the completion without a rating.)
   *Why it helps Jake:* one tap tells RESET what actually works for him.
6. **See the next suggestions adapt.** Back on the Now screen, the practice appears under "Recently". Tap **Anxious** again:
   - A practice done in the last 24 hours ranks lower (and somewhat lower for up to 3 days).
   - A practice rated Better or Much better shows "You found this helpful before."
   - Two "Much worse" ratings in a row stop a practice from being recommended (details under "How ratings change suggestions").

   *Why it helps Jake:* suggestions get more personal each time instead of repeating.

### Scenario 2: Make it safe and find my own

1. **Set a safety consideration.** On the Now screen, tap **Something to hold in mind?**, check **Panic or air hunger**, and tap **Done**.
   *Why it helps Jake:* breath-hold practices (Box Breathing, 4-7-8 Breathing, Kapalabhati) are removed everywhere, not just ranked lower.
2. **Browse the library.** Tap **Browse all practices**. Search for `box`: Box Breathing is greyed out with "Excluded by your preferences or past feedback" and can't be opened.
   *Why it helps Jake:* he can see why something is missing instead of wondering.
3. **Search for one he knows.** Search for `cyclic` and tap **Cyclic Sighing**. Search matches names, categories, feelings (e.g. `anxious`), and goals (e.g. `sleep`).
   *Why it helps Jake:* he reaches a familiar practice without going through recommendations.
4. **Favorite it.** Tap the star at the top right of the detail screen (labelled "Add to favorites"). It fills in and becomes "Remove from favorites".
   *Why it helps Jake:* what works for him is saved on his phone with no account.
5. **Start it from the Now screen.** Tap the back arrow twice to return to the Now screen (reload the page to confirm it persists). Under **Favorites**, tap **Cyclic Sighing**, then **Begin**.
   *Why it helps Jake:* next time, his go-to practice is one tap from the first screen.

A favorite that safety settings or ratings later exclude stays in the Favorites list, greyed out with the reason, and cannot be started.

## Features

- **Feeling-first recommendations:** eight feelings, three suggestions with category diversity. Outside brief Anxious/Overwhelmed sessions, one card is labelled "Explore a different kind of practice", and "Try different suggestions" swaps it.
- **Library:** searchable list of every available practice, with excluded ones shown greyed out with the reason.
- **Favorites:** star a practice on its detail screen; favorites appear above "Recently" on the Now screen.
- **Safety gates:** considerations (e.g. panic, trauma sensitivity), limitations (e.g. limited mobility), and an opt-in for spiritual practices. These are hard exclusions, never just lower rankings.
- **Guided sessions:** breathing pacer, timed visual guides, and step cards, with haptics on native builds.
- **On-device memory:** safety preferences, up to 20 recent practices, ratings, which practices you have opened, and favorites are saved on the device (localStorage on the web, Capacitor Preferences on iOS/Android) and restored on launch. Nothing is sent anywhere.

### How ratings change suggestions

Ratings map to 0 (Much worse) through 3 (Much better). Each practice keeps a recency-weighted average in which each new rating counts for half. A practice stops being recommended, and can't be started from the library or Favorites, once it has **at least two ratings and that average falls below 1** ("No change"). In practice:

- **Two "Much worse" ratings in a row** always retire a practice, even one previously rated Much better many times.
- **One "Much worse"** can be enough when the practice's other ratings are low. For example, "No change" then "Much worse" (or the reverse) retires it, while "Better" then "Much worse" does not.

Clearing local storage resets this.

## Optional: native builds

Neither is needed to run or grade the app.

### Android (optional)

Requires Android Studio with its bundled Java 21 runtime and an Android SDK (compile/target SDK 36, min SDK 24). The application ID is still the placeholder `com.example.practice`.

```bash
npm run android:sync     # build the web app and copy it into android/
npm run android:open     # open in Android Studio
npm run android:build    # lint, unit-test, and assemble a debug APK
```

The Android build packages the static app and its assets, so core practices work without a network connection. For device testing, enable airplane mode before launching, complete and rate a practice, then force-close and reopen; the recent practice, favorites, and safety preferences should remain.

### iOS (optional)

Requires Xcode 26 or later. The shell is a Capacitor project in `ios/` (Swift Package Manager, iPhone only, bundle ID `com.sahilpuranik.reset`).

```bash
npm run ios:sync     # build the web app and copy it into ios/
npm run ios:open     # open in Xcode
```

App Store submission materials are in [`docs/app-store/`](docs/app-store/README.md). Regenerate store screenshots with `npm run store:screenshots`.

## Architecture

- `app/`: Next.js route (`page.tsx` holds the screen state machine) plus privacy, safety, and terms pages
- `components/practice/`: screens (Now, Results, Library, Detail, guided session, Finish, Safety sheet)
- `lib/practice-data.ts`: practice catalog, with 45 authored practices. 6 are parked and hidden (`lib/practice-availability.ts`), leaving 39 available, 3 of which are spiritual and appear only after opting in.
- `lib/recommend.ts`: recommendation engine with hard eligibility gates, then weighted fit, recency decay, category diversity, and one discovery slot
- `lib/favorites.ts`: favorite toggling and the eligibility check that keeps excluded favorites from starting
- `lib/persistence.ts`: versioned on-device state (v3, migrating v1 and v2)
- `docs/specs/`: design specs and decision records. `docs/screenshots/`: before/after screenshots.

## Safety

RESET is a general wellness tool. It is not medical care, diagnosis, therapy, or crisis support. Safety and policy copy in this repository is a draft and needs legal and clinical review before public release.

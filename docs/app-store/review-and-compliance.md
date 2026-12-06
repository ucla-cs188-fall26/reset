# Review notes, privacy answers, and compliance (draft)

Each section maps to a screen in App Store Connect. Evidence for each answer is listed so it can be rechecked if the app changes.

## App Review Information → Notes

```
RESET helps people choose and complete a short wellness practice (breathing, meditation, movement, reflection) for how they feel right now.

No sign-in is required. All content (33 practices, guidance text, visuals) is bundled in the app; nothing is loaded from a server, and the app works fully offline.

Native and on-device behavior:
- Recommendations are computed on the device from the user's feeling, available time, safety preferences, and their own ratings of past practices. Ratings change future suggestions and retire practices the user repeatedly rates as unhelpful.
- Preferences, recent practices, favorites, and ratings persist on the device.
- Guided sessions use timed pacing and visual guides rather than web pages.

To try the core flow:
1. On "How are you right now?", tap Overwhelm.
2. Tap "Start practice" on the first suggestion, then Begin.
3. Tap "Finish practice", choose "Much better", then Done.
4. Back on the first screen, the practice now appears under "Recently". Ratings shape later suggestions: a practice rated "Much worse" twice is no longer offered.
Safety options are under "Something to hold in mind?" on the first screen; selecting "Panic or air hunger" removes all breath-hold practices. Links to Safety and urgent help, Privacy, and Terms are in the same sheet.

RESET is a general wellness app. It does not diagnose or treat any condition, does not use HealthKit, and is not a medical device. It collects no data: there are no accounts, analytics, or network requests.
```

Contact: TODO(sahil): first name, last name, phone, email for the reviewer to reach you. No demo account is needed (leave "Sign-in required" unchecked).

## App Privacy ("nutrition label")

Answer: **Data Not Collected.**

Apple defines "collect" as transmitting data off the device. Evidence that RESET transmits nothing:
- The production Content-Security-Policy (`app/layout.tsx`) restricts connections to `'self'`, the app's own bundled files.
- No analytics, ads, crash-reporting, or networking SDKs are in `package.json`.
- Storage is `@capacitor/preferences` (UserDefaults) on the device only.
- Outbound links (988 phone link, findahelpline.com) open outside the app and send no app data.

If any analytics, crash reporting, or sync is added later, this answer and `ios/App/App/PrivacyInfo.xcprivacy` must change first.

## Privacy manifest

`ios/App/App/PrivacyInfo.xcprivacy` declares no tracking, no collected data, and UserDefaults access with reason CA92.1 (data used only by this app), which covers `@capacitor/preferences`. Capacitor's own frameworks ship their manifests. TODO(sahil): after archiving, open Xcode Organizer → the archive → Generate Privacy Report, and confirm it lists only these.

## Regulated medical device declaration

App Information → App Store Regulations & Permits → Declare Regulated Medical Device. Required because the category is Health & Fitness. Answer: **No.** RESET is not FDA-cleared, not in the FDA device database, not UK-registered, and provides general wellness content only. Needs the Account Holder or Admin role.

## Age rating questionnaire

Apple computes the rating from these answers. Facts to answer from (TODO(sahil): match each to the exact live question wording):
- Violence, sexual content, profanity, horror, drugs, alcohol, tobacco, gambling, contests: none.
- Medical or treatment information, and health or wellness topics: present but **infrequent and educational**. The app gives general wellness guidance and evidence summaries, and mentions emotional states such as anxiety and guilt. It gives no diagnosis, dosage, or treatment advice. Answering "frequent" would also trigger the medical device declaration above, which is already answered.
- User-generated content, messaging, social feeds, sharing: none.
- Unrestricted web access or an in-app browser: no. External links open Safari or the Phone app.
- Location sharing, dating, purchases, ads: none.
- Parental controls or age assurance: none.

## Export compliance

`ITSAppUsesNonExemptEncryption` is set to NO in `Info.plist`: the app makes no network connections and implements no cryptography. App Store Connect will not ask on each build.

## Content rights

App Store Connect asks whether the app contains third-party content. TODO(sahil), before answering:
- `public/audio/yoga-nidra.m4a` (about 2.6 MB) is bundled even though Yoga Nidra is parked. Its script is adapted from Satvic Yoga's practice. Either remove the file from the build or confirm you have permission to use the adaptation.
- Confirm the origin and rights of the comic guides in `public/guides/`.
- Practice texts and evidence summaries are the team's own writing, citing public sources.

## EU Digital Services Act trader status

App Store Connect requires a trader or non-trader declaration before the app can be offered in the EU. A free app from an individual with no commercial activity is usually non-trader. TODO(sahil): decide, or exclude EU storefronts for the first release.

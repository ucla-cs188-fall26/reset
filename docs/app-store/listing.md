# App Store listing (draft)

Paste into App Store Connect → your app → iOS App → version 1.0, and App Information. Character limits are Apple's.

| Field | Draft | Limit |
| --- | --- | --- |
| Name | RESET: Calm, Breathe, Reflect | 30 (29 used) |
| Subtitle | Short practices for right now | 30 (29 used) |
| Primary category | Health & Fitness | |
| Secondary category | Lifestyle (optional) | |
| Price | Free — TODO(sahil): confirm | |
| Copyright | TODO(sahil): e.g. "2026 Sahil Puranik" or the team's names | |
| Support URL | TODO(sahil): public URL of `site/support.html` once hosted | required |
| Marketing URL | leave blank | optional |
| Privacy Policy URL | TODO(sahil): public URL of `site/privacy.html` once hosted | required |

If "RESET: Calm, Breathe, Reflect" is taken, App Store Connect will refuse it when you create the app. Fallbacks: "RESET – Breathe and Reflect", "RESET Wellness Practices". The home-screen name stays "RESET" (Info.plist) regardless.

## Promotional text (170)

When stress builds, tap how you feel and get three short practices that fit the moment. Rate how it went, and RESET learns what actually helps you.

## Keywords (100, comma-separated, no spaces)

```
breathing,breathwork,meditation,stress,anxiety,overwhelm,mindfulness,journaling,relaxation,gratitude
```

Words already in the name and subtitle (calm, breathe, reflect, practices) are deliberately left out; Apple indexes those already.

## Description (4000)

```
Knowing that breathwork or meditation can help is the easy part. Finding the one that works for you usually takes the trial and adjustment a teacher would guide. RESET does that part with you.

TAP HOW YOU FEEL
Choose from eight states: anxiety, frustration, loneliness, overwhelm, guilt, boredom, resentment, or insecurity. RESET suggests three short practices of different kinds, each with a plain explanation of why it may help and how strong the evidence is.

PRACTICES THAT FIT YOUR TIME
Pick 2, 5, 10, or 20+ minutes and the suggestions adjust. Practices include paced breathing, meditation, relaxation, visualization, gentle movement, journaling prompts, gratitude, and optional prayer practices.

IT LEARNS WHAT HELPS YOU
After each practice, say how you feel: much worse, no change, better, or much better. Practices that help you move up, and ones that repeatedly don't are no longer offered. Most of the time one suggestion is something you haven't tried yet, so you keep discovering what works.

SAFETY FIRST
Tell RESET what to keep in mind, such as panic with breath holds, trauma sensitivity, or limited mobility, and unsuitable practices are never suggested. Short sessions for anxiety or overwhelm stick to familiar, settling options.

PRIVATE BY DESIGN
No account. No ads. No tracking. Everything RESET learns stays on your iPhone, and it works fully offline.

RESET is a general wellness tool. It is not medical care, therapy, or a crisis service. If you are in crisis, call or text 988 in the US and Canada, or your local emergency number.
```

Claims check: every feature named above exists in the build. No language says RESET treats, cures, or diagnoses anything.

## What's New (version 1.0)

Not shown for a first version.

## Screenshots

`screenshots/` holds five 1320×2868 PNGs (6.9" iPhone, the size Apple requires; smaller iPhones scale from it). Regenerate with `npm run store:screenshots`. They are rendered from the web build in Chromium at iPhone size; TODO(sahil): compare against the iOS Simulator once Xcode is installed, and retake there with `xcrun simctl io booted screenshot` if anything differs (fonts, safe-area spacing). No iPad screenshots are needed because the app is iPhone-only.

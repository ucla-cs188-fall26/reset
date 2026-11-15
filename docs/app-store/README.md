# App Store submission kit

Everything for RESET's first iOS submission that can live in the repo.

| File | What it is |
| --- | --- |
| [listing.md](listing.md) | Name, subtitle, promotional text, keywords, description, category, URLs |
| [review-and-compliance.md](review-and-compliance.md) | Review notes, App Privacy answers, privacy manifest, medical-device declaration, age rating, export compliance, content rights, EU trader status |
| [screenshots/](screenshots/) | Five 1320×2868 screenshots (6.9" iPhone). Regenerate: `npm run store:screenshots` |
| [site/privacy.html](site/privacy.html), [site/support.html](site/support.html) | Standalone pages to host for the required Privacy Policy and Support URLs |

Search the repo for `TODO(sahil)` to find every value that still needs you.

## Already done in the repo

- iOS Capacitor project, bundle ID `com.sahilpuranik.reset`, display name RESET, iPhone only
- `PrivacyInfo.xcprivacy`: no tracking, no collected data, UserDefaults reason CA92.1
- `ITSAppUsesNonExemptEncryption = NO`, arm64 device capability
- Placeholder icon and launch image in the app palette (no Capacitor branding)
- Privacy, Terms, and Safety pages finalized and linked inside the app (guideline 5.1.1(i))
- Safe-area layout for notched iPhones (`viewport-fit=cover`)

## Remaining checklist, in order

**Before Xcode**
1. Pick a monitored contact email. Set it in `lib/app-info.ts` (`CONTACT_EMAIL`) and in both `site/*.html` files.
2. Host `site/privacy.html` and `site/support.html` at public URLs. The repo is private, so use any static host, for example a small public GitHub Pages repo, Netlify Drop, or Google Sites.
3. Resolve the content-rights items in `review-and-compliance.md` (bundled Yoga Nidra audio, comic guides).
4. Enroll in the Apple Developer Program if not already (individual, US$99 per year). Approval can take a day or more.

**In Xcode**

5. `sudo xcode-select -s /Applications/Xcode.app`, open Xcode once, and install the iOS platform and a simulator when prompted.
6. Use Node 22 (`nvm use`), then `npm run ios:sync && npm run ios:open`.
7. Target App → Signing & Capabilities: choose your team and keep "Automatically manage signing". Confirm the bundle ID is `com.sahilpuranik.reset`.
8. Run on an iPhone simulator (a Pro Max, to match the screenshots). Check:
   - Nothing sits under the Dynamic Island or home indicator, and there is no extra blank strip at the top or bottom.
   - "Something to hold in mind?" → Safety, Privacy, and Terms each open, and "← Back to RESET" returns to the first screen.
   - Completing and rating a practice, then force-quitting and relaunching, keeps it under "Recently".
   - The icon and launch screen show RESET art, not the Capacitor logo.
9. Run once on a physical iPhone. Check that the 988 link opens the Phone app and findahelpline.com opens in Safari.
10. If simulator screens differ from `screenshots/`, retake them (`xcrun simctl io booted screenshot`).
11. Product → Archive (destination "Any iOS Device"). In Organizer: Generate Privacy Report, then Distribute App → App Store Connect → Upload. Increase the build number (`CURRENT_PROJECT_VERSION`) for every new upload.

**In App Store Connect**

12. Apps → + → New App: iOS, name from `listing.md`, English (U.S.), bundle ID `com.sahilpuranik.reset`, SKU such as `reset-ios`.
13. App Information: categories, content rights, age rating questionnaire, regulated medical device (No), EU trader status.
14. App Privacy: Data Not Collected, then Publish.
15. Pricing and Availability: Free, choose countries.
16. TestFlight: add your team as internal testers and run through the core scenario on real phones.
17. Version 1.0 page: screenshots, promotional text, description, keywords, support URL, copyright, the build, App Review contact, and notes.
18. Add for Review → Submit. A first review typically takes one to a few days. If rejected, reply in Resolution Center and quote the relevant part of the review notes.

import { LegalPage } from "@/components/legal-page"

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Your check-ins stay on your device."
      intro="Practice is designed to work without an account, advertising profile, or cloud database."
    >
      <section>
        <h2 className="text-xl font-semibold">What is stored</h2>
        <p className="mt-3">
          The app stores optional preferences, the latest completion for up to 20 distinct practices, and outcome
          ratings on your device. Ratings help tailor future suggestions.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">What is not stored</h2>
        <p className="mt-3">
          The app does not offer a private journal or post-session note field. The MVP does not create an account,
          upload wellness information, sell personal data, or use third-party advertising.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p className="mt-3">
          Uninstalling the app clears its on-device data. A future release may add an in-app reset control before
          public launch. If cloud features are introduced later, this policy and the Play data-safety disclosure must
          be updated before those features are enabled.
        </p>
      </section>
    </LegalPage>
  )
}

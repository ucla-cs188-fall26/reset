import { LegalPage } from "@/components/legal-page"

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Your check-ins stay on your device."
      intro="RESET works without an account, and nothing you enter in it leaves your phone."
    >
      <section>
        <h2 className="text-xl font-semibold">What RESET keeps, on your device only</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Anything you choose under “Something to hold in mind?”, such as considerations to avoid and whether to include prayer practices.</li>
          <li>The most recent completion of up to 20 practices: which practice, how long, and when.</li>
          <li>The ratings you give after a practice, and which practices you have opened.</li>
          <li>The practices you mark as favorites.</li>
        </ul>
        <p className="mt-3">
          RESET uses this information to choose which practices to suggest to you next, and to show your favorites and
          recent practices on the first screen. The feeling you tap on the first screen is used for that moment’s
          suggestions and is not saved.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">What RESET does not do</h2>
        <p className="mt-3">
          RESET has no accounts, servers, analytics, advertising, or tracking. It does not send your information to us
          or to anyone else, and it does not read data from Apple Health or other apps. Links to outside services, such
          as a crisis line, open separately and share nothing from RESET.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Removing your data</h2>
        <p className="mt-3">
          Deleting the app removes everything it has stored. As with any app, a backup of your phone may include this
          information until that backup is deleted.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Changes</h2>
        <p className="mt-3">
          If a future version ever needs to send information off your device, this policy will be updated before that
          version is released, and the change will be described in the app.
        </p>
      </section>
    </LegalPage>
  )
}

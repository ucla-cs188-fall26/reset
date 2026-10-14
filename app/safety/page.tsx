import { LegalPage } from "@/components/legal-page"

export default function SafetyPage() {
  return (
    <LegalPage
      eyebrow="Safety"
      title="Pause when a practice does not feel safe."
      intro="A wellness exercise should not be pushed through pain, panic, dissociation, or worsening distress."
    >
      <section>
        <h2 className="text-xl font-semibold">If you need urgent help</h2>
        <p className="mt-3">
          Practice is not a crisis service. If you may harm yourself or someone else, call your local emergency
          number now. In the United States and Canada, call or text{" "}
          <a className="font-medium text-primary underline underline-offset-4" href="tel:988">988</a>. Elsewhere,
          use{" "}
          <a
            className="font-medium text-primary underline underline-offset-4"
            href="https://findahelpline.com"
            target="_blank"
            rel="noreferrer"
          >
            Find A Helpline
          </a>{" "}
          to locate a verified local service.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Breathing practices</h2>
        <p className="mt-3">
          Keep breathing gentle and comfortable. Skip breath holds if they create air hunger, dizziness, or panic.
          Return to normal breathing and seek medical advice for persistent symptoms.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Trauma-sensitive choices</h2>
        <p className="mt-3">
          Eyes-open grounding, contact with the room, and movement can feel safer than prolonged inward attention.
          You remain in control: shorten, change, or stop any practice at any time.
        </p>
      </section>
    </LegalPage>
  )
}

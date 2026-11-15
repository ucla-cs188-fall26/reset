import { LegalPage } from "@/components/legal-page"

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="General wellness guidance, used at your discretion."
      intro="These terms explain what RESET is for and where its limits are."
    >
      <section>
        <h2 className="text-xl font-semibold">Not medical care</h2>
        <p className="mt-3">
          RESET provides general educational and wellness information. It does not diagnose, treat, cure, or
          prevent any condition and is not a substitute for a qualified medical or mental-health professional.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Use with care</h2>
        <p className="mt-3">
          Stop a practice if it causes pain, dizziness, panic, dissociation, or significant distress. Do not use
          breathing, movement, or attention exercises where reduced awareness could create danger, such as while driving.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">How suggestions are made</h2>
        <p className="mt-3">
          Suggestions are based on the selections and ratings you provide and a limited, evidence-informed set of rules.
          A suggestion may not be suitable or effective for every person.
        </p>
      </section>
    </LegalPage>
  )
}

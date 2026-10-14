import { LegalPage } from "@/components/legal-page"

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="General wellness guidance, used at your discretion."
      intro="These MVP terms explain the intended limits of Practice. They require legal review before a public release."
    >
      <section>
        <h2 className="text-xl font-semibold">Wellness, not healthcare</h2>
        <p className="mt-3">
          Practice provides general educational and wellness information. It does not diagnose, treat, cure, or
          prevent any condition and is not a substitute for a qualified medical or mental-health professional.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Use safely</h2>
        <p className="mt-3">
          Stop a practice if it causes pain, dizziness, panic, dissociation, or significant distress. Do not use
          breathing, movement, or attention exercises where reduced awareness could create danger.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold">No guarantee of outcome</h2>
        <p className="mt-3">
          Recommendations are based on the selections you provide and a limited evidence-informed ruleset. A
          recommendation may not be suitable or effective for every person.
        </p>
      </section>
    </LegalPage>
  )
}

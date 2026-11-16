import { describe, expect, it } from "vitest"
import { FEELING_OPTIONS, PRACTICES, type Category } from "./practice-data"

/**
 * Category targets from the friction-redesign spec. Diversity selection can
 * only offer three distinct categories if the catalog carries the breadth,
 * so these counts are a functional requirement rather than a style choice.
 */
const CATEGORY_TARGETS: Record<Category, number> = {
  breathwork: 10,
  meditation: 7,
  relaxation: 4,
  journaling: 10,
  visualization: 4,
  movement: 4,
  gratitude: 3,
  prayer: 3,
}

describe("catalog shape", () => {
  it("has the expected total", () => {
    const expected = Object.values(CATEGORY_TARGETS).reduce((a, b) => a + b, 0)
    expect(PRACTICES).toHaveLength(expected)
  })

  it("has unique ids", () => {
    const ids = PRACTICES.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it("meets the per-category target", () => {
    for (const [category, target] of Object.entries(CATEGORY_TARGETS)) {
      const count = PRACTICES.filter((p) => p.category === category).length
      expect(count, `category ${category}`).toBe(target)
    }
  })

  it("offers at least three categories at every supported duration", () => {
    for (const budget of [2, 5, 10, 20]) {
      const categories = new Set(
        PRACTICES.filter((p) => p.durations.some((d) => d <= budget) && !p.religiousOnly).map(
          (p) => p.category,
        ),
      )
      expect(categories.size, `budget ${budget}`).toBeGreaterThanOrEqual(3)
    }
  })
})

describe("evidence integrity", () => {
  /**
   * Guards the spec's rule that citations are never fabricated: anything
   * claiming Strong or Moderate evidence must name at least one reference.
   * Practices without a verifiable study ship as Traditional or Emerging.
   */
  it("backs every Strong or Moderate claim with a reference", () => {
    for (const practice of PRACTICES) {
      if (practice.evidenceStrength === "Strong" || practice.evidenceStrength === "Moderate") {
        expect(practice.keyReferences.length, `${practice.id} (${practice.evidenceStrength})`).toBeGreaterThan(0)
      }
    }
  })

  it("gives every practice a non-empty evidence note", () => {
    for (const practice of PRACTICES) {
      expect(practice.evidence.trim().length, practice.id).toBeGreaterThan(0)
    }
  })
})

describe("per-practice invariants", () => {
  it("has usable durations", () => {
    for (const practice of PRACTICES) {
      expect(practice.durations.length, practice.id).toBeGreaterThan(0)
      expect(practice.durations.every((d) => d > 0), practice.id).toBe(true)
      const sorted = [...practice.durations].sort((a, b) => a - b)
      expect(practice.durations, practice.id).toEqual(sorted)
    }
  })

  it("has content on every screen a user can reach", () => {
    for (const practice of PRACTICES) {
      expect(practice.name.length, practice.id).toBeGreaterThan(0)
      expect(practice.tagline.length, practice.id).toBeGreaterThan(0)
      expect(practice.whatIsIt.length, practice.id).toBeGreaterThan(0)
      expect(practice.whyItHelps.length, practice.id).toBeGreaterThan(0)
      expect(practice.howTo.length, practice.id).toBeGreaterThanOrEqual(3)
      expect(practice.benefits.length, practice.id).toBeGreaterThan(0)
      expect(practice.whenNotTo.length, practice.id).toBeGreaterThan(0)
    }
  })

  it("has goal coverage and only known feeling tags", () => {
    for (const practice of PRACTICES) {
      expect(practice.feelings.every(feeling => FEELING_OPTIONS.some(option => option.value === feeling)), practice.id).toBe(true)
      expect(practice.goals.length, practice.id).toBeGreaterThan(0)
    }
  })

  it("keeps religious practices confined to the prayer category", () => {
    for (const practice of PRACTICES) {
      if (practice.religiousOnly) expect(practice.category, practice.id).toBe("prayer")
    }
  })

  it("marks every prayer practice as religious so the opt-in gate covers them", () => {
    for (const practice of PRACTICES) {
      if (practice.category === "prayer") expect(practice.religiousOnly, practice.id).toBe(true)
    }
  })
})

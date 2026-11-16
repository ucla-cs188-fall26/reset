import { describe, expect, it } from "vitest"
import { PRACTICES } from "./practice-data"
import {
  ACUTE_FEELINGS,
  DEFAULT_TIME,
  GOAL_BY_FEELING,
  WEIGHTS,
  affinityFrom,
  careNote,
  createProfile,
  deriveGoal,
  fittingDuration,
  fit,
  inferredExperience,
  isEligible,
  UNTRIED_PRIOR,
  isRetired,
  personalFit,
  recencyFactor,
  recommend,
  recordOutcome,
  rotationKey,
  selectDiverse,
  timeBudgetFor,
  typicalLengthFrom,
} from "./recommend"
import type { Category, Practice, RecentEntry } from "./practice-data"

const NOW = Date.parse("2026-08-14T12:00:00.000Z")

function makePractice(overrides: Partial<Practice> & { id: string }): Practice {
  return {
    name: overrides.id,
    category: "breathwork",
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "blue",
    difficulty: "Gentle",
    durations: [5],
    tagline: "A tagline.",
    whatIsIt: "",
    howTo: [],
    whyItHelps: "",
    evidenceStrength: "Traditional",
    evidence: "",
    keyReferences: [],
    whenNotTo: [],
    benefits: [],
    feelings: [],
    goals: [],
    places: [],
    ...overrides,
  }
}

function makeRecent(practiceId: string, ageMs: number): RecentEntry {
  return {
    id: `${practiceId}-x`,
    practiceId,
    name: practiceId,
    categoryLabel: "Breathwork",
    icon: "wind",
    accent: "blue",
    duration: 5,
    completedAt: new Date(NOW - ageMs).toISOString(),
  }
}

describe("weights", () => {
  it("sum to exactly 1", () => {
    const total = Object.values(WEIGHTS).reduce((a, b) => a + b, 0)
    expect(total).toBeCloseTo(1, 10)
  })
})

describe("frustrated recommendations", () => {
  it("defaults to emotional balance and still permits an explicit focus goal", () => {
    expect(deriveGoal({ feeling: "frustrated" })).toBe("emotional-balance")
    expect(deriveGoal({ feeling: "frustrated", goal: "focus" })).toBe("focus")
  })

  it("rewards frustration matches rather than inheriting the old focused matches", () => {
    const profile = createProfile()
    const matched = makePractice({ id: "matched", feelings: ["frustrated"] })
    const other = makePractice({ id: "other" })
    expect(fit(matched, { feeling: "frustrated" }, profile, 5)
      - fit(other, { feeling: "frustrated" }, profile, 5)).toBeCloseTo(WEIGHTS.FEELING_MATCH * 0.65)
    expect(PRACTICES.find(p => p.id === "self-compassion-break")!.feelings).toContain("frustrated")
    expect(PRACTICES.find(p => p.id === "open-awareness")!.feelings).not.toContain("frustrated")
  })

  it("offers three distinct options at short and default durations", () => {
    for (const time of [2, 5]) {
      const results = recommend({ feeling: "frustrated", time }, createProfile(), [], NOW)
      expect(results).toHaveLength(3)
      expect(new Set(results.map(r => r.practice.id)).size).toBe(3)
      expect(results.every(r => r.duration <= time && !r.practice.religiousOnly)).toBe(true)
    }
  })
})

describe("eligibility", () => {
  it("excludes breath-hold practices when panic is flagged", () => {
    const practice = makePractice({ id: "hold", breathHolds: true })
    expect(isEligible(practice, createProfile({ considerations: ["panic"] }), 5)).toBe(false)
    expect(isEligible(practice, createProfile(), 5)).toBe(true)
  })

  it("excludes trauma-sensitive practices when trauma is flagged", () => {
    const practice = makePractice({ id: "open", traumaSensitive: true })
    expect(isEligible(practice, createProfile({ considerations: ["trauma"] }), 5)).toBe(false)
    expect(isEligible(practice, createProfile(), 5)).toBe(true)
  })

  it("excludes movement practices when mobility is limited", () => {
    const practice = makePractice({ id: "walk", needsMovement: true })
    expect(isEligible(practice, createProfile({ limitations: ["mobility"] }), 5)).toBe(false)
    expect(isEligible(practice, createProfile(), 5)).toBe(true)
  })

  it("excludes religious practices until explicitly opted in", () => {
    const practice = makePractice({ id: "prayer", religiousOnly: true })
    expect(isEligible(practice, createProfile(), 5)).toBe(false)
    expect(isEligible(practice, createProfile({ religiousOptIn: true }), 5)).toBe(true)
  })

  it("excludes practices with no duration inside the time budget", () => {
    const practice = makePractice({ id: "long", durations: [20, 30] })
    expect(isEligible(practice, createProfile(), 5)).toBe(false)
    expect(isEligible(practice, createProfile(), 20)).toBe(true)
  })

  it("never returns a duration longer than the budget", () => {
    const practice = makePractice({ id: "multi", durations: [2, 5, 10, 20] })
    expect(fittingDuration(practice, 10)).toBe(10)
    expect(fittingDuration(practice, 7)).toBe(5)
    expect(fittingDuration(practice, 2)).toBe(2)
  })

  it("keeps every recommended practice inside the budget end to end", () => {
    const catalog = [
      makePractice({ id: "a", durations: [2, 20] }),
      makePractice({ id: "b", category: "meditation", durations: [30] }),
      makePractice({ id: "c", category: "movement", durations: [5] }),
    ]
    const results = recommend({ feeling: "anxious", time: 5 }, createProfile(), [], NOW, catalog)
    expect(results.length).toBeGreaterThan(0)
    for (const result of results) {
      expect(result.duration).toBeLessThanOrEqual(5)
    }
    expect(results.map((r) => r.practice.id)).not.toContain("b")
  })
})

describe("diversity selection", () => {
  it("offers distinct categories when relevant alternatives exist", () => {
    const catalog = [
      makePractice({ id: "b1", category: "breathwork", feelings: ["anxious"] }),
      makePractice({ id: "b2", category: "breathwork", feelings: ["anxious"] }),
      makePractice({ id: "b3", category: "breathwork", feelings: ["anxious"] }),
      makePractice({ id: "m1", category: "meditation", feelings: ["anxious"] }),
      makePractice({ id: "g1", category: "gratitude", feelings: ["anxious"] }),
    ]
    const results = recommend({ feeling: "anxious" }, createProfile(), [], NOW, catalog)
    const categories = results.map((r) => r.practice.category)
    expect(new Set(categories).size).toBe(categories.length)
  })

  it("falls back to repeating categories only when distinct ones run out", () => {
    const scored = [
      { practice: makePractice({ id: "b1" }), score: 0.9 },
      { practice: makePractice({ id: "b2" }), score: 0.8 },
      { practice: makePractice({ id: "b3" }), score: 0.7 },
    ]
    const picked = selectDiverse(scored, 3)
    expect(picked.map((p) => p.practice.id)).toEqual(["b1", "b2", "b3"])
  })

  it("prefers a lower-scoring practice from a fresh category over a repeat", () => {
    const scored = [
      { practice: makePractice({ id: "b1", category: "breathwork" }), score: 0.9 },
      { practice: makePractice({ id: "b2", category: "breathwork" }), score: 0.8 },
      { practice: makePractice({ id: "m1", category: "meditation", feelings: ["anxious"] }), score: 0.1 },
    ]
    const picked = selectDiverse(scored, 2)
    expect(picked.map((p) => p.practice.id)).toEqual(["b1", "m1"])
  })

  it("is deterministic when scores tie", () => {
    const scored = [
      { practice: makePractice({ id: "zebra", category: "meditation" }), score: 0.5 },
      { practice: makePractice({ id: "alpha", category: "movement" }), score: 0.5 },
    ]
    expect(selectDiverse(scored, 2).map((p) => p.practice.id)).toEqual(["alpha", "zebra"])
    expect(selectDiverse([...scored].reverse(), 2).map((p) => p.practice.id)).toEqual(["alpha", "zebra"])
  })
})

describe("recency", () => {
  it("decays a practice completed in the last day the most", () => {
    expect(recencyFactor("a", [makeRecent("a", 2 * 60 * 60 * 1000)], NOW)).toBe(0.4)
  })

  it("decays a practice completed within three days less", () => {
    expect(recencyFactor("a", [makeRecent("a", 2 * 24 * 60 * 60 * 1000)], NOW)).toBe(0.7)
  })

  it("does not decay an older practice", () => {
    expect(recencyFactor("a", [makeRecent("a", 10 * 24 * 60 * 60 * 1000)], NOW)).toBe(1)
  })

  it("demotes a recently completed practice below an equal alternative", () => {
    const catalog = [
      makePractice({ id: "fresh", category: "meditation", feelings: ["anxious"] }),
      makePractice({ id: "stale", category: "breathwork", feelings: ["anxious"] }),
    ]
    // Which one wins the tie is decided by rotation, not spelling — so
    // take whatever ranks first, then verify recency knocks it down.
    const withoutHistory = recommend({ feeling: "anxious" }, createProfile(), [], NOW, catalog)
    const winner = withoutHistory[0].practice.id

    const withHistory = recommend(
      { feeling: "anxious" },
      createProfile(),
      [makeRecent(winner, 60 * 60 * 1000)],
      NOW,
      catalog,
    )
    expect(withHistory[0].practice.id).not.toBe(winner)
  })
})

describe("goal derivation", () => {
  it("covers every feeling", () => {
    for (const feeling of Object.keys(GOAL_BY_FEELING)) {
      expect(GOAL_BY_FEELING[feeling as keyof typeof GOAL_BY_FEELING]).toBeTruthy()
    }
  })

  it("derives a goal from feeling", () => {
    expect(deriveGoal({ feeling: "anxious" })).toBe("stress-relief")
    expect(deriveGoal({ feeling: "boredom" })).toBe("energy")
  })

  it("lets an explicit goal override the derivation", () => {
    expect(deriveGoal({ feeling: "anxious", goal: "creativity" })).toBe("creativity")
  })

  it("returns undefined with no feeling", () => {
    expect(deriveGoal({})).toBeUndefined()
  })
})

describe("acute routing", () => {
  it("prefers acute-calming breathwork for an acute feeling in little time", () => {
    const catalog = [
      makePractice({
        id: "sigh",
        category: "breathwork",
        feelings: ["anxious"],
        goals: ["stress-relief"],
        acuteCalming: true,
      }),
      makePractice({
        id: "sit",
        category: "meditation",
        feelings: ["anxious"],
        goals: ["stress-relief"],
      }),
    ]
    const results = recommend({ feeling: "anxious", time: 5 }, createProfile(), [], NOW, catalog)
    expect(results[0].practice.id).toBe("sigh")
    expect(results[0].reason).toContain("steady breathing pattern")
  })

  it("drops the acute bonus once there is more time", () => {
    const catalog = [
      makePractice({
        id: "sigh",
        category: "breathwork",
        feelings: ["anxious"],
        acuteCalming: true,
      }),
      makePractice({
        id: "sit",
        category: "meditation",
        feelings: ["anxious"],
        goals: ["stress-relief"],
        durations: [5, 20],
      }),
    ]
    const results = recommend({ feeling: "anxious", time: 20 }, createProfile(), [], NOW, catalog)
    expect(results[0].practice.id).toBe("sit")
  })

  it("treats only anxious and overwhelmed as acute", () => {
    expect(ACUTE_FEELINGS).toEqual(["anxious", "overwhelmed"])
  })
})

describe("learned profile values", () => {
  it("infers experience from completion count", () => {
    expect(inferredExperience(0)).toBe("new")
    expect(inferredExperience(2)).toBe("new")
    expect(inferredExperience(3)).toBe("some")
    expect(inferredExperience(15)).toBe("some")
    expect(inferredExperience(16)).toBe("experienced")
  })

  it("returns no typical length below three completions", () => {
    expect(typicalLengthFrom([makeRecent("a", 0), makeRecent("b", 0)])).toBeUndefined()
  })

  it("takes the median completed duration", () => {
    const recents = [
      { ...makeRecent("a", 0), duration: 2 },
      { ...makeRecent("b", 0), duration: 10 },
      { ...makeRecent("c", 0), duration: 5 },
    ]
    expect(typicalLengthFrom(recents)).toBe(5)
  })

  it("builds affinity from completion history, saturating at five", () => {
    const categoryOf = (id: string): Category | undefined =>
      id.startsWith("b") ? "breathwork" : "meditation"
    const recents = Array.from({ length: 7 }, (_, i) => makeRecent(`b${i}`, 0))
    expect(affinityFrom(recents, categoryOf).breathwork).toBe(1)
    expect(affinityFrom([makeRecent("b1", 0)], categoryOf).breathwork).toBeCloseTo(0.2)
  })
})

describe("time budget", () => {
  it("extends the same top three with unique eligible alternatives", () => {
    const profile = createProfile({ considerations: ["panic"] })
    const answers = { feeling: "overwhelmed" as const, time: 5 }
    const top = recommend(answers, profile, [], 1000)
    const all = recommend(answers, profile, [], 1000, PRACTICES, true)
    expect(all.slice(0, 3)).toEqual(top)
    expect(all.length).toBeGreaterThan(3)
    expect(new Set(all.map(rec => rec.practice.id)).size).toBe(all.length)
    expect(all.every(rec => !rec.practice.breathHolds && rec.duration <= 5)).toBe(true)
  })

  it("keeps recommendations available after learning from early finishes", () => {
    const profile = createProfile({ typicalLength: 1 })
    expect(timeBudgetFor({}, profile)).toBe(2)
    for (const feeling of ["overwhelmed", "lonely"] as const) {
      expect(recommend({ feeling }, profile, [], Date.now())).toHaveLength(3)
    }
    expect(timeBudgetFor({ time: 1 }, profile)).toBe(1)
    expect(recommend({ time: 1 }, profile, [], Date.now())).toHaveLength(0)
  })

  it("prefers the explicit answer, then the learned length, then the default", () => {
    expect(timeBudgetFor({ time: 10 }, createProfile({ typicalLength: 20 }))).toBe(10)
    expect(timeBudgetFor({}, createProfile({ typicalLength: 20 }))).toBe(20)
    expect(timeBudgetFor({}, createProfile())).toBe(DEFAULT_TIME)
  })
})

describe("care note", () => {
  it("surfaces CBT-I guidance for ongoing sleep trouble", () => {
    const note = careNote({ goal: "sleep" }, createProfile({ considerations: ["sleep"] }))
    expect(note).toContain("CBT-I")
  })

  it("surfaces support guidance for persistent low mood", () => {
    const note = careNote({ feeling: "guilt" }, createProfile({ considerations: ["low-mood"] }))
    expect(note).toContain("alongside proper support")
  })

  it("stays silent when nothing applies", () => {
    expect(careNote({ feeling: "insecurity" }, createProfile())).toBeNull()
  })
})

describe("cold start", () => {
  it("returns three safe, diverse recommendations with an empty profile", () => {
    const results = recommend({ feeling: "anxious" }, createProfile(), [], NOW)
    expect(results).toHaveLength(3)
    expect(new Set(results.map((r) => r.practice.category)).size).toBe(3)
    for (const result of results) {
      expect(result.practice.religiousOnly).not.toBe(true)
      expect(result.reason.length).toBeGreaterThan(0)
      expect(result.duration).toBeLessThanOrEqual(DEFAULT_TIME)
    }
  })
})

describe("outcome learning", () => {
  it("starts every untried practice at a neutral prior", () => {
    expect(personalFit(createProfile(), "anything")).toBe(UNTRIED_PRIOR)
  })

  it("raises personal fit for what helped and lowers it for what did not", () => {
    const helped = recordOutcome(createProfile(), "a", 3)
    const hurt = recordOutcome(createProfile(), "a", 0)
    expect(personalFit(helped, "a")).toBe(1)
    expect(personalFit(hurt, "a")).toBe(0)
    expect(personalFit(helped, "a")).toBeGreaterThan(UNTRIED_PRIOR)
    expect(personalFit(hurt, "a")).toBeLessThan(UNTRIED_PRIOR)
  })

  it("averages repeated ratings rather than replacing them", () => {
    let p = recordOutcome(createProfile(), "a", 3)
    p = recordOutcome(p, "a", 0)
    expect(personalFit(p, "a")).toBeCloseTo(0.5)
  })

  it("promotes a practice the person rated well above an otherwise equal one", () => {
    const catalog = [
      makePractice({ id: "loved", category: "meditation", feelings: ["guilt"] }),
      makePractice({ id: "meh", category: "breathwork", feelings: ["guilt"] }),
    ]
    const profile = recordOutcome(recordOutcome(createProfile(), "loved", 3), "loved", 3)
    const results = recommend({ feeling: "guilt" }, profile, [], NOW, catalog)
    expect(results[0].practice.id).toBe("loved")
  })

  it("retires a practice that repeatedly made things worse", () => {
    const practice = makePractice({ id: "bad" })
    let profile = recordOutcome(createProfile(), "bad", 0)
    // one bad session is not enough to retire it
    expect(isEligible(practice, profile, 5)).toBe(true)
    profile = recordOutcome(profile, "bad", 0)
    expect(isRetired(profile, "bad")).toBe(true)
    expect(isEligible(practice, profile, 5)).toBe(false)
  })
})

describe("exploration", () => {
  const catalog = [
    makePractice({ id: "known-a", category: "breathwork", feelings: ["insecurity"] }),
    makePractice({ id: "known-b", category: "meditation", feelings: ["insecurity"] }),
    makePractice({ id: "novel", category: "gratitude", feelings: ["insecurity"] }),
  ]

  it("spends the third slot on something never tried", () => {
    let profile = recordOutcome(createProfile(), "known-a", 3)
    profile = recordOutcome(profile, "known-b", 3)
    const results = recommend({ feeling: "insecurity", time: 10 }, profile, [], NOW, catalog)
    const explored = results.filter((r) => r.explore)
    expect(explored).toHaveLength(1)
    expect(explored[0].practice.id).toBe("novel")
  })

  it("never explores during acute distress", () => {
    const acuteCatalog = [
      makePractice({ id: "calming", category: "breathwork", feelings: ["anxious"], acuteCalming: true }),
      makePractice({ id: "other", category: "meditation", feelings: ["anxious"] }),
      makePractice({ id: "untried", category: "gratitude" }),
    ]
    const results = recommend({ feeling: "anxious", time: 5 }, createProfile(), [], NOW, acuteCatalog)
    expect(results.every((r) => !r.explore)).toBe(true)
  })

  it("falls back to a normal pick when nothing new is left", () => {
    let profile = createProfile()
    for (const p of catalog) profile = recordOutcome(profile, p.id, 2)
    const results = recommend({ feeling: "insecurity", time: 10 }, profile, [], NOW, catalog)
    expect(results).toHaveLength(3)
    expect(results.every((r) => !r.explore)).toBe(true)
  })
})

describe("tie rotation", () => {
  it("is deterministic for a given seed", () => {
    expect(rotationKey("box-breathing", 0)).toBe(rotationKey("box-breathing", 0))
  })

  it("changes the winner as sessions accumulate", () => {
    const scored = [
      { practice: makePractice({ id: "one", category: "breathwork" }), score: 0.5 },
      { practice: makePractice({ id: "two", category: "meditation" }), score: 0.5 },
    ]
    const winners = new Set(
      Array.from({ length: 12 }, (_, seed) => selectDiverse(scored, 1, seed)[0].practice.id),
    )
    // Tied practices must not be frozen to one permanent winner.
    expect(winners.size).toBe(2)
  })
})

describe("adaptive discovery", () => {
  it("reaches multiple unfamiliar practices without changing the relevant anchors", () => {
    const profile = createProfile()
    const seen = new Set<string>()
    let anchors: string[] | undefined
    for (let seed = 1; seed <= 300; seed++) {
      const result = recommend({ feeling: "boredom", time: 10 }, profile, [], seed)
      const first = result.slice(0, 2).map(r => r.practice.id)
      anchors ??= first
      expect(first).toEqual(anchors)
      expect(result.filter(r => r.explore)).toHaveLength(1)
      seen.add(result[2].practice.id)
      expect(recommend({ feeling: "boredom", time: 10 }, profile, [], seed)).toEqual(result)
    }
    expect(seen.size).toBeGreaterThan(10)
  })

  it("never lets discovery override constraints across many requests", () => {
    const profile = createProfile({ considerations: ["panic", "trauma"], limitations: ["mobility"] })
    for (let seed = 1; seed <= 200; seed++) {
      const result = recommend({ feeling: "guilt", time: 5 }, profile, [], seed)
      for (const { practice, duration } of result) {
        expect(isEligible(practice, profile, 5)).toBe(true)
        expect(duration).toBeLessThanOrEqual(5)
      }
      expect(new Set(result.map(r => r.practice.id)).size).toBe(result.length)
    }
  })

  it("refresh excludes the previous discovery without treating it as dislike", () => {
    const profile = createProfile()
    const first = recommend({ feeling: "boredom", time: 10 }, profile, [], NOW)
    const next = recommend({ feeling: "boredom", time: 10 }, profile, [], NOW + 1, PRACTICES, false, [first[2].practice.id])
    expect(next[2].practice.id).not.toBe(first[2].practice.id)
    expect(profile.outcomes).toEqual({})
  })

  it("responds to changing outcomes even after a long positive history", () => {
    let profile = createProfile({ outcomes: { a: { n: 100, sum: 300 } } })
    profile = recordOutcome(profile, "a", 0)
    expect(personalFit(profile, "a")).toBeCloseTo(0.5)
    profile = recordOutcome(profile, "a", 0)
    expect(personalFit(profile, "a")).toBeCloseTo(0.25)
    expect(isRetired(profile, "a")).toBe(true)
  })
})

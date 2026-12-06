import { describe, expect, it } from "vitest"
import { PRACTICES } from "./practice-data"
import { createProfile, recordOutcome } from "./recommend"
import { favoriteEntries, toggleFavorite, unavailableReason } from "./favorites"

const MUCH_WORSE = 0
const NO_CHANGE = 1
const MUCH_BETTER = 3
const practice = (id: string) => PRACTICES.find((p) => p.id === id)!
const availability = (favorites: string[], profile = createProfile()) =>
  favoriteEntries(favorites, profile).map(({ practice, available }) => [practice.id, available])

describe("toggleFavorite", () => {
  it("adds newest first and removes on a second toggle", () => {
    const once = toggleFavorite(["cyclic-sighing"], "walking-meditation")
    expect(once).toEqual(["walking-meditation", "cyclic-sighing"])
    expect(toggleFavorite(once, "walking-meditation")).toEqual(["cyclic-sighing"])
  })
})

describe("favorite eligibility", () => {
  it("keeps the stored order and skips ids no longer in the catalog", () => {
    expect(availability(["walking-meditation", "gone", "cyclic-sighing"])).toEqual([
      ["walking-meditation", true],
      ["cyclic-sighing", true],
    ])
  })

  it("marks breath-hold favorites unavailable once panic is set", () => {
    const profile = createProfile({ considerations: ["panic"] })
    expect(availability(["box-breathing", "4-7-8-breathing", "cyclic-sighing"], profile)).toEqual([
      ["box-breathing", false],
      ["4-7-8-breathing", false],
      ["cyclic-sighing", true],
    ])
    expect(unavailableReason(practice("box-breathing"), profile)).toBe("Excluded by your preferences or past feedback")
  })

  it("marks movement favorites unavailable with limited mobility", () => {
    const profile = createProfile({ limitations: ["mobility"] })
    expect(availability(["walking-meditation"], profile)).toEqual([["walking-meditation", false]])
  })

  it("marks a favorite unavailable after two Much worse ratings in a row", () => {
    let profile = recordOutcome(createProfile(), "cyclic-sighing", MUCH_WORSE)
    expect(availability(["cyclic-sighing"], profile)).toEqual([["cyclic-sighing", true]])
    profile = recordOutcome(profile, "cyclic-sighing", MUCH_WORSE)
    expect(availability(["cyclic-sighing"], profile)).toEqual([["cyclic-sighing", false]])
  })

  it("retires even a long-loved favorite after two Much worse ratings in a row", () => {
    let profile = createProfile()
    for (let i = 0; i < 5; i++) profile = recordOutcome(profile, "cyclic-sighing", MUCH_BETTER)
    profile = recordOutcome(profile, "cyclic-sighing", MUCH_WORSE)
    expect(availability(["cyclic-sighing"], profile)).toEqual([["cyclic-sighing", true]])
    profile = recordOutcome(profile, "cyclic-sighing", MUCH_WORSE)
    expect(availability(["cyclic-sighing"], profile)).toEqual([["cyclic-sighing", false]])
  })

  it("can retire after a single Much worse when it follows No change", () => {
    const profile = recordOutcome(recordOutcome(createProfile(), "cyclic-sighing", NO_CHANGE), "cyclic-sighing", MUCH_WORSE)
    expect(availability(["cyclic-sighing"], profile)).toEqual([["cyclic-sighing", false]])
  })

  it("keeps spiritual favorites behind the opt-in", () => {
    const prayer = PRACTICES.find((p) => p.religiousOnly && p.id !== "body-scan")!
    expect(availability([prayer.id])).toEqual([[prayer.id, false]])
    expect(unavailableReason(prayer, createProfile())).toBe("Enable spiritual practices in your preferences")
    expect(availability([prayer.id], createProfile({ religiousOptIn: true }))).toEqual([[prayer.id, true]])
  })

  it("never offers a parked practice", () => {
    expect(availability(["body-scan"])).toEqual([["body-scan", false]])
    expect(unavailableReason(practice("body-scan"), createProfile())).toBe("No longer offered")
  })
})

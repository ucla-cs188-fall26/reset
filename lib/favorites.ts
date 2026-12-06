import { PRACTICES, type Practice } from "./practice-data"
import { isPracticeAvailable } from "./practice-availability"
import { isEligible, type Profile } from "./recommend"

export interface FavoriteEntry {
  practice: Practice
  available: boolean
}

/** Newest first, so a fresh star lands at the top of the Now screen. */
export function toggleFavorite(favorites: string[], practiceId: string): string[] {
  return favorites.includes(practiceId)
    ? favorites.filter((id) => id !== practiceId)
    : [practiceId, ...favorites]
}

/**
 * A star never overrides safety. Favorites stay listed so the person can see
 * why one is missing, but the same hard gates as recommendations decide
 * whether it can be started.
 */
export function favoriteEntries(favorites: string[], profile: Profile): FavoriteEntry[] {
  return favorites.flatMap((id) => {
    const practice = PRACTICES.find((p) => p.id === id)
    return practice ? [{ practice, available: isEligible(practice, profile, Infinity) }] : []
  })
}

/** Why an ineligible practice cannot be started, in the person's terms. */
export function unavailableReason(practice: Practice, profile: Profile): string {
  if (!isPracticeAvailable(practice.id)) return "No longer offered"
  if (practice.religiousOnly && !profile.religiousOptIn) return "Enable spiritual practices in your preferences"
  return "Excluded by your preferences or past feedback"
}

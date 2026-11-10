import { expect, test } from "@playwright/test"
import { PRACTICES } from "../lib/practice-data"
import { createProfile } from "../lib/recommend"

for (const feeling of ["Anxiety", "Frustration", "Loneliness", "Overwhelm", "Guilt", "Boredom", "Resentment", "Insecurity"]) {
  test(`${feeling} still offers practices after three brief sessions`, async ({ page }) => {
    await page.addInitScript(state => localStorage.setItem("practice.app-state", JSON.stringify(state)), {
      version: 2,
      profile: createProfile(),
      recents: PRACTICES.slice(0, 3).map(practice => ({
        id: practice.id,
        practiceId: practice.id,
        name: practice.name,
        categoryLabel: practice.categoryLabel,
        icon: practice.icon,
        accent: practice.accent,
        duration: 1,
        completedAt: new Date().toISOString(),
      })),
    })
    await page.goto("/")
    await page.getByRole("button", { name: feeling, exact: true }).click()
    await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()
    await expect(page.getByRole("listitem")).toHaveCount(3)
    await expect(page.getByRole("button", { name: "2 min", exact: true })).toHaveAttribute("aria-pressed", "true")
  })
}

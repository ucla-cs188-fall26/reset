import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { PRACTICES } from "../lib/practice-data"
import { createProfile } from "../lib/recommend"
import { isPracticeAvailable } from "../lib/practice-availability"

for (const id of ["legs-up-the-wall", "focused-attention", "cyclic-sighing", "body-scan", "walking-meditation", "values-writing", "resonance-breathing", "one-small-step", "connection-step", "repair-with-care", "curiosity-step", "boundary-writing", "balanced-perspective"]) {
  test(`${id} has a usable mobile guide`, async ({ page }, testInfo) => {
    test.skip(!isPracticeAvailable(id), "Practice is parked")
    const practice = PRACTICES.find(p => p.id === id)!
    await page.addInitScript(state => localStorage.setItem("practice.app-state", JSON.stringify(state)), {
      version: 2, profile: createProfile(), recents: [{ id: "preview", practiceId: id, name: practice.name, categoryLabel: practice.categoryLabel, icon: practice.icon, accent: practice.accent, duration: practice.durations[0], completedAt: new Date().toISOString() }],
    })
    await page.goto("/")
    await page.getByRole("region", { name: "Recent practices" }).getByRole("button").click()
    await expect(page.getByRole("button", { name: "Begin", exact: true })).toBeVisible()
    await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== "running"))
    await page.screenshot({ path: testInfo.outputPath("detail.png"), fullPage: true })
    await page.getByRole("button", { name: "Begin", exact: true }).click()
    await expect(page.getByRole("timer")).toBeVisible()
    await page.getByRole("button", { name: "Pause", exact: true }).click()
    await expect(page.getByText("Paused", { exact: true })).toBeVisible()
    await page.screenshot({ path: testInfo.outputPath("session.png"), fullPage: true })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    const scan = await new AxeBuilder({ page }).analyze()
    expect(scan.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([])
    if (["legs-up-the-wall", "focused-attention"].includes(id)) {
      expect(await page.locator("img").evaluateAll(images => images.every(img => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0))).toBe(true)
    }
    await page.emulateMedia({ reducedMotion: "reduce" })
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  })
}

import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { isPracticeAvailable } from "../lib/practice-availability"

async function openPractice(page: import("@playwright/test").Page, name: string) {
  await page.goto("/")
  await page.getByRole("button", { name: "Browse all practices" }).click()
  await page.getByRole("searchbox").fill(name)
  await page.getByRole("region", { name: "Practice library" }).getByRole("listitem").getByRole("button").click()
  await page.getByRole("button", { name: "Begin", exact: true }).click()
}

test("Yoga Nidra plays real bundled narration, pauses, resumes, and ends quietly", async ({ page }, info) => {
  test.skip(!isPracticeAvailable("yoga-nidra"), "Parked pending a future guidance redesign")
  await openPractice(page, "Yoga Nidra")
  await expect(page.getByRole("button", { name: "Pause audio", exact: true })).toBeVisible()
  await expect.poll(() => page.locator("audio").evaluate(a => (a as HTMLAudioElement).currentTime)).toBeGreaterThan(.3)
  const duration = await page.locator("audio").evaluate(a => (a as HTMLAudioElement).duration)
  expect(duration).toBeGreaterThan(999)
  expect(duration).toBeLessThan(1002)
  await page.getByRole("button", { name: "Pause audio", exact: true }).click()
  const paused = await page.locator("audio").evaluate(a => (a as HTMLAudioElement).currentTime)
  await page.waitForTimeout(400)
  expect(await page.locator("audio").evaluate(a => (a as HTMLAudioElement).currentTime)).toBe(paused)
  await page.screenshot({ path: info.outputPath("audio.png"), fullPage: true })
  const scan = await new AxeBuilder({ page }).analyze()
  expect(scan.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([])
  await page.getByRole("button", { name: "Play audio", exact: true }).click()
  await expect.poll(() => page.locator("audio").evaluate(a => (a as HTMLAudioElement).currentTime)).toBeGreaterThan(paused + .2)
  // Exercise a real media end event without waiting sixteen minutes.
  await page.locator("audio").evaluate(a => { (a as HTMLAudioElement).currentTime = (a as HTMLAudioElement).duration - .15 })
  await expect(page.getByRole("heading", { name: "Stay with the rest." })).toBeVisible()
  await expect(page.getByRole("heading", { name: "You showed up." })).toHaveCount(0)
  await page.getByRole("button", { name: "Finish practice", exact: true }).click()
  await expect(page.getByRole("heading", { name: "You showed up." })).toBeVisible()
})

test("body scan light moves continuously, pauses, and respects reduced motion", async ({ page }, info) => {
  test.skip(!isPracticeAvailable("body-scan"), "Parked pending a future guidance redesign")
  await page.clock.install()
  await openPractice(page, "Body Scan")
  const light = page.getByTestId("body-scan-light")
  const start = await light.getAttribute("cy")
  await page.clock.runFor(8_000)
  expect(await light.getAttribute("cy")).not.toBe(start)
  await page.getByRole("button", { name: "Pause", exact: true }).click()
  const paused = await light.getAttribute("cy")
  await page.clock.runFor(12_000)
  expect(await light.getAttribute("cy")).toBe(paused)
  await expect(page.getByRole("button", { name: "Next", exact: true })).toHaveCount(0)
  await page.screenshot({ path: info.outputPath("scan.png"), fullPage: true })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.getByRole("button", { name: "Resume", exact: true }).click()
  const reduced = await light.getAttribute("cy")
  await page.clock.runFor(3_000)
  expect(await light.getAttribute("cy")).toBe(reduced)
})

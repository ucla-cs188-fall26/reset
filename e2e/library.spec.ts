import { expect, test } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

for (const name of ["Kapalabhati", "4-7-8", "Alternate Nostril", "Sheetali", "Ujjayi"]) {
  test(`find and use ${name} without waiting for a recommendation`, async ({ page }, info) => {
    await page.goto("/")
    await page.getByRole("button", { name: "Browse all practices" }).click()
    await page.getByRole("searchbox", { name: "Search practices" }).fill(name)
    await page.getByRole("region", { name: "Practice library" }).getByRole("listitem").getByRole("button").click()
    await page.getByRole("button", { name: "Begin", exact: true }).click()
    await expect(page.getByRole("timer")).toBeVisible()
    await page.getByRole("button", { name: "Pause", exact: true }).click()
    const time = await page.getByRole("timer").textContent()
    await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== "running"))
    await page.screenshot({ path: info.outputPath("guide.png"), fullPage: true })
    await expect(page.getByRole("timer")).toHaveText(time!)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const scan = await new AxeBuilder({ page }).analyze()
    expect(scan.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([])
    await page.getByRole("button", { name: "Leave session" }).click()
    await page.getByRole("button", { name: "Go back" }).click()
    await expect(page.getByRole("heading", { name: "All practices" })).toBeVisible()
  })
}

test("scroll past the top three and open another eligible practice", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Overwhelmed", exact: true }).click()
  await expect(page.getByRole("listitem")).toHaveCount(3)
  const more = page.getByRole("region", { name: "More options" })
  await expect(more.getByRole("button").first()).toBeVisible()
  const name = await more.getByRole("button").first().locator("span.block.font-medium").textContent()
  await more.getByRole("button").first().click()
  await expect(page.getByRole("heading", { name: name!, exact: true })).toBeVisible()
})

test("Ujjayi fog is visible during the exhale", async ({ page }, info) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Browse all practices" }).click()
  await page.getByRole("searchbox").fill("Ujjayi")
  await page.getByRole("region", { name: "Practice library" }).getByRole("listitem").getByRole("button").click()
  await page.clock.install()
  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await page.clock.runFor(5_000)
  await page.getByRole("button", { name: "Pause", exact: true }).click()
  expect(Number(await page.getByTestId("ujjayi-fog").getAttribute("opacity"))).toBeGreaterThan(.7)
  await page.screenshot({ path: info.outputPath("fog.png"), fullPage: true })
})

test("favorite a practice, reload, and open it from the Now screen", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Something to hold in mind?" }).click()
  const sheet = page.getByRole("dialog", { name: "Things to hold in mind" })
  await sheet.getByRole("checkbox", { name: "Panic or air hunger" }).click()
  await sheet.getByRole("button", { name: "Done" }).click()

  await page.getByRole("button", { name: "Browse all practices" }).click()
  await page.getByRole("searchbox", { name: "Search practices" }).fill("Cyclic Sighing")
  await page.getByRole("region", { name: "Practice library" }).getByRole("listitem").getByRole("button").click()
  await page.getByRole("button", { name: "Add to favorites" }).click()
  await expect(page.getByRole("button", { name: "Remove from favorites" })).toBeVisible()
  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem("practice.app-state") ?? "{}").favorites)).toEqual(["cyclic-sighing"])

  await page.reload()
  const favorites = page.getByRole("region", { name: "Favorite practices" })
  await expect(favorites.getByRole("button", { name: /Cyclic Sighing/ })).toBeEnabled()
  await expect(page.getByRole("button", { name: "Update what we hold in mind" })).toBeVisible()
  await favorites.getByRole("button", { name: /Cyclic Sighing/ }).click()
  await expect(page.getByRole("heading", { name: "Cyclic Sighing", exact: true })).toBeVisible()
  await expect(page.getByRole("button", { name: "Remove from favorites" })).toBeVisible()
  const scan = await new AxeBuilder({ page }).analyze()
  expect(scan.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([])
  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await expect(page.getByRole("button", { name: "Finish practice" })).toBeVisible()
})

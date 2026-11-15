import { expect, test } from "@playwright/test"

const OUT = "docs/app-store/screenshots"
const shot = (page: import("@playwright/test").Page, name: string) =>
  page.screenshot({ path: `${OUT}/${name}.png`, animations: "disabled" })

test("core scenario screenshots", async ({ page }) => {
  await page.addInitScript(() => localStorage.clear())
  await page.goto("/")
  await expect(page.getByRole("heading", { name: "How are you right now?" })).toBeVisible()
  await page.waitForTimeout(800)
  await shot(page, "01-check-in")

  await page.getByRole("button", { name: "Boredom", exact: true }).click()
  await expect(page.getByText("Explore a different kind of practice")).toBeVisible()
  await page.waitForTimeout(800)
  await shot(page, "02-suggestions")

  // A paced-breathing practice shows the pacer, which reads better in the store.
  await page.getByRole("button", { name: "Go back" }).click()
  await page.getByRole("button", { name: "Overwhelm", exact: true }).click()
  await page.getByText("Start practice").first().click()
  await expect(page.getByRole("button", { name: "Begin" })).toBeVisible()
  await page.waitForTimeout(800)
  await shot(page, "03-practice-detail")

  await page.getByRole("button", { name: "Begin" }).click()
  await page.waitForTimeout(3500)
  await shot(page, "04-guided-session")

  const finish = page.getByRole("button", { name: /End early|Finish practice/ }).first()
  await finish.click()
  await page.getByRole("button", { name: "Much better" }).click()
  await page.waitForTimeout(500)
  await shot(page, "05-rate-how-it-felt")
})

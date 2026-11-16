import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  // Clear once per test, not on every navigation — a reload must be able to
  // observe what the previous step persisted.
  await page.addInitScript(() => {
    if (!sessionStorage.getItem("e2e-storage-cleared")) {
      localStorage.clear()
      sessionStorage.setItem("e2e-storage-cleared", "true")
    }
  })
  await page.goto("/")
})

test("reaches recommendations in a single tap, with no onboarding gate", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "How are you right now?" })).toBeVisible()

  await page.getByRole("button", { name: "Anxiety", exact: true }).click()

  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()
  await expect(page.getByRole("listitem")).toHaveCount(3)
})

test("offers three different kinds of practice rather than three of the same", async ({ page }) => {
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()

  const cards = page.getByRole("listitem")
  const categories = await cards.evaluateAll((nodes) =>
    nodes.map((node) => node.textContent?.match(/·\s*\w+\s*·\s*([A-Za-z]+)/)?.[1] ?? ""),
  )

  expect(categories.filter(Boolean)).toHaveLength(3)
  expect(new Set(categories).size).toBe(3)
})

test("completes a practice and remembers it locally", async ({ page }) => {
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await page.getByRole("listitem").first().getByRole("button").click()

  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await expect(page.locator('[role="timer"]')).toBeVisible()
  await page.getByRole("button", { name: "Finish practice" }).click()
  await page.getByRole("button", { name: "Better", exact: true }).click()
  await page.getByRole("button", { name: "Done" }).click()

  await expect(page.getByRole("region", { name: "Recent practices" })).toBeVisible()

  await page.reload()
  await expect(page.getByRole("region", { name: "Recent practices" })).toBeVisible()
})

test("refines results in place without leaving the screen", async ({ page }) => {
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()

  await page.getByRole("button", { name: "20+ min" }).click()

  // Still on results — refinement must never send the user back a step.
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()
  await expect(page.getByRole("button", { name: "20+ min" })).toHaveAttribute("aria-pressed", "true")
})

test("keeps prayer practices out of results until the user opts in", async ({ page }) => {
  await page.getByRole("button", { name: "Loneliness", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()
  await expect(page.getByText("Centering Prayer")).toHaveCount(0)
  await expect(page.getByText("Lectio Divina")).toHaveCount(0)
})

test("treats the safety sheet as optional rather than a gate", async ({ page }) => {
  await page.getByRole("button", { name: "Something to hold in mind?" }).click()
  const sheet = page.getByRole("dialog", { name: "Things to hold in mind" })
  await expect(sheet).toBeVisible()

  await sheet.getByRole("checkbox", { name: "Panic or air hunger" }).click()
  await sheet.getByRole("button", { name: "Done" }).click()

  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()

  // Breath-hold practices are gated out for panic, not merely down-ranked.
  await expect(page.getByText("Box Breathing")).toHaveCount(0)
  await expect(page.getByText("4-7-8 Breathing")).toHaveCount(0)
})

test("main flow has no serious accessibility violations", async ({ page }) => {
  const scan = async () => {
    // Screens fade in; scanning mid-animation samples blended colours and
    // reports contrast failures that do not exist once settled.
    await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"))
    const results = await new AxeBuilder({ page }).analyze()
    return results.violations.filter((v) => v.impact === "serious" || v.impact === "critical")
  }

  expect(await scan()).toEqual([])
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Three things that may help." })).toBeVisible()
  expect(await scan()).toEqual([])
})

test("legal and safety pages have no serious accessibility violations", async ({ page }) => {
  for (const route of ["/privacy/", "/terms/", "/safety/"]) {
    await page.goto(route)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    expect(
      results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      ),
    ).toEqual([])
  }
})


test("guidance detail and active practice are accessible", async ({ page }) => {
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await page.getByRole("listitem").first().getByRole("button").click()
  for (const action of ["Begin", "Finish practice"]) {
    await expect(page.getByRole("button", { name: action, exact: true })).toBeVisible()
    await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== "running"))
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([])
    await page.getByRole("button", { name: action, exact: true }).click()
  }
})

test("skipping reflection keeps the completion without recording a rating", async ({ page }) => {
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await expect(page.getByRole("button", { name: "Stress relief", exact: true })).toHaveAttribute("aria-pressed", "true")
  await page.getByRole("listitem").first().getByRole("button").click()
  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await page.getByRole("button", { name: "Finish practice", exact: true }).click()
  await expect(page.getByRole("textbox")).toHaveCount(0)
  await page.getByRole("button", { name: "Skip reflection", exact: true }).click()
  await expect(page.getByRole("region", { name: "Recent practices" })).toBeVisible()
  await expect.poll(() => page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem("practice.app-state") ?? "{}")
    return state.recents?.length
  })).toBe(1)
  await page.reload()
  await expect(page.getByRole("region", { name: "Recent practices" })).toBeVisible()
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("practice.app-state")!))
  expect(state.recents[0].rating).toBeUndefined()
  expect(state.profile.outcomes).toEqual({})
})

test("library searches by need while keeping parked guides hidden", async ({ page }) => {
  await page.getByRole("button", { name: "Browse all practices" }).click()
  await page.getByRole("searchbox").fill("anxious gentle")
  await expect(page.getByRole("button", { name: /Cyclic Sighing/ })).toBeVisible()
  for (const name of ["Yoga Nidra", "Body Scan"]) {
    await page.getByRole("searchbox").fill(name)
    await expect(page.getByRole("listitem")).toHaveCount(0)
  }
})

test("reaches safety, privacy, and terms in-app without a full page load", async ({ page }) => {
  // The iOS shell answers any full load of an extensionless path with the home
  // page, so these pages are only reachable through client-side navigation.
  const documentLoads: string[] = []
  page.on("request", request => {
    if (request.resourceType() === "document") documentLoads.push(request.url())
  })

  for (const [link, heading] of [
    ["Safety and urgent help", "Pause when a practice does not feel safe."],
    ["Privacy", "Your check-ins stay on your device."],
    ["Terms", "General wellness guidance, used at your discretion."],
  ]) {
    await page.getByRole("button", { name: "Something to hold in mind?" }).click()
    await page.getByRole("navigation", { name: "Safety and legal" }).getByRole("link", { name: link, exact: true }).click()
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible()
    await page.getByRole("link", { name: "← Back to RESET" }).click()
    await expect(page.getByRole("heading", { name: "How are you right now?" })).toBeVisible()
  }

  expect(documentLoads).toEqual([])
})

test("remembers preferences and ratings after closing and reopening a tab", async ({ page, context }) => {
  await page.getByRole("button", { name: "Something to hold in mind?" }).click()
  const sheet = page.getByRole("dialog", { name: "Things to hold in mind" })
  await sheet.getByRole("checkbox", { name: "Panic or air hunger" }).click()
  await sheet.getByRole("button", { name: "Done" }).click()
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await page.getByRole("listitem").first().getByRole("button").click()
  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await page.getByRole("button", { name: "Finish practice" }).click()
  await page.getByRole("button", { name: "Better", exact: true }).click()
  await page.getByRole("button", { name: "Done", exact: true }).click()
  await expect.poll(() => page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem("practice.app-state") ?? "{}")
    return state.recents?.[0]?.rating
  })).toBe(2)
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("practice.app-state")!))
  await page.close()
  const reopened = await context.newPage()
  await reopened.goto("/")
  await expect(reopened.getByRole("region", { name: "Recent practices" })).toBeVisible()
  const restored = await reopened.evaluate(() => JSON.parse(localStorage.getItem("practice.app-state")!))
  expect(restored.recents).toEqual(saved.recents)
  expect(restored.profile.outcomes).toEqual(saved.profile.outcomes)
  expect(restored.profile.considerations).toEqual(saved.profile.considerations)
  await reopened.getByRole("button", { name: "Update what we hold in mind" }).click()
  await expect(reopened.getByRole("checkbox", { name: "Panic or air hunger" })).toBeChecked()
})

test("runs a guided practice after losing the connection", async ({ page, context }) => {
  await expect(page.getByRole("heading", { name: "How are you right now?" })).toBeVisible()
  await context.setOffline(true)
  await page.getByRole("button", { name: "Anxiety", exact: true }).click()
  await page.getByRole("listitem").first().getByRole("button").click()
  await page.getByRole("button", { name: "Begin", exact: true }).click()
  await expect(page.locator('[role="timer"]')).toBeVisible()
  await page.getByRole("button", { name: "Finish practice" }).click()
  await page.getByRole("button", { name: "Better", exact: true }).click()
  await page.getByRole("button", { name: "Done", exact: true }).click()
  await expect(page.getByRole("region", { name: "Recent practices" })).toBeVisible()
})

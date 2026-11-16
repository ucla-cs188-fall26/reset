import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import Page from "./page"
import { loadAppState, saveAppState } from "@/lib/persistence"
import { PRACTICES } from "@/lib/practice-data"
import { createProfile } from "@/lib/recommend"

vi.mock("@/lib/persistence", async () => {
  const actual = await vi.importActual<typeof import("@/lib/persistence")>("@/lib/persistence")
  return {
    ...actual,
    loadAppState: vi.fn(),
    saveAppState: vi.fn(),
  }
})

describe("entry flow", () => {
  beforeEach(() => {
    vi.mocked(saveAppState).mockResolvedValue()
    vi.mocked(loadAppState).mockResolvedValue({ profile: createProfile(), recents: [] })
  })

  it("opens directly on the question, with no onboarding gate", async () => {
    render(<Page />)

    expect(await screen.findByRole("heading", { name: /how are you right now/i })).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /get started/i })).not.toBeInTheDocument()
    expect(screen.queryByRole("button", { name: /find a practice/i })).not.toBeInTheDocument()
  })

  it("reaches recommendations in a single tap", async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(await screen.findByRole("button", { name: "Anxiety" }))

    expect(await screen.findByRole("heading", { name: /three things that may help/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Stress relief" })).toHaveAttribute("aria-pressed", "true")
  })

  it("shows three distinct categories with a reason on each", async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(await screen.findByRole("button", { name: "Anxiety" }))
    await screen.findByRole("heading", { name: /three things that may help/i })

    const cards = screen.getAllByRole("listitem")
    expect(cards).toHaveLength(3)
    for (const card of cards) {
      expect(card.textContent?.trim().length ?? 0).toBeGreaterThan(0)
      expect(card.querySelector("h2")).toBeTruthy()
    }
  })

  it("offers Frustrated and opens emotional-balance recommendations", async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(await screen.findByRole("button", { name: "Frustration" }))

    expect(screen.queryByRole("button", { name: "Focused" })).not.toBeInTheDocument()
    expect(await screen.findByRole("heading", { name: /three things that may help/i })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Emotional balance" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
  })

  it("never suggests a prayer practice before the user opts in", async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(await screen.findByRole("button", { name: "Loneliness" }))
    await screen.findByRole("heading", { name: /three things that may help/i })

    expect(screen.queryByText(/Centering Prayer/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Lectio Divina/i)).not.toBeInTheDocument()
  })

  it("lets the user reach the safety sheet without it blocking the flow", async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(await screen.findByRole("button", { name: /something to hold in mind/i }))
    expect(await screen.findByRole("dialog", { name: /things to hold in mind/i })).toBeInTheDocument()
  })
})

it("does not reopen a recent practice excluded by current preferences", async () => {
  const practice = PRACTICES.find(p => p.id === "box-breathing")!
  vi.mocked(loadAppState).mockResolvedValue({
    profile: createProfile({ considerations: ["panic"] }),
    recents: [{ id: "old-box", practiceId: practice.id, name: practice.name,
      categoryLabel: practice.categoryLabel, icon: practice.icon, accent: practice.accent,
      duration: 5, completedAt: new Date().toISOString() }],
  })
  render(<Page />)
  await screen.findByRole("heading", { name: /how are you right now/i })
  expect(screen.queryByRole("button", { name: /Box Breathing/ })).not.toBeInTheDocument()
})


it("refreshes discovery while keeping the relevant anchors", async () => {
  const user = userEvent.setup()
  render(<Page />)
  await user.click(await screen.findByRole("button", { name: "Boredom" }))
  await screen.findByRole("heading", { name: /three things that may help/i })
  const titles = () => screen.getAllByRole("listitem").map(card => card.querySelector("h2")?.textContent)
  const before = titles()
  await user.click(screen.getByRole("button", { name: "Try different suggestions" }))
  const after = titles()
  expect(after.slice(0, 2)).toEqual(before.slice(0, 2))
  expect(after[2]).not.toBe(before[2])
})

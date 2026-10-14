import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { PRACTICES } from "@/lib/practice-data"
import type { Recommendation } from "@/lib/recommend"
import { ResultsScreen } from "./results-screen"

function recommendationsFrom(ids: string[]): Recommendation[] {
  return ids.map((id, i) => {
    const practice = PRACTICES.find((p) => p.id === id)
    if (!practice) throw new Error(`unknown practice ${id}`)
    return { practice, score: 1 - i * 0.1, reason: `Reason for ${practice.name}.`, duration: 5, explore: false }
  })
}

function renderResults(overrides: Partial<Parameters<typeof ResultsScreen>[0]> = {}) {
  const props = {
    recommendations: recommendationsFrom(["cyclic-sighing", "body-scan", "three-good-things"]),
    time: 5,
    onTimeChange: vi.fn(),
    onGoalChange: vi.fn(),
    onOpen: vi.fn(),
    onBack: vi.fn(),
    ...overrides,
  }
  render(<ResultsScreen {...props} />)
  return props
}

describe("ResultsScreen", () => {
  it("gives every recommendation its own reason, not just the first", () => {
    renderResults()

    expect(screen.getByText("Reason for Cyclic Sighing.")).toBeInTheDocument()
    expect(screen.getByText("Reason for Body Scan.")).toBeInTheDocument()
    expect(screen.getByText("Reason for Three Good Things.")).toBeInTheDocument()
  })

  it("surfaces evidence strength on each card", () => {
    renderResults()
    expect(screen.getAllByTitle(/^Evidence: /)).toHaveLength(3)
  })

  it("surfaces a relevant care note without replacing recommendations", () => {
    renderResults({ careNote: "For ongoing sleep trouble, professional support can help." })

    expect(screen.getByText(/professional support can help/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Cyclic Sighing/i })).toBeInTheDocument()
  })

  it("refines time in place rather than sending the user back", async () => {
    const user = userEvent.setup()
    const props = renderResults()

    await user.click(screen.getByRole("button", { name: "20+ min" }))
    expect(props.onTimeChange).toHaveBeenCalledWith(20)
  })

  it("marks the current time budget as selected", () => {
    renderResults({ time: 5 })
    expect(screen.getByRole("button", { name: "5 min" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "20+ min" })).toHaveAttribute("aria-pressed", "false")
  })

  it("opens the practice that was tapped", async () => {
    const user = userEvent.setup()
    const props = renderResults()

    await user.click(screen.getByRole("button", { name: /Body Scan/i }))
    expect(props.onOpen).toHaveBeenCalledWith("body-scan")
  })

  it("offers a way out when nothing fits the constraints", () => {
    renderResults({ recommendations: [] })
    expect(screen.getByText(/nothing fits those limits/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /start over/i })).toBeInTheDocument()
  })
})

it("explains exploration without concealing its evidence strength", () => {
  const recommendations = recommendationsFrom(["cyclic-sighing", "walking-meditation", "three-good-things"])
  recommendations[2].explore = true
  renderResults({ recommendations })
  expect(screen.getByText("Explore a different kind of practice")).toBeInTheDocument()
  expect(screen.getAllByTitle(/^Evidence: /)).toHaveLength(3)
})

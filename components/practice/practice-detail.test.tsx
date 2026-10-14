import { act, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { PRACTICES } from "@/lib/practice-data"
import { PracticeDetail } from "./practice-detail"

function DetailHarness({ id = "cyclic-sighing", onFinish = vi.fn() }: { id?: string; onFinish?: (elapsedSeconds: number) => void }) {
  const [inSession, setInSession] = useState(false)
  return <PracticeDetail practice={PRACTICES.find(p => p.id === id)!} duration={2} inSession={inSession} onSessionChange={setInSession} onBack={vi.fn()} onFinish={onFinish} />
}
function start() {
  fireEvent.click(screen.getByRole("button", { name: "Begin" }))
}
function advance(milliseconds: number) {
  act(() => { vi.advanceTimersByTime(milliseconds) })
}

describe("guided practice session", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"))
  })
  afterEach(() => { vi.useRealTimers() })

  it("starts directly from Begin and finishes without another confirmation screen", () => {
    const onFinish = vi.fn()
    render(<DetailHarness onFinish={onFinish} />)
    advance(60_000)
    expect(screen.queryByRole("timer")).not.toBeInTheDocument()
    start()
    expect(screen.getByRole("timer")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "I'm ready" })).not.toBeInTheDocument()
    advance(30_000)
    fireEvent.click(screen.getByRole("button", { name: "Finish practice" }))
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(30)
  })

  it("keeps manual writing prompts when time expires and allows deliberate advancement", () => {
    const onFinish = vi.fn()
    render(<DetailHarness id="values-writing" onFinish={onFinish} />)
    start()
    expect(screen.getByRole("heading", { name: "Choose one value" })).toBeInTheDocument()
    advance(120_000)
    expect(screen.getByRole("heading", { name: "Choose one value" })).toBeInTheDocument()
    expect(onFinish).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByRole("heading", { name: "Why does it matter?" })).toHaveFocus()
    fireEvent.click(screen.getByRole("button", { name: "Previous" }))
    expect(screen.getByRole("heading", { name: "Choose one value" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Finish practice" }))
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(120)
  })

  it("synchronizes breath phases with pause and resume", () => {
    render(<DetailHarness id="resonance-breathing" />)
    start()
    advance(5_000)
    expect(screen.getByRole("heading", { name: "Exhale" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(20_000)
    expect(screen.getByRole("heading", { name: "Exhale" })).toBeInTheDocument()
    expect(screen.getByRole("timer")).toHaveTextContent("1:55")
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    advance(5_000)
    expect(screen.getByRole("heading", { name: "Inhale" })).toBeInTheDocument()
    fireEvent.click(screen.getByText("A little guidance"))
    fireEvent.click(screen.getByRole("button", { name: "Use my own pace" }))
    expect(screen.getByRole("heading", { name: "An even rhythm" })).toBeInTheDocument()
  })

  it("freezes the instructional animation when paused", () => {
    render(<DetailHarness />)
    start()
    advance(2_500)
    expect(screen.getByRole("img", { name: "Small top-up" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(10_000)
    expect(screen.getByRole("img", { name: "Small top-up" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    advance(1_000)
    expect(screen.getByRole("img", { name: "Long exhale" })).toBeInTheDocument()
  })

  it("shows comic instructions before beginning", () => {
    render(<DetailHarness id="legs-up-the-wall" />)
    expect(screen.getByRole("img", { name: /Sit beside the wall/ })).toBeInTheDocument()
    start()
    expect(screen.getByRole("img", { name: /Lower your back/ })).toBeInTheDocument()
  })

  it("leaves deferred practices on their existing flow", () => {
    render(<DetailHarness id="autogenic-training" />)
    fireEvent.click(screen.getByRole("button", { name: "Begin" }))
    expect(screen.getByRole("timer")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "I'm ready" })).not.toBeInTheDocument()
  })

  it("moves the body scan automatically and freezes the area during pause", () => {
    render(<DetailHarness id="body-scan" />)
    start()
    expect(screen.queryByRole("button", { name: "Next" })).not.toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Head and face" })).toBeInTheDocument()
    advance(20_000)
    expect(screen.getByRole("heading", { name: "Shoulders and arms" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(40_000)
    expect(screen.getByRole("heading", { name: "Shoulders and arms" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    advance(100_000)
    expect(screen.getByRole("heading", { name: "The whole body" })).toBeInTheDocument()
  })

  it("uses 4/8 alternate nostril pacing and applies both sliders without a hold", () => {
    render(<DetailHarness id="alternate-nostril-breathing" />)
    start()
    advance(4_000)
    expect(screen.getByRole("img", { name: /^Exhale right/ })).toBeInTheDocument()
    advance(7_000)
    expect(screen.getByRole("img", { name: /^Exhale right/ })).toBeInTheDocument()
    advance(1_000)
    expect(screen.getByRole("img", { name: /^Inhale right/ })).toBeInTheDocument()
    fireEvent.click(screen.getByText(/Adjust pace/))
    fireEvent.change(screen.getByRole("slider", { name: "Inhale seconds" }), { target: { value: "6" } })
    fireEvent.change(screen.getByRole("slider", { name: "Exhale seconds" }), { target: { value: "10" } })
    fireEvent.click(screen.getByRole("button", { name: "Use this pace" }))
    advance(5_000)
    expect(screen.getByRole("img", { name: /^Inhale left/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(30_000)
    expect(screen.getByRole("img", { name: /^Inhale left/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    advance(1_000)
    expect(screen.getByRole("img", { name: /^Exhale right/ })).toBeInTheDocument()
    advance(10_000)
    expect(screen.getByRole("img", { name: /^Inhale right/ })).toBeInTheDocument()
  })

  it("builds visible Ujjayi fog on the exhale and freezes it when paused", () => {
    render(<DetailHarness id="ujjayi" />)
    start()
    expect(screen.getByTestId("ujjayi-fog")).toHaveAttribute("opacity", "0")
    advance(5_000)
    const opacity = screen.getByTestId("ujjayi-fog").getAttribute("opacity")
    expect(Number(opacity)).toBeGreaterThan(.8)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(20_000)
    expect(screen.getByTestId("ujjayi-fog")).toHaveAttribute("opacity", opacity)
  })

  it("ends the 4-7-8 pattern after four rounds and never restarts it", () => {
    render(<DetailHarness id="4-7-8-breathing" />)
    start()
    advance(4_000)
    expect(screen.getByRole("heading", { name: "Hold" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    advance(20_000)
    expect(screen.getByRole("heading", { name: "Hold" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    advance(72_000)
    expect(screen.getByRole("heading", { name: "Breathe naturally" })).toBeInTheDocument()
    expect(screen.queryByText("Round 5 of 4")).not.toBeInTheDocument()
    advance(20_000)
    expect(screen.getByRole("heading", { name: "Breathe naturally" })).toBeInTheDocument()
  })

  it("starts each forceful breath demonstration at the start and then rests", () => {
    render(<DetailHarness id="kapalabhati" />)
    start()
    advance(50_000)
    fireEvent.click(screen.getByRole("button", { name: "Next" }))
    expect(screen.getByRole("img", { name: "Belly in · active exhale" })).toBeInTheDocument()
    advance(40_000)
    expect(screen.getByRole("img", { name: "Ordinary breathing" })).toBeInTheDocument()
  })
})

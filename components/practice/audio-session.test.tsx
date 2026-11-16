import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { AudioSession } from "./audio-session"

describe("Yoga Nidra playback", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined)
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => undefined)
  })
  afterEach(() => { cleanup(); vi.restoreAllMocks() })

  it("waits for deliberate completion and excludes skipped audio from the recorded time", () => {
    const onEnd = vi.fn()
    const { container } = render(<AudioSession onEnd={onEnd} onCancel={vi.fn()} />)
    const audio = container.querySelector("audio")!
    audio.currentTime = 12
    fireEvent.timeUpdate(audio)
    audio.currentTime = 900
    fireEvent.seeking(audio)
    fireEvent.seeked(audio)
    audio.currentTime = 908
    fireEvent.timeUpdate(audio)
    fireEvent.ended(audio)
    expect(onEnd).not.toHaveBeenCalled()
    expect(screen.getByRole("heading", { name: "Stay with the rest." })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Finish practice" }))
    expect(onEnd).toHaveBeenCalledExactlyOnceWith(20)
  })

  it("offers retry on load failure and releases the audio on unmount", () => {
    const { container, unmount } = render(<AudioSession onEnd={vi.fn()} onCancel={vi.fn()} />)
    const audio = container.querySelector("audio")!
    fireEvent.error(audio)
    expect(screen.getByRole("alert")).toHaveTextContent("could not load")
    fireEvent.click(screen.getByRole("button", { name: "Retry audio" }))
    expect(audio.load).toHaveBeenCalled()
    unmount()
    expect(audio.pause).toHaveBeenCalled()
    expect(audio.hasAttribute("src")).toBe(false)
  })
})

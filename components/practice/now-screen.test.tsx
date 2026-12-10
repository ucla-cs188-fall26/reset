import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { NowScreen } from "./now-screen"
import { createProfile } from "@/lib/recommend"

describe("home feeling input", () => {
  it("submits a description and retains the feeling shortcuts", () => {
    const onDescribeFeeling = vi.fn()
    render(<NowScreen profile={createProfile()} recents={[]} onChooseFeeling={vi.fn()} onDescribeFeeling={onDescribeFeeling} onProfileChange={vi.fn()} onOpenRecent={vi.fn()} />)
    const submit = screen.getByRole("button", { name: "Find practices" })
    expect(submit).toBeDisabled()
    fireEvent.change(screen.getByLabelText("How are you feeling?"), { target: { value: "I can't sleep" } })
    fireEvent.click(submit)
    expect(onDescribeFeeling).toHaveBeenCalledWith({ feeling: undefined, goal: "sleep" }, "I can't sleep")
    expect(screen.getByRole("button", { name: "Anxious" })).toBeInTheDocument()
  })

  it("explains unmatched input without navigating", () => {
    const onDescribeFeeling = vi.fn()
    render(<NowScreen profile={createProfile()} recents={[]} onChooseFeeling={vi.fn()} onDescribeFeeling={onDescribeFeeling} onProfileChange={vi.fn()} onOpenRecent={vi.fn()} />)
    fireEvent.change(screen.getByLabelText("How are you feeling?"), { target: { value: "xyz" } })
    fireEvent.click(screen.getByRole("button", { name: "Find practices" }))
    expect(screen.getByRole("alert")).toHaveTextContent("couldn’t match")
    expect(onDescribeFeeling).not.toHaveBeenCalled()
  })
})

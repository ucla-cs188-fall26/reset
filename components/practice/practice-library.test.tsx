import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { createProfile } from "@/lib/recommend"
import { PracticeLibrary } from "./practice-library"

it("searches across feelings, goals and difficulty with case-insensitive words", async () => {
  render(<PracticeLibrary profile={createProfile()} onOpen={vi.fn()} onBack={vi.fn()} />)
  const search = screen.getByRole("searchbox")
  await userEvent.type(search, "  ANXIOUS gentle  ")
  expect(screen.getByRole("button", { name: /Cyclic Sighing/ })).toBeEnabled()
  await userEvent.clear(search)
  await userEvent.type(search, "stress relief")
  expect(screen.getByRole("button", { name: /Cyclic Sighing/ })).toBeEnabled()
  await userEvent.clear(search)
  await userEvent.type(search, "nonexistent")
  expect(screen.getByRole("status")).toHaveTextContent("No practices found")
})

it("keeps restrictions and parked practices intact when searching", async () => {
  const onOpen = vi.fn()
  render(<PracticeLibrary profile={createProfile({ considerations: ["panic"] })} onOpen={onOpen} onBack={vi.fn()} />)
  const search = screen.getByRole("searchbox")
  await userEvent.type(search, "Box Breathing")
  const box = screen.getByRole("button", { name: /Box Breathing/ })
  expect(box).toBeDisabled()
  await userEvent.click(box)
  expect(onOpen).not.toHaveBeenCalled()
  for (const name of ["Body Scan", "Yoga Nidra"]) {
    await userEvent.clear(search)
    await userEvent.type(search, name)
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument()
  }
})

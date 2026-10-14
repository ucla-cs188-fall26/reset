import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { FinishScreen } from "./finish-screen"

it("allows leaving without inventing an outcome", async () => {
  const onDone = vi.fn()
  render(<FinishScreen practiceName="Walking Meditation" onDone={onDone} />)
  await userEvent.click(screen.getByRole("button", { name: "Skip reflection" }))
  expect(onDone).toHaveBeenCalledWith(null)
})

it("reports the selected rating and never invites writing that would be lost", async () => {
  const onDone = vi.fn()
  render(<FinishScreen practiceName="Walking Meditation" onDone={onDone} />)
  await userEvent.click(screen.getByRole("button", { name: "Better" }))
  expect(screen.queryByRole("textbox")).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole("button", { name: "Done" }))
  expect(onDone).toHaveBeenCalledWith(2)
})

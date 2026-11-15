import { renderHook } from "@testing-library/react"
import { beforeEach, expect, it, vi } from "vitest"
import { Haptics } from "@capacitor/haptics"
import { useBreathHaptics } from "./use-breath-haptics"

vi.mock("@capacitor/core", () => ({ Capacitor: { isNativePlatform: () => true } }))
vi.mock("@capacitor/haptics", () => ({ Haptics: { impact: vi.fn().mockResolvedValue(undefined) }, ImpactStyle: { Light: "LIGHT" } }))
beforeEach(() => vi.clearAllMocks())
it("taps once at inhale/exhale transitions, never holds, repeats, or resumes", () => {
  const { rerender } = renderHook(({ key, title, running }) => useBreathHaptics(key, title, running), {
    initialProps: { key: "0:0", title: "Inhale", running: true },
  })
  expect(Haptics.impact).not.toHaveBeenCalled()
  rerender({ key: "0:1", title: "Hold", running: true })
  expect(Haptics.impact).not.toHaveBeenCalled()
  rerender({ key: "0:2", title: "Exhale", running: true })
  rerender({ key: "0:2", title: "Exhale", running: true })
  expect(Haptics.impact).toHaveBeenCalledExactlyOnceWith({ style: "LIGHT" })
  rerender({ key: "0:2", title: "Exhale", running: false })
  rerender({ key: "0:2", title: "Exhale", running: true })
  expect(Haptics.impact).toHaveBeenCalledTimes(1)
  rerender({ key: "1:0", title: "Inhale", running: true })
  expect(Haptics.impact).toHaveBeenCalledTimes(2)
})

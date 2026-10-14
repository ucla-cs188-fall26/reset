/**
 * The flow is deliberately flat: one question screen, then results.
 * There is no onboarding gate and no multi-step check-in.
 */
export type Screen = "now" | "results" | "library" | "detail" | "finish"

export function backTarget(screen: Screen, detailOrigin: Screen): Screen | null {
  switch (screen) {
    case "results":
    case "library":
    case "finish":
      return "now"
    case "detail":
      return detailOrigin
    case "now":
      return null
  }
}

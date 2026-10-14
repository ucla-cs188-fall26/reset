"use client"

import { useSyncExternalStore } from "react"

const query = "(prefers-reduced-motion: reduce)"
function subscribe(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => undefined
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}
function snapshot() { return typeof window.matchMedia === "function" && window.matchMedia(query).matches }

/** Responds immediately if the OS preference changes while a guide is open. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot, () => true)
}

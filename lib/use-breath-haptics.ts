"use client"

import { useEffect, useRef } from "react"
import { Capacitor } from "@capacitor/core"
import { Haptics, ImpactStyle } from "@capacitor/haptics"

/** Never replay missed transitions after suspension or when resuming a pacer. */
export function useBreathHaptics(key: string | null, title: string | undefined, running: boolean) {
  const previous = useRef<string | null>(null)
  useEffect(() => {
    const reset = () => { previous.current = null }
    document.addEventListener("visibilitychange", reset)
    return () => document.removeEventListener("visibilitychange", reset)
  }, [])
  useEffect(() => {
    const before = previous.current
    previous.current = running ? key : null
    if (!running || !key || before === null || before === key || document.hidden) return
    if (title !== "Inhale" && title !== "Exhale") return
    if (Capacitor.isNativePlatform()) void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {})
  }, [key, title, running])
}

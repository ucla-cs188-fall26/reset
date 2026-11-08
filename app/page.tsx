"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { WelcomeScreen } from "@/components/practice/welcome-screen"
import { OnboardingScreen } from "@/components/practice/onboarding-screen"
import { HomeScreen } from "@/components/practice/home-screen"
import { FinderScreen } from "@/components/practice/finder-screen"
import { ResultsScreen } from "@/components/practice/results-screen"
import { PracticeDetail } from "@/components/practice/practice-detail"
import { FinishScreen } from "@/components/practice/finish-screen"
import {
  PRACTICES,
  defaultOnboarding,
  recommend,
  type FinderAnswers,
  type OnboardingData,
  type Practice,
  type Recommendation,
  type RecentEntry,
} from "@/lib/practice-data"

type Screen = "welcome" | "onboarding" | "home" | "finder" | "results" | "detail" | "finish"

export default function Page() {
  const [screen, setScreen] = useState<Screen>("welcome")
  const [onboarding, setOnboarding] = useState<OnboardingData>(defaultOnboarding)
  const [answers, setAnswers] = useState<FinderAnswers>({})
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [active, setActive] = useState<{ practice: Practice; duration: number } | null>(null)
  const [detailOrigin, setDetailOrigin] = useState<Screen>("results")
  const [recents, setRecents] = useState<RecentEntry[]>([])

  const results = useMemo(() => recommendations, [recommendations])

  function openPractice(practiceId: string, duration: number, origin: Screen) {
    const practice = PRACTICES.find((p) => p.id === practiceId)
    if (!practice) return
    setActive({ practice, duration })
    setDetailOrigin(origin)
    setScreen("detail")
  }

  function handleFinish(durationUsed: number) {
    if (active) {
      const entry: RecentEntry = {
        id: `${active.practice.id}-${Date.now()}`,
        practiceId: active.practice.id,
        name: active.practice.name,
        categoryLabel: active.practice.categoryLabel,
        icon: active.practice.icon,
        accent: active.practice.accent,
        duration: durationUsed,
        when: "Just now",
      }
      setRecents((prev) => [entry, ...prev.filter((r) => r.practiceId !== active.practice.id)].slice(0, 5))
    }
    setScreen("finish")
  }

  return (
    <div className="relative flex min-h-screen justify-center bg-[oklch(0.955_0.012_90)] sm:py-8">
      {/* Ambient warmth behind the frame */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-sage-soft opacity-40 blur-3xl" />
        <div className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-lavender opacity-40 blur-3xl" />
      </div>

      {/* Phone frame */}
      <div className="relative flex w-full max-w-md flex-col overflow-hidden bg-background shadow-[0_20px_60px_rgba(60,55,35,0.12)] sm:min-h-[860px] sm:rounded-[2.75rem] sm:ring-1 sm:ring-border">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex min-h-screen flex-col sm:min-h-[860px]"
          >
            {screen === "welcome" && <WelcomeScreen onStart={() => setScreen("onboarding")} />}

            {screen === "onboarding" && (
              <OnboardingScreen
                onComplete={(data) => {
                  setOnboarding(data)
                  setScreen("home")
                }}
                onExit={() => setScreen("welcome")}
              />
            )}

            {screen === "home" && (
              <HomeScreen
                recents={recents}
                onFind={() => {
                  setAnswers({})
                  setScreen("finder")
                }}
                onOpenRecent={(id) => {
                  const p = PRACTICES.find((x) => x.id === id)
                  const dur = p ? (p.durations.includes(onboarding.preferredLength ?? 5) ? onboarding.preferredLength! : p.durations[0]) : 5
                  openPractice(id, dur, "home")
                }}
              />
            )}

            {screen === "finder" && (
              <FinderScreen
                onComplete={(a) => {
                  setAnswers(a)
                  setRecommendations(recommend(a, onboarding))
                  setScreen("results")
                }}
                onExit={() => setScreen("home")}
              />
            )}

            {screen === "results" && (
              <ResultsScreen
                recommendations={results}
                onOpen={(id) => {
                  const rec = results.find((r) => r.practice.id === id)
                  openPractice(id, rec?.duration ?? 5, "results")
                }}
                onBack={() => setScreen("home")}
              />
            )}

            {screen === "detail" && active && (
              <PracticeDetail
                practice={active.practice}
                duration={active.duration}
                onBack={() => setScreen(detailOrigin)}
                onFinish={handleFinish}
              />
            )}

            {screen === "finish" && (
              <FinishScreen
                practiceName={active?.practice.name ?? "your practice"}
                onDone={() => setScreen("home")}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

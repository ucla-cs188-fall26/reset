"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { App } from "@capacitor/app"
import { Capacitor } from "@capacitor/core"
import { AnimatePresence, motion } from "motion/react"
import { NowScreen } from "@/components/practice/now-screen"
import { ResultsScreen } from "@/components/practice/results-screen"
import { PracticeLibrary } from "@/components/practice/practice-library"
import { isPracticeAvailable } from "@/lib/practice-availability"
import { PracticeDetail } from "@/components/practice/practice-detail"
import { FinishScreen } from "@/components/practice/finish-screen"
import { PRACTICE_GUIDANCE } from "@/lib/practice-guidance"
import { PRACTICES, type Feeling, type Goal, type Practice, type RecentEntry } from "@/lib/practice-data"
import {
  careNote,
  deriveGoal,
  isEligible,
  createProfile,
  fittingDuration,
  recommend,
  recordOutcome,
  recordInterest,
  timeBudgetFor,
  type NowAnswers,
  type Profile,
} from "@/lib/recommend"
import { deriveLearned, loadAppState, saveAppState } from "@/lib/persistence"
import { favoriteEntries, toggleFavorite } from "@/lib/favorites"
import { backTarget, type Screen } from "@/lib/navigation"

export default function Page() {
  const [screen, setScreen] = useState<Screen>("now")
  const [hydrated, setHydrated] = useState(false)
  const [profile, setProfile] = useState<Profile>(createProfile())
  const [answers, setAnswers] = useState<NowAnswers>({})
  const [description, setDescription] = useState("")
  const [askedAt, setAskedAt] = useState(0)
  const [discoveryExclude, setDiscoveryExclude] = useState<string[]>([])
  const [active, setActive] = useState<{ practice: Practice; duration: number } | null>(null)
  const [detailOrigin, setDetailOrigin] = useState<Screen>("results")
  const [detailInSession, setDetailInSession] = useState(false)
  const [recents, setRecents] = useState<RecentEntry[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const screenRef = useRef(screen)
  const detailOriginRef = useRef(detailOrigin)
  const detailInSessionRef = useRef(detailInSession)

  /* Learned values are always derived from history so they cannot drift. */
  const effectiveProfile = useMemo(() => deriveLearned(profile, recents), [profile, recents])

  const recommendations = useMemo(
    () => (askedAt ? recommend(answers, effectiveProfile, recents, askedAt, PRACTICES, true, discoveryExclude) : []),
    [answers, effectiveProfile, recents, askedAt, discoveryExclude],
  )

  const timeBudget = timeBudgetFor(answers, effectiveProfile)
  /** Duration used when a practice is opened directly rather than recommended. */
  const directDuration = (practice: Practice) => fittingDuration(practice, Math.max(timeBudget, practice.durations[0]))

  useEffect(() => { window.scrollTo(0, 0) }, [screen])

  useEffect(() => {
    let alive = true

    void loadAppState().then((state) => {
      if (!alive) return
      setProfile(state.profile)
      setRecents(state.recents)
      setFavorites(state.favorites)
      setHydrated(true)
    })

    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    void saveAppState({ profile, recents, favorites })
  }, [hydrated, profile, recents, favorites])

  useEffect(() => {
    screenRef.current = screen
    detailOriginRef.current = detailOrigin
    detailInSessionRef.current = detailInSession
  }, [detailInSession, detailOrigin, screen])

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined

    let disposed = false
    let removeListener: (() => Promise<void>) | undefined

    void App.addListener("backButton", () => {
      if (screenRef.current === "detail" && detailInSessionRef.current) {
        setDetailInSession(false)
        return
      }
      const target = backTarget(screenRef.current, detailOriginRef.current)
      if (target) setScreen(target)
      else void App.exitApp().catch(() => undefined)
    })
      .then((handle) => {
        if (disposed) void handle.remove().catch(() => undefined)
        else removeListener = () => handle.remove()
      })
      .catch(() => undefined)

    return () => {
      disposed = true
      if (removeListener) void removeListener().catch(() => undefined)
    }
  }, [])

  function chooseFeeling(feeling: Feeling) {
    setDescription("")
    setDiscoveryExclude([])
    setAnswers({ feeling })
    setAskedAt(Date.now())
    setScreen("results")
  }

  function openPractice(practiceId: string, duration: number, origin: Screen) {
    if (!isPracticeAvailable(practiceId)) return
    const practice = PRACTICES.find((p) => p.id === practiceId)
    if (!practice || !isEligible(practice, effectiveProfile, duration)) return
    setProfile(prev => recordInterest(prev, practiceId))
    setActive({ practice, duration })
    setDetailOrigin(origin)
    setDetailInSession(false)
    setScreen("detail")
  }

  function completeSession(rating: number | null) {
    if (active && rating !== null) {
      // The rating is the only signal about what actually works for this
      // person, as opposed to what works on average.
      setProfile((prev) => recordOutcome(prev, active.practice.id, rating))
      setRecents((prev) =>
        prev.map((r, i) => (i === 0 && r.practiceId === active.practice.id ? { ...r, rating } : r)),
      )
    }
    setScreen("now")
  }

  function handleFinish(elapsedSeconds: number) {
    if (active) {
      const entry: RecentEntry = {
        id: `${active.practice.id}-${Date.now()}`,
        practiceId: active.practice.id,
        name: active.practice.name,
        categoryLabel: active.practice.categoryLabel,
        icon: active.practice.icon,
        accent: active.practice.accent,
        duration: Math.max(1, Math.ceil(elapsedSeconds / 60)),
        completedAt: new Date().toISOString(),
      }
      setRecents((prev) => [entry, ...prev.filter((r) => r.practiceId !== active.practice.id)].slice(0, 20))
    }
    setDetailInSession(false)
    setScreen("finish")
  }

  if (!hydrated) {
    return (
      <div className="app-screen bg-background" role="status">
        <span className="sr-only">Loading RESET</span>
      </div>
    )
  }

  return (
    <div className="relative flex app-screen justify-center bg-[oklch(0.955_0.012_90)] sm:py-8">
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
            className="flex app-screen flex-col sm:min-h-[860px]"
          >
            {screen === "now" && (
              <NowScreen
                profile={profile}
                recents={recents.filter(entry => {
                  const practice = PRACTICES.find(p => p.id === entry.practiceId)
                  return practice && isEligible(practice, effectiveProfile, Infinity)
                })}
                favorites={favoriteEntries(favorites, effectiveProfile).map(entry => ({ ...entry, duration: directDuration(entry.practice) }))}
                onChooseFeeling={chooseFeeling}
                onDescribeFeeling={(interpreted, text) => {
                  setDescription(text)
                  setDiscoveryExclude([])
                  setAnswers(interpreted)
                  setAskedAt(Date.now())
                  setScreen("results")
                }}
                onBrowse={() => setScreen("library")}
                onProfileChange={setProfile}
                onOpenRecent={(id) => {
                  const practice = PRACTICES.find((p) => p.id === id)
                  const duration = practice ? directDuration(practice) : 5
                  openPractice(id, duration, "now")
                }}
              />
            )}

            {screen === "results" && (
              <ResultsScreen
                description={description}
                feeling={answers.feeling}
                recommendations={recommendations.slice(0, 3)}
                more={recommendations.slice(3)}
                onBrowse={() => setScreen("library")}
                onRefresh={() => {
                  setDiscoveryExclude(prev => [...prev, ...recommendations.slice(0, 3).filter(r => r.explore).map(r => r.practice.id)])
                  setAskedAt(prev => Math.max(Date.now(), prev + 1))
                }}
                careNote={careNote(answers, effectiveProfile)}
                time={timeBudget}
                goal={deriveGoal(answers)}
                onTimeChange={(minutes) => setAnswers((prev) => ({ ...prev, time: minutes }))}
                onGoalChange={(goal: Goal) => setAnswers((prev) => ({ ...prev, goal }))}
                onOpen={(id) => {
                  const rec = recommendations.find((r) => r.practice.id === id)
                  openPractice(id, rec?.duration ?? 5, "results")
                }}
                onBack={() => setScreen("now")}
              />
            )}

            {screen === "library" && <PracticeLibrary profile={effectiveProfile} onBack={() => setScreen("now")} onOpen={id => {
              const practice = PRACTICES.find(p => p.id === id)
              if (practice) openPractice(id, directDuration(practice), "library")
            }} />}

            {screen === "detail" && active && (
              <PracticeDetail
                practice={active.practice}
                duration={active.duration}
                inSession={detailInSession}
                favorite={favorites.includes(active.practice.id)}
                onSessionChange={setDetailInSession}
                onToggleFavorite={() => setFavorites(prev => toggleFavorite(prev, active.practice.id))}
                onBack={() => setScreen(detailOrigin)}
                onFinish={handleFinish}
              />
            )}

            {screen === "finish" && (
              <FinishScreen
                practiceName={active?.practice.name ?? "your practice"}
                closingNote={active ? PRACTICE_GUIDANCE[active.practice.id]?.closing : undefined}
                onDone={completeSession}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

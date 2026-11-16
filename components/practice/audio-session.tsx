"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Moon, Pause, Play } from "lucide-react"
import recording from "@/content/yoga-nidra-audio.json"
import { GhostButton, PrimaryButton } from "./ui-kit"

function time(seconds: number) {
  const whole = Math.max(0, Math.round(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`
}

/** Playback owns the clock. End of audio stays quiet and never forces a rating. */
export function AudioSession({ onEnd, onCancel }: { onEnd: (seconds: number) => void; onCancel: () => void }) {
  const audio = useRef<HTMLAudioElement>(null)
  const ended = useRef(false)
  const playedSeconds = useRef(0)
  const lastPosition = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(recording.durationSeconds)
  const [complete, setComplete] = useState(false)
  const [error, setError] = useState(false)

  function trackPlayback() {
    const player = audio.current
    if (!player) return
    if (!player.seeking) playedSeconds.current += Math.max(0, player.currentTime - lastPosition.current)
    lastPosition.current = player.currentTime
    setPosition(player.currentTime)
  }

  async function play() {
    if (!audio.current) return
    setError(false)
    try { await audio.current.play() } catch { setPlaying(false) }
  }

  useEffect(() => {
    const player = audio.current
    if (!player) return
    let disposed = false
    player.src = recording.src
    // Begin was an intentional user action. If autoplay is blocked, Play remains available.
    void player.play().catch(() => { if (!disposed) setPlaying(false) })
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      navigator.mediaSession.metadata = new MediaMetadata({ title: recording.title, artist: "Practice · AI narration" })
      navigator.mediaSession.setActionHandler("play", () => { void player.play().catch(() => setPlaying(false)) })
      navigator.mediaSession.setActionHandler("pause", () => player.pause())
    }
    return () => {
      disposed = true
      player.pause()
      player.removeAttribute("src")
      player.load()
      if ("mediaSession" in navigator) {
        navigator.mediaSession.setActionHandler("play", null)
        navigator.mediaSession.setActionHandler("pause", null)
        navigator.mediaSession.metadata = null
        navigator.mediaSession.playbackState = "none"
      }
    }
  }, [])

  useEffect(() => {
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = playing ? "playing" : "paused"
  }, [playing])

  function finish() {
    if (ended.current) return
    ended.current = true
    trackPlayback()
    audio.current?.pause()
    onEnd(Math.floor(Math.min(duration, playedSeconds.current)))
  }

  return <section className="flex flex-1 flex-col px-6 pb-8 pt-6" aria-label="Yoga Nidra audio session">
    <audio ref={audio} src={recording.src} preload="auto"
      onPlay={() => { setPlaying(true); setError(false) }} onPause={() => { trackPlayback(); setPlaying(false) }}
      onTimeUpdate={trackPlayback}
      onSeeking={() => { lastPosition.current = audio.current?.currentTime ?? 0 }}
      onSeeked={() => { lastPosition.current = audio.current?.currentTime ?? 0; setPosition(lastPosition.current) }}
      onLoadedMetadata={() => { if (audio.current && Number.isFinite(audio.current.duration)) setDuration(audio.current.duration) }}
      onEnded={() => { trackPlayback(); setPlaying(false); setComplete(true); setPosition(audio.current?.duration ?? duration) }}
      onError={() => { setError(true); setPlaying(false) }} />
    <button type="button" onClick={onCancel} aria-label="Leave session" className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground"><ArrowLeft className="h-5 w-5" /></button>
    <div className="my-auto py-10 text-center">
      <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-lavender text-lavender-foreground"><Moon className="h-10 w-10" strokeWidth={1.3} /></span>
      <p className="mt-7 text-sm font-medium text-primary">Yoga Nidra</p>
      <h1 className="mt-3 text-3xl font-semibold">{complete ? "Stay with the rest." : "Nothing to do. Just listen."}</h1>
      <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{complete ? "The recording has ended. You can stay here or let yourself sleep." : "Get comfortable. Let the voice guide you, and drift off if sleep comes."}</p>
      <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden="true"><div className="h-full bg-primary" style={{ width: `${Math.min(100, position / duration * 100)}%` }} /></div>
      <p role="timer" className="mt-3 text-sm tabular-nums text-muted-foreground" aria-label={`${time(duration - position)} remaining`}>{time(position)} / {time(duration)}</p>
      {error && <p role="alert" className="mt-4 text-sm">The recording could not load. Try again.</p>}
      {!complete && <PrimaryButton className="mt-7" onClick={() => {
        if (playing) audio.current?.pause()
        else { if (error) audio.current?.load(); void play() }
      }}><span className="mr-2">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</span>{playing ? "Pause audio" : error ? "Retry audio" : "Play audio"}</PrimaryButton>}
      <p className="mt-4 text-xs text-muted-foreground">AI narration · available offline</p>
    </div>
    <details className="mb-3 text-sm text-muted-foreground"><summary className="cursor-pointer py-3">Transcript & credit</summary>
      <p className="my-3">Adapted from <a href={recording.source} target="_blank" rel="noreferrer" className="underline">Satvic Yoga’s practice</a>. Narrated with an AI voice; no original audio reused.</p>
      <div className="max-h-64 space-y-4 overflow-y-auto py-2">{recording.cues.map(cue => <p key={cue.at} className="leading-relaxed">{cue.text}</p>)}</div>
    </details>
    <GhostButton onClick={finish}>Finish practice</GhostButton>
  </section>
}

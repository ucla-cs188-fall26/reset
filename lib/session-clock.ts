export interface SessionClock {
  totalMs: number
  deadlineMs: number | null
  pausedRemainingMs: number | null
}

export function createSessionClock(totalSeconds: number, nowMs: number): SessionClock {
  const totalMs = Math.max(0, totalSeconds * 1_000)
  return {
    totalMs,
    deadlineMs: nowMs + totalMs,
    pausedRemainingMs: null,
  }
}

function remainingMilliseconds(clock: SessionClock, nowMs: number): number {
  if (clock.deadlineMs === null) return Math.max(0, clock.pausedRemainingMs ?? 0)
  return Math.max(0, clock.deadlineMs - nowMs)
}

export function remainingSeconds(clock: SessionClock, nowMs: number): number {
  return Math.ceil(remainingMilliseconds(clock, nowMs) / 1_000)
}

export function elapsedSeconds(clock: SessionClock, nowMs: number): number {
  const elapsedMs = clock.totalMs - remainingMilliseconds(clock, nowMs)
  return Math.min(clock.totalMs / 1_000, Math.max(0, Math.floor(elapsedMs / 1_000)))
}

export function pauseSessionClock(clock: SessionClock, nowMs: number): SessionClock {
  if (clock.deadlineMs === null) return clock
  return {
    ...clock,
    deadlineMs: null,
    pausedRemainingMs: remainingMilliseconds(clock, nowMs),
  }
}

export function resumeSessionClock(clock: SessionClock, nowMs: number): SessionClock {
  if (clock.deadlineMs !== null) return clock
  const remainingMs = Math.max(0, clock.pausedRemainingMs ?? 0)
  return {
    ...clock,
    deadlineMs: nowMs + remainingMs,
    pausedRemainingMs: null,
  }
}

export function guidedStepIndex(totalSeconds: number, remaining: number, stepCount: number): number {
  if (stepCount <= 1 || totalSeconds <= 0) return 0
  const elapsed = Math.min(totalSeconds, Math.max(0, totalSeconds - remaining))
  return Math.min(stepCount - 1, Math.floor((elapsed / totalSeconds) * stepCount))
}

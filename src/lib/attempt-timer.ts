export interface AttemptTimerFields {
  startedAt: Date;
  pausedAt: Date | null;
  lastResumedAt: Date | null;
  remainingSeconds: number | null;
}

export interface AttemptTimerState {
  hasTimer: boolean;
  isPaused: boolean;
  remainingSeconds: number | null;
  expiresAtMs: number | null;
  isExpired: boolean;
}

/**
 * Computes the remaining time and expiration state for a SimulationAttempt,
 * accounting for paused sessions (`pausedAt` & `remainingSeconds`).
 */
export function computeAttemptTimerState(
  attempt: AttemptTimerFields,
  durationMinutes: number,
  nowMs = Date.now()
): AttemptTimerState {
  if (durationMinutes <= 0) {
    return {
      hasTimer: false,
      isPaused: false,
      remainingSeconds: null,
      expiresAtMs: null,
      isExpired: false,
    };
  }

  const baseSeconds = attempt.remainingSeconds ?? durationMinutes * 60;

  if (attempt.pausedAt) {
    const rem = Math.max(0, baseSeconds);
    return {
      hasTimer: true,
      isPaused: true,
      remainingSeconds: rem,
      expiresAtMs: null,
      isExpired: rem <= 0,
    };
  }

  const baseMs = (attempt.lastResumedAt ?? attempt.startedAt).getTime();
  const expiresAtMs = baseMs + baseSeconds * 1000;
  const rem = Math.max(0, Math.floor((expiresAtMs - nowMs) / 1000));

  return {
    hasTimer: true,
    isPaused: false,
    remainingSeconds: rem,
    expiresAtMs,
    isExpired: nowMs >= expiresAtMs,
  };
}

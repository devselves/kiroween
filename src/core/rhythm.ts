/**
 * Adaptive dot-length estimator.
 *
 * Maintains an exponential moving average over observed dot-press durations.
 * On startup, falls back to the user-supplied manual dotLength until enough
 * observations have been collected.
 *
 * Pure TypeScript – no DOM, React, or audio imports.
 */

const ALPHA = 0.25 // EMA weight for new observations
const MIN_DOT_MS = 40 // hard floor to guard against accidental taps
const MAX_DOT_MS = 2000 // hard ceiling

export interface RhythmState {
  emaDotLength: number | null // null = not yet estimated
  observations: number
}

export function initialRhythmState(): RhythmState {
  return { emaDotLength: null, observations: 0 }
}

/**
 * Record a new dot-press observation and return updated state.
 * Ignores values outside [MIN_DOT_MS, MAX_DOT_MS].
 */
export function recordDot(state: RhythmState, durationMs: number): RhythmState {
  if (durationMs < MIN_DOT_MS || durationMs > MAX_DOT_MS) return state
  const prev = state.emaDotLength ?? durationMs
  const next = prev * (1 - ALPHA) + durationMs * ALPHA
  return { emaDotLength: next, observations: state.observations + 1 }
}

/**
 * Return the best available dot length.
 * Uses the EMA once we have at least 2 observations; otherwise uses `fallback`.
 */
export function dotLength(state: RhythmState, fallback: number): number {
  if (state.observations >= 2 && state.emaDotLength !== null) {
    return Math.max(MIN_DOT_MS, Math.min(MAX_DOT_MS, state.emaDotLength))
  }
  return fallback
}

/** Reset the estimator (e.g. after the user changes the manual speed). */
export function resetRhythm(): RhythmState {
  return initialRhythmState()
}

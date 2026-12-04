/**
 * useKeyer – converts raw key/pointer events into decoded letters, words,
 * and prosign actions.
 *
 * All timing classification is delegated to src/core/timing.ts.
 * Rhythm adaptation is delegated to src/core/rhythm.ts.
 * Input handlers record performance.now() timestamps only.
 */

import { useReducer, useRef, useCallback, useEffect } from 'react'
import { classifyPress, letterFlushTimeout, wordFlushTimeout } from '../core/timing'
import { decode } from '../core/morse'
import { detectProsign } from '../core/prosigns'
import {
  initialRhythmState,
  recordDot,
  dotLength as effectiveDotLength,
} from '../core/rhythm'
import type { RhythmState } from '../core/rhythm'
import type { Symbol } from '../core/timing'
import { startTone, stopTone } from '../audio/sidetone'

// ─── State ────────────────────────────────────────────────────────────────────

export interface KeyerState {
  /** Symbols accumulated for the letter currently being typed */
  currentPattern: string
  /** Words composing the current message */
  words: string[]
  /** Letters of the word currently being typed */
  currentWord: string
  /** Most recently decoded letter (for board highlight) */
  lastLetter: string | null
  /** Whether the key is currently held down */
  keyDown: boolean
  /** Press start timestamp (ms) */
  pressStart: number | null
  /** Rhythm estimator state */
  rhythm: RhythmState
  /** Set to 'AR' or 'HH' when a prosign fires, then cleared by the consumer */
  prosignFired: 'AR' | 'HH' | null
}

const INITIAL_STATE: KeyerState = {
  currentPattern: '',
  words: [],
  currentWord: '',
  lastLetter: null,
  keyDown: false,
  pressStart: null,
  rhythm: initialRhythmState(),
  prosignFired: null,
}

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'PRESS_START'; ts: number }
  | { type: 'PRESS_END'; ts: number; manualDotLength: number; slowMode: boolean }
  | { type: 'FLUSH_LETTER' }
  | { type: 'FLUSH_WORD' }
  | { type: 'ERASE_LAST_WORD' }
  | { type: 'CLEAR_PROSIGN' }
  | { type: 'RESET' }

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: KeyerState, action: Action): KeyerState {
  switch (action.type) {
    case 'PRESS_START':
      return { ...state, keyDown: true, pressStart: action.ts, prosignFired: null }

    case 'PRESS_END': {
      if (state.pressStart === null) return state
      const duration = action.ts - state.pressStart
      const dot = effectiveDotLength(state.rhythm, action.manualDotLength) *
        (action.slowMode ? 2 : 1)
      const symbol: Symbol = classifyPress(duration, dot)
      const newPattern = state.currentPattern + symbol

      // Update rhythm estimator if this was a dot
      const newRhythm = symbol === '.' ? recordDot(state.rhythm, duration) : state.rhythm

      return {
        ...state,
        keyDown: false,
        pressStart: null,
        currentPattern: newPattern,
        rhythm: newRhythm,
      }
    }

    case 'FLUSH_LETTER': {
      if (!state.currentPattern) return state

      // Check for prosign first
      const prosign = detectProsign(state.currentPattern)
      if (prosign) {
        return {
          ...state,
          currentPattern: '',
          lastLetter: null,
          prosignFired: prosign,
        }
      }

      const letter = decode(state.currentPattern)
      if (!letter) {
        // Unknown pattern – discard
        return { ...state, currentPattern: '', lastLetter: null }
      }

      return {
        ...state,
        currentPattern: '',
        currentWord: state.currentWord + letter,
        lastLetter: letter,
      }
    }

    case 'FLUSH_WORD': {
      // Also flush any pending letter first
      let intermediate = state
      if (state.currentPattern) {
        intermediate = reducer(state, { type: 'FLUSH_LETTER' })
        if (intermediate.prosignFired) return intermediate
      }
      if (!intermediate.currentWord) return intermediate
      return {
        ...intermediate,
        words: [...intermediate.words, intermediate.currentWord],
        currentWord: '',
        lastLetter: null,
      }
    }

    case 'ERASE_LAST_WORD': {
      const words = state.words.slice()
      if (state.currentWord) {
        return { ...state, currentWord: '', currentPattern: '', lastLetter: null, prosignFired: null }
      }
      words.pop()
      return { ...state, words, currentPattern: '', lastLetter: null, prosignFired: null }
    }

    case 'CLEAR_PROSIGN':
      return { ...state, prosignFired: null }

    case 'RESET':
      return { ...INITIAL_STATE, rhythm: state.rhythm }

    default:
      return state
  }
}

// ─── Full message helper ───────────────────────────────────────────────────────

export function buildMessage(state: KeyerState): string {
  const parts = [...state.words]
  if (state.currentWord) parts.push(state.currentWord)
  return parts.join(' ')
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

interface UseKeyerOptions {
  manualDotLength: number
  slowMode: boolean
  sidetoneVolume: number
  sidetoneMuted: boolean
}

export function useKeyer(options: UseKeyerOptions) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)
  const letterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wordTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const optionsRef = useRef(options)
  optionsRef.current = options

  const clearTimers = useCallback(() => {
    if (letterTimerRef.current !== null) {
      clearTimeout(letterTimerRef.current)
      letterTimerRef.current = null
    }
    if (wordTimerRef.current !== null) {
      clearTimeout(wordTimerRef.current)
      wordTimerRef.current = null
    }
  }, [])

  const scheduleFlush = useCallback(
    (dotLen: number) => {
      clearTimers()

      const slow = optionsRef.current.slowMode ? 2 : 1
      const letterDelay = letterFlushTimeout(dotLen) * slow
      const wordDelay = wordFlushTimeout(dotLen) * slow

      letterTimerRef.current = setTimeout(() => {
        dispatch({ type: 'FLUSH_LETTER' })
        wordTimerRef.current = setTimeout(() => {
          dispatch({ type: 'FLUSH_WORD' })
        }, wordDelay - letterDelay)
      }, letterDelay)
    },
    [clearTimers]
  )

  const pressStart = useCallback(() => {
    clearTimers()
    const ts = performance.now()
    dispatch({ type: 'PRESS_START', ts })
    startTone(optionsRef.current.sidetoneVolume, optionsRef.current.sidetoneMuted)
  }, [clearTimers])

  const pressEnd = useCallback(() => {
    stopTone()
    const ts = performance.now()
    const { manualDotLength, slowMode } = optionsRef.current
    dispatch({ type: 'PRESS_END', ts, manualDotLength, slowMode })

    // Schedule flush after key-up using current effective dot length
    // We approximate here; actual value will be refined on next press
    scheduleFlush(manualDotLength * (slowMode ? 2 : 1))
  }, [scheduleFlush])

  const reset = useCallback(() => {
    clearTimers()
    stopTone()
    dispatch({ type: 'RESET' })
  }, [clearTimers])

  const eraseLastWord = useCallback(() => {
    clearTimers()
    dispatch({ type: 'ERASE_LAST_WORD' })
  }, [clearTimers])

  const clearProsign = useCallback(() => {
    dispatch({ type: 'CLEAR_PROSIGN' })
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimers()
      stopTone()
    }
  }, [clearTimers])

  return { state, pressStart, pressEnd, reset, eraseLastWord, clearProsign }
}

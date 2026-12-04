import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { initialRhythmState, recordDot, dotLength, resetRhythm } from './rhythm'

const FALLBACK = 150

describe('rhythm', () => {
  it('uses fallback before enough observations', () => {
    const state = recordDot(initialRhythmState(), 100)
    expect(dotLength(state, FALLBACK)).toBe(FALLBACK)
  })

  it('uses EMA after 2 observations', () => {
    let state = initialRhythmState()
    state = recordDot(state, 100)
    state = recordDot(state, 100)
    expect(dotLength(state, FALLBACK)).not.toBe(FALLBACK)
    expect(dotLength(state, FALLBACK)).toBeCloseTo(100, 0)
  })

  it('resets to initial state', () => {
    let state = initialRhythmState()
    state = recordDot(state, 100)
    state = recordDot(state, 100)
    state = resetRhythm()
    expect(dotLength(state, FALLBACK)).toBe(FALLBACK)
  })

  it('ignores out-of-range values', () => {
    const state = recordDot(initialRhythmState(), 10) // below min
    expect(state.observations).toBe(0)
    const state2 = recordDot(initialRhythmState(), 99999) // above max
    expect(state2.observations).toBe(0)
  })

  it('dot length stays in [40, 2000] for any observations (property)', () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer({ min: 40, max: 2000 }), { minLength: 2, maxLength: 50 }),
        (durations) => {
          let state = initialRhythmState()
          for (const d of durations) state = recordDot(state, d)
          const result = dotLength(state, FALLBACK)
          return result >= 40 && result <= 2000
        }
      )
    )
  })
})

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { classifyPress, classifyGap } from './timing'

const DOT = 150

describe('classifyPress', () => {
  it('short press is a dot', () => {
    expect(classifyPress(100, DOT)).toBe('.')
    expect(classifyPress(DOT - 1, DOT)).toBe('.')
  })
  it('long press is a dash', () => {
    expect(classifyPress(DOT * 2, DOT)).toBe('-')
    expect(classifyPress(DOT * 3, DOT)).toBe('-')
  })
})

describe('classifyGap', () => {
  it('tiny gap is a symbol gap', () => {
    expect(classifyGap(50, DOT)).toBe('symbol')
  })
  it('medium gap is a letter gap', () => {
    expect(classifyGap(DOT * 3, DOT)).toBe('letter')
  })
  it('long gap is a word gap', () => {
    expect(classifyGap(DOT * 7, DOT)).toBe('word')
  })
})

describe('classifyPress property', () => {
  it('never returns something other than dot or dash', () => {
    fc.assert(
      fc.property(
        fc.nat({ max: 5000 }),
        fc.integer({ min: 40, max: 2000 }),
        (dur, dot) => {
          const result = classifyPress(dur, dot)
          return result === '.' || result === '-'
        }
      )
    )
  })
})

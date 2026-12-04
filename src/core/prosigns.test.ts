import { describe, it, expect } from 'vitest'
import { detectProsign } from './prosigns'

describe('detectProsign', () => {
  it('detects AR', () => {
    expect(detectProsign('.-.-.')).toBe('AR')
  })
  it('detects HH', () => {
    expect(detectProsign('........')).toBe('HH')
  })
  it('returns null for ordinary letters', () => {
    expect(detectProsign('.-')).toBeNull()
    expect(detectProsign('')).toBeNull()
  })
})

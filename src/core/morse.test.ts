import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { encode, decode, MORSE_TABLE } from './morse'

describe('decode', () => {
  it('decodes every letter in the table', () => {
    for (const [letter, pattern] of Object.entries(MORSE_TABLE)) {
      expect(decode(pattern)).toBe(letter)
    }
  })

  it('returns null for unknown patterns', () => {
    expect(decode('-----.')).toBeNull()
    expect(decode('')).toBeNull()
  })
})

describe('encode', () => {
  it('encodes known letters', () => {
    expect(encode('SOS')).toBe('... --- ...')
    expect(encode('E')).toBe('.')
  })

  it('encodes spaces as /', () => {
    expect(encode('A B')).toBe('.- / -...')
  })

  it('is case-insensitive', () => {
    expect(encode('hello')).toBe(encode('HELLO'))
  })
})

describe('encode/decode round-trip (property)', () => {
  it('every ASCII letter round-trips', () => {
    fc.assert(
      fc.property(
        fc.stringOf(fc.constantFrom(...Object.keys(MORSE_TABLE))),
        (text) => {
          if (text.length === 0) return true
          const patterns = encode(text).split(' ')
          const decoded = patterns.map(decode).join('')
          return decoded === text.toUpperCase()
        }
      )
    )
  })
})

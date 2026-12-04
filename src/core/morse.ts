/**
 * Morse code alphabet table, encoding, and decoding.
 * Pure TypeScript – no DOM, React, or audio imports.
 */

export const MORSE_TABLE: Record<string, string> = {
  A: '.-',
  B: '-...',
  C: '-.-.',
  D: '-..',
  E: '.',
  F: '..-.',
  G: '--.',
  H: '....',
  I: '..',
  J: '.---',
  K: '-.-',
  L: '.-..',
  M: '--',
  N: '-.',
  O: '---',
  P: '.--.',
  Q: '--.-',
  R: '.-.',
  S: '...',
  T: '-',
  U: '..-',
  V: '...-',
  W: '.--',
  X: '-..-',
  Y: '-.--',
  Z: '--..',
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
}

// Reverse lookup: pattern → character
const DECODE_TABLE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_TABLE).map(([ch, pat]) => [pat, ch])
)

/** Encode a string to Morse (space-separated). Returns null for unknown chars. */
export function encode(text: string): string {
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      if (ch === ' ') return '/'
      return MORSE_TABLE[ch] ?? '?'
    })
    .join(' ')
}

/** Decode a Morse pattern (dots and dashes) to a character. */
export function decode(pattern: string): string | null {
  return DECODE_TABLE[pattern] ?? null
}

/** All characters in display order for the spirit board. */
export const BOARD_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
export const BOARD_DIGITS = '0123456789'.split('')

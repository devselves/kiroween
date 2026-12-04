/**
 * Classify press durations and inter-press gaps into Morse symbols and
 * letter/word boundaries.
 *
 * All timing decisions are made here against a single `dotLength` parameter
 * so that callers (components, hooks) never classify timing themselves.
 *
 * Pure TypeScript – no DOM, React, or audio imports.
 */

export type Symbol = '.' | '-'

/** Result of classifying a press duration. */
export function classifyPress(durationMs: number, dotLength: number): Symbol {
  // A dash is any press ≥ 2× dot length
  return durationMs >= dotLength * 2 ? '-' : '.'
}

export type GapKind = 'symbol' | 'letter' | 'word'

/**
 * Classify the gap between the end of one press and the start of the next.
 *   < 2× dot → symbol gap (still building the same letter)
 *   < 5× dot → letter gap (letter is complete, next is a new letter in same word)
 *   ≥ 5× dot → word gap  (letter is complete; a new word starts)
 */
export function classifyGap(gapMs: number, dotLength: number): GapKind {
  if (gapMs < dotLength * 2) return 'symbol'
  if (gapMs < dotLength * 5) return 'letter'
  return 'word'
}

/** How long to wait for the next symbol before we flush the current letter (ms). */
export function letterFlushTimeout(dotLength: number): number {
  return dotLength * 2.5
}

/** How long to wait before we flush a word gap (ms). */
export function wordFlushTimeout(dotLength: number): number {
  return dotLength * 5.5
}

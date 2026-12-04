/**
 * Morse prosign detection.
 *
 * AR  .- -.  ( .-.-.  ) = "speak the message"
 * HH  .... ....  ( ........ ) = "erase last word"
 *
 * Both are sent as a single unbroken letter (no inter-letter gap between the
 * component letters). We detect them by their combined dot-dash pattern.
 *
 * Pure TypeScript – no DOM, React, or audio imports.
 */

export type Prosign = 'AR' | 'HH'

const PROSIGN_TABLE: Record<string, Prosign> = {
  '.-.-.': 'AR',
  '........': 'HH',
}

/** Return the prosign if `pattern` matches one, otherwise null. */
export function detectProsign(pattern: string): Prosign | null {
  return PROSIGN_TABLE[pattern] ?? null
}

export const PROSIGN_PATTERNS: Record<Prosign, string> = {
  AR: '.-.-.',
  HH: '........',
}

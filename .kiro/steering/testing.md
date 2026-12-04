---
inclusion: fileMatch
fileMatchPattern: ["src/core/**", "**/*.test.ts"]
---
# Testing the pure core

Every exported function in `src/core/` has at least one property-based test using fast-check (`fc.assert(fc.property(...))`). Unit tests cover the named examples.

## Morse timing model (the source of truth for thresholds)
For a dot unit `u` (in ms): a dot is 1u, a dash is 3u, the gap inside a letter is 1u, the gap between letters is 3u, and the gap between words is 7u. The classifier splits at 2u (dot vs dash, and intra-letter vs letter gap) and at 5u (letter gap vs word gap).

## Required properties
1. **Round trip**: for any string over the supported alphabet (A–Z, 0–9 and single spaces), `decode(encode(s)) === normalize(s)`.
2. **Encode output alphabet**: `encode` emits only `.`, `-`, the letter separator and the word separator.
3. **Timing classification**: generate the ideal durations for symbols from any unit `u` in `[40, 1200]` ms, with each duration jittered by up to ±20%. The classifier must return the intended symbols and boundaries.
4. **Rhythm estimator**: for presses from a constant `u` with ±20% jitter, the estimate is within 25% of `u` after 10 presses. It never returns `NaN`, `Infinity` or a value ≤ 0 for any input, including empty input.
5. **Prosigns**: an `HH` anywhere erases exactly the last word and nothing else. An `AR` emits one speak action carrying the current message, then clears it.

## Rules
- Tests never touch the DOM, timers, audio or speech. Pass in durations directly.
- When a property fails, keep fast-check's shrunk counterexample as a named regular unit test, so the regression is pinned.
- `npm test` must pass before a task is marked complete.

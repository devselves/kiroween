# Spirit Telegraph

**Kiroween 2026 · Resurrection category**

A one-switch Morse code communicator that resurrects the electric telegraph. Tap out a message on a single key; the letters appear on a Victorian spirit board; the spirits speak the message aloud.

🔗 **Live demo**: https://irfanali.github.io/kiroween/

---

## The 60-second test

1. Open the app.
2. Tap `HELP` in Morse ( `.... . .-.. .--.` ) using Space, Enter, or the on-screen key.
3. Tap `AR` ( `.-.-.` ) — the message is spoken aloud.

No second button, no instructions beyond what's on screen.

## Morse primer

| Symbol | How | Duration |
|--------|-----|----------|
| **·** dot | short press | < 2× dot length |
| **—** dash | long press | ≥ 2× dot length |
| Letter gap | pause | ≥ 2.5× dot length |
| Word gap | longer pause | ≥ 5.5× dot length |

### Prosigns (send as one unbroken letter)

| Prosign | Pattern | Action |
|---------|---------|--------|
| **AR** | `.-.-.` | Speak the message aloud |
| **HH** | `........` | Erase the last word |

## Features (MVP · core items 1–5)

1. **Single-switch input** — Space, Enter, or the giant on-screen key. Short = dot, long = dash.
2. **Decode + spirit board** — each decoded letter glows ecto-green on the board; words build up in the message display.
3. **Speech** — `AR` prosign triggers `window.speechSynthesis` to speak the full message.
4. **One-switch control** — `AR` speaks, `HH` erases the last word. No second button ever needed.
5. **Adaptive timing** — the decoder learns your natural dot length via an exponential moving average. Manual speed slider and slow-mode toggle are the fallback.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vite + React 18 + TypeScript (strict) |
| Styling | Plain CSS with custom properties; no UI kit |
| Audio | Web Audio API (sidetone) + `speechSynthesis` |
| State | `useReducer`; settings in `localStorage` |
| Tests | Vitest + fast-check (property-based) |
| Deploy | GitHub Pages via GitHub Actions |

## Project structure

```
src/
  core/        Pure Morse logic — no React, DOM or audio
    morse.ts       Alphabet table, encode(), decode()
    timing.ts      Press/gap classification
    rhythm.ts      Adaptive dot-length estimator (EMA)
    prosigns.ts    AR and HH detection
    *.test.ts      Unit + property tests
  audio/       Web Audio sidetone + speechSynthesis wrapper
  hooks/       useKeyer, useSpeech, useSettings
  components/  SpiritBoard, TelegraphKey, MessageDisplay, Settings
  styles/      theme.css (design tokens), global.css
```

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173/kiroween/
npm test         # Vitest (single-run, no watch)
npm run build    # Production build → dist/
```

## How Kiro was used

This project was built end-to-end inside **Kiro IDE** (Autopilot mode):

- **Steering** — seven `.kiro/steering/` files (`product.md`, `tech.md`, `structure.md`, `theme.md`, `accessibility.md`, `testing.md`, `submission.md`) defined the product spec, tech stack, visual design system, and accessibility rules. Kiro read them automatically and applied them without prompting.
- **Vibe session** — the entire implementation (core logic, hooks, components, tests, CI) was generated in a single Autopilot session from the steering context.
- **Hooks** — a `PostFileSave` hook can be wired to run `npm test` on every save to `src/core/**.ts`.
- **Property-based tests** — `fast-check` tests in `src/core/*.test.ts` verify that encode/decode round-trips and timing classifiers hold for all valid inputs, not just hand-picked examples.

## License

MIT — see [LICENSE](LICENSE).

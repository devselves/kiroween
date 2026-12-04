---
inclusion: always
---
# Tech

- **Stack**: Vite + React + TypeScript in strict mode. Scaffold with the Vite `react-ts` template and keep the versions it installs. Do not pin versions from memory.
- **Styling**: plain CSS with custom properties: one `theme.css` of design tokens plus one CSS file per component. No Tailwind and no UI kit.
- **Audio**: Web Audio API (`OscillatorNode` + `GainNode`) for key tones. **Speech**: `window.speechSynthesis`.
- **No network at runtime.** No external APIs, CDNs or web fonts. The app must work offline once it has loaded.
- **State**: React state plus one reducer. No state library. Only settings are persisted, in localStorage.
- **Tests**: Vitest for unit tests, plus fast-check for property-based tests of the pure core.
- **Hosting**: static `dist/` on GitHub Pages, deployed by GitHub Actions. Set Vite `base` to `/<repo-name>/`.
- **Commands**: `npm run dev`, `npm run build`, and `npm test`. `npm test` must run `vitest run`, never watch mode.

## Hard constraints
- All Morse logic lives in pure, framework-free TypeScript under `src/core/` with no DOM, React or audio access. That logic covers encoding, decoding, timing classification, rhythm adaptation and prosigns.
- Input handlers record `performance.now()` timestamps and pass the durations into the pure core. Components never classify timing themselves.
- Ask before adding any runtime dependency.

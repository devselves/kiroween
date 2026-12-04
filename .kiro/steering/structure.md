---
inclusion: always
---
# Structure

```
src/
  core/         pure Morse logic; no React, DOM or audio imports
    morse.ts      alphabet table, encode(), decode()
    timing.ts     classify press/gap durations into symbols and letter/word boundaries
    rhythm.ts     adaptive dot-length estimator
    prosigns.ts   AR (speak) and HH (erase) detection
    *.test.ts     unit and property tests, next to the code they test
  audio/        Web Audio sidetone and speechSynthesis wrappers
  hooks/        React hooks that turn input events into core calls (useKeyer, useSpeech, useSettings)
  components/   one folder per component: Component.tsx + Component.css
  styles/       theme.css (design tokens) and global.css
  App.tsx
  main.tsx
```

- **Dependency direction**: components → hooks → core/audio. `core/` never imports from `hooks/`, `components/` or `audio/`.
- **Naming**: component files are PascalCase; all other files are camelCase.
- One component per file, with its CSS next to it.

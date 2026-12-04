---
inclusion: fileMatch
fileMatchPattern: ["src/components/**", "src/styles/**", "**/*.css", "index.html"]
---
# Visual theme: séance parlour and telegraph office

The look is candlelit Victorian: brass, parchment and ink, with one eerie green "ectoplasm" accent for anything the spirits reply. Every spooky element must do a job.

## Design tokens (define them in `src/styles/theme.css`)
| Token | Value | Use |
|---|---|---|
| `--color-void` | `#0d0b10` | page background |
| `--color-parchment` | `#efe6d2` | body text and message text |
| `--color-ash` | `#9a8f80` | secondary text and hints |
| `--color-brass` | `#b08d57` | borders, telegraph key and board lettering |
| `--color-candle` | `#f2a93b` | focus ring and key-down feedback |
| `--color-ecto` | `#7cf5b0` | the decoded letter highlight on the board |
| `--color-blood` | `#e0505a` | the erase (`HH`) feedback and errors |

All text colors pass 4.5:1 on `--color-void`. Do not introduce new colors without checking contrast.

## Type (system fonts only, no web fonts)
- Display and board letters: `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`.
- Morse dots and dashes: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.

## Components and their spooky function
- **Spirit board**: an arc of A–Z with a row of 0–9, laid out like a talking board. Each letter shows its Morse pattern underneath, so the board is the reference chart. When a letter decodes, it glows `--color-ecto` for about 600ms.
- **Board corners**: replace the classic YES/NO corners with the two prosigns, "SPEAK · AR `.-.-.`" and "ERASE · HH `........`". Replace the classic GOOD BYE footer with the current message.
- **Telegraph key**: a large brass key. Pressing it lights a candle flame. The flame's height tracks press duration, so the user can *see* whether a press will count as a dot or a dash before letting go.
- **Planchette**: a small pointer that glides to the last decoded letter. It is decorative and hidden when reduced motion is on.

## Rules
- Use CSS custom properties only. No hard-coded colors in components.
- Animations are CSS only and wrapped in `@media (prefers-reduced-motion: no-preference)`.
- No images of real brands, products or people. Inline SVG drawn for this project is fine.

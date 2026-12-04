---
inclusion: manual
---
# Submission write-up guide (use it with `#submission`)

Use this when drafting the README, the Devpost description or the "How we used Kiro" write-up.

## Accuracy rules
- Only describe Kiro features that were actually used in this repo. Check `.kiro/` (specs, hooks, steering) before claiming anything.
- The first drafts of these steering files were written with Claude Code, before Kiro was installed, and then used and refined in Kiro. Say so plainly.
- Never claim clinical or assistive-technology certification. Call it a prototype.
- Quote real numbers only: test counts, property-test counterexamples that were found, and build times.

## Devpost description structure
1. One line: what it is and who it is for.
2. The problem, in 2–3 sentences: single-switch communication, and Morse as a proven but forgotten method.
3. The features, which match the "Core experience" list in `product.md`.
4. Why it counts as Resurrection: the telegraph of the 1850s plus the browser's audio, speech and adaptive timing.
5. How to try it: the URL, then "tap HELP, then AR".

## "How we used Kiro" sections (fill in only what is true)
- Steering: which inclusion modes were used and why (always, fileMatch, auto, manual), and which one changed Kiro's output the most.
- Spec-driven development: how requirements, design and tasks were structured, and how that compared with vibe coding.
- Agent hooks: which workflows were automated, and what the hooks caught.
- Property-based testing: which requirements got properties, and any real counterexample fast-check found.
- MCP or powers, and the Kiro IDE vs CLI: only if used.

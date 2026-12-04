---
inclusion: auto
name: accessibility
description: Accessibility rules for single-switch input, keyboard focus, screen-reader announcements, contrast, motion, audio and speech. Use when building or changing any UI component, input handling, audio or speech feature.
---
# Accessibility rules

## Single-switch input
- One switch must reach every function. Speak (`AR`) and erase (`HH`) are prosigns, so no feature may require a second button, a pointer or a modifier key.
- Ignore key auto-repeat (`event.repeat === true`). A held key is one press.
- While the key area has focus, Space and Enter act as the switch. Tab and Shift+Tab must still move focus out of it. Never trap focus.
- The on-screen key uses pointer events, so mouse, touch and pen all work. Use `pointerdown` and `pointerup` with pointer capture, so dragging off the key still ends the press.
- Timing must be adjustable (WCAG 2.2.1): adaptive rhythm by default, plus a manual speed slider and a "slow mode" that doubles every threshold.

## Screen readers
- Announce each decoded letter and each completed word in one `aria-live="polite"` region. Never announce individual dots or dashes.
- The spirit board is decorative for assistive technology (`aria-hidden="true"`). The message text is the real content and must be a readable element.
- Every control has a visible label. Icons are never the only label.

## Visual
- Text contrast is at least 4.5:1, and large text and UI components at least 3:1. Use the tokens in `theme.css`, which are already checked.
- Never use color alone to show state: pair it with shape, text or motion.
- Focus rings are always visible: 3px, `--color-candle`.
- Touch targets are at least 44×44px. The main key covers at least 40% of the viewport height on mobile.
- Respect `prefers-reduced-motion`: turn off candle flicker and board glow animations and keep static highlights.

## Audio and speech
- The sidetone has a volume control and a mute toggle. Muting it never mutes speech.
- Speech rate and voice are adjustable and persisted in settings.
- If `speechSynthesis` is unavailable, show the message prominently and say why speech is off. Never fail silently.

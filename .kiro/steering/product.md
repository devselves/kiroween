---
inclusion: always
---
# Product: Spirit Telegraph

A one-switch communicator that resurrects the electric telegraph. The user taps out Morse code on a single key, the message appears letter by letter on a spirit board, and the "spirits" speak it aloud.

Kiroween 2026 category: **Resurrection** (the telegraph and Morse code, rebuilt with today's browser audio, speech and adaptive timing).

## Problem and audience
- Some people can reliably press only one switch: motor impairments, a temporary injury, or hands that are busy. They still need to compose and speak short messages. Morse code is an established single-switch text-entry method, but existing tools are dated, hard to learn, or buried in settings menus.
- Secondary audience: anyone curious to learn Morse.

## Core experience (the 3-minute demo must show every item)
1. **Key**: press and hold one switch (Space, Enter, or the giant on-screen key). A short press is a dot and a long press is a dash.
2. **Decode**: pauses end a letter or a word. Each decoded letter lights up on the spirit board and is announced to screen readers.
3. **Speak**: the composed message is spoken aloud with the browser's built-in speech synthesis.
4. **One switch controls everything**, using real Morse prosigns: `AR` (`.-.-.`) speaks the message and `HH` (`........`, the Morse error signal) erases the last word. No second button is ever required.
5. **Adapt**: the decoder learns the user's own rhythm, so no fixed speed is required. A manual speed setting is the fallback.
6. **Learn** (stretch goal; cut first if time runs short): a practice mode plays a letter and checks the user's answer.

## Theme
A Victorian séance meets a telegraph office. The 1850s Spiritualist movement really did call its medium the "spiritual telegraph". Spooky elements must aid function and never hide it: the spirit board *is* the Morse reference chart, and candle flicker is input feedback.

## Out of scope
- Accounts, a backend, analytics, and any persistence beyond settings in localStorage.
- Medical or clinical claims. Describe it as a prototype communicator, not an assistive-technology product.
- Third-party brand names and trademarks. Call the board a "spirit board" or "talking board", never by a brand name.

## Definition of done
A judge opens the URL, taps out `HELP` then `AR`, and hears "help" spoken within 60 seconds, with no instructions beyond what is on screen.

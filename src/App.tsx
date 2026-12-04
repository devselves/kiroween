import { useEffect, useRef, useState, useCallback } from 'react'
import { SpiritBoard } from './components/SpiritBoard/SpiritBoard'
import { TelegraphKey } from './components/TelegraphKey/TelegraphKey'
import { MessageDisplay } from './components/MessageDisplay/MessageDisplay'
import { Settings } from './components/Settings/Settings'
import { useKeyer, buildMessage } from './hooks/useKeyer'
import { useSettings } from './hooks/useSettings'
import { useSpeech } from './hooks/useSpeech'
import { dotLength as effectiveDotLength } from './core/rhythm'
import './styles/global.css'
import './App.css'

export function App() {
  const { settings, update: updateSettings } = useSettings()
  const { speakText, speechAvailable } = useSpeech(settings.speech)

  const keyerOptions = {
    manualDotLength: settings.manualDotLength * (settings.slowMode ? 2 : 1),
    slowMode: settings.slowMode,
    sidetoneVolume: settings.sidetoneVolume,
    sidetoneMuted: settings.sidetoneMuted,
  }

  const { state, pressStart, pressEnd, reset, eraseLastWord, clearProsign } = useKeyer(keyerOptions)

  // Track press duration for flame
  const [pressDuration, setPressDuration] = useState(0)
  const rafRef = useRef<number | null>(null)

  const updateFlame = useCallback(() => {
    if (state.pressStart !== null) {
      setPressDuration(performance.now() - state.pressStart)
      rafRef.current = requestAnimationFrame(updateFlame)
    } else {
      setPressDuration(0)
    }
  }, [state.pressStart])

  useEffect(() => {
    if (state.keyDown) {
      rafRef.current = requestAnimationFrame(updateFlame)
    } else {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      setPressDuration(0)
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [state.keyDown, updateFlame])

  // Live announce for screen readers
  const [announcement, setAnnouncement] = useState('')
  const prevLetterRef = useRef<string | null>(null)

  useEffect(() => {
    if (state.lastLetter && state.lastLetter !== prevLetterRef.current) {
      prevLetterRef.current = state.lastLetter
      setAnnouncement(state.lastLetter)
    }
  }, [state.lastLetter])

  // Handle prosigns
  useEffect(() => {
    if (!state.prosignFired) return

    if (state.prosignFired === 'AR') {
      const msg = buildMessage(state)
      if (msg.trim()) {
        speakText(msg)
        setAnnouncement(`Speaking: ${msg}`)
      }
    } else if (state.prosignFired === 'HH') {
      eraseLastWord()
      setAnnouncement('Last word erased')
    }
    clearProsign()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.prosignFired])

  // Global Space/Enter keyboard handler (when focus is NOT on the key button)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        pressStart()
      }
    }
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        pressEnd()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [pressStart, pressEnd])

  const message = buildMessage(state)
  const currentDotLength = effectiveDotLength(state.rhythm, settings.manualDotLength)

  return (
    <div className="app">
      {/* Screen reader live region */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="sr-only"
      >
        {announcement}
      </div>

      <header className="app-header">
        <h1 className="app-title">
          <span className="title-deco">✦</span> Spirit Telegraph <span className="title-deco">✦</span>
        </h1>
        <p className="app-subtitle">One switch. Morse code. The spirits speak.</p>
      </header>

      <main className="app-main">
        {/* Spirit board (reference chart) */}
        <div className="board-section">
          <SpiritBoard activeLetter={state.lastLetter} message={message} />
        </div>

        {/* Message readout */}
        <div className="message-section">
          <MessageDisplay
            message={[...state.words].join(' ')}
            currentWord={state.currentWord}
            currentPattern={state.currentPattern}
            speechAvailable={speechAvailable}
          />
        </div>

        {/* Key */}
        <div className="key-section">
          <TelegraphKey
            onPressStart={pressStart}
            onPressEnd={pressEnd}
            keyDown={state.keyDown}
            pressDuration={pressDuration}
            dotLength={currentDotLength}
          />
        </div>

        {/* Settings */}
        <div className="settings-section">
          <Settings settings={settings} onUpdate={updateSettings} />
          <button
            className="reset-btn"
            onClick={reset}
            aria-label="Clear message and start over"
          >
            ✕ Clear
          </button>
        </div>
      </main>

      <footer className="app-footer text-ash">
        <p>
          Kiroween 2026 · <strong>Resurrection</strong> ·{' '}
          <span className="footer-morse font-mono text-brass">... .--. .. .-. .. -</span>
        </p>
      </footer>
    </div>
  )
}

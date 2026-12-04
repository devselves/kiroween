import { useRef, useCallback } from 'react'
import './TelegraphKey.css'

interface Props {
  onPressStart: () => void
  onPressEnd: () => void
  keyDown: boolean
  pressDuration: number  // ms since press started (0 when up)
  dotLength: number      // current effective dot length for flame threshold
}

export function TelegraphKey({ onPressStart, onPressEnd, keyDown, pressDuration, dotLength }: Props) {
  const pointerId = useRef<number | null>(null)
  const keyRef = useRef<HTMLButtonElement>(null)

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault()
      if (pointerId.current !== null) return
      pointerId.current = e.pointerId
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      onPressStart()
    },
    [onPressStart]
  )

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (pointerId.current !== e.pointerId) return
      pointerId.current = null
      onPressEnd()
    },
    [onPressEnd]
  )

  const handlePointerCancel = useCallback(
    (e: React.PointerEvent) => {
      if (pointerId.current !== e.pointerId) return
      pointerId.current = null
      onPressEnd()
    },
    [onPressEnd]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.repeat) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        onPressStart()
      }
    },
    [onPressStart]
  )

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        onPressEnd()
      }
    },
    [onPressEnd]
  )

  const dashThreshold = dotLength * 2
  const flameProgress = keyDown ? Math.min(pressDuration / dashThreshold, 1) : 0
  const flameHeight = 20 + flameProgress * 60  // 20px → 80px

  return (
    <div className="key-area">
      {/* Candle flame feedback */}
      <div className="flame-container" aria-hidden="true">
        <svg
          className={`flame${keyDown ? ' flame--burning' : ''}`}
          viewBox="0 0 40 100"
          width="40"
          style={{ height: `${flameHeight}px`, opacity: keyDown ? 1 : 0 }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="flameGrad" cx="50%" cy="80%" r="60%">
              <stop offset="0%" stopColor="#fff7a0" />
              <stop offset="40%" stopColor="#f2a93b" />
              <stop offset="100%" stopColor="#e0505a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="20" cy="90" rx="12" ry="10" fill="rgba(242,169,59,0.3)" />
          <path
            d="M20 10 C8 30 5 55 10 75 Q15 90 20 95 Q25 90 30 75 C35 55 32 30 20 10 Z"
            fill="url(#flameGrad)"
          />
        </svg>
      </div>

      <button
        ref={keyRef}
        className={`telegraph-key${keyDown ? ' telegraph-key--down' : ''}`}
        aria-label="Telegraph key — hold to send Morse code (Space or Enter)"
        aria-pressed={keyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
      >
        <span className="key-label font-serif">
          {keyDown
            ? pressDuration >= dashThreshold ? '—' : '·'
            : 'PRESS'}
        </span>
        <span className="key-hint text-xs text-ash tracking-wide">Space · Enter · Tap</span>
      </button>

      <p className="key-instructions text-sm text-ash tracking-tight">
        Short press = <strong>·</strong> dot &nbsp;|&nbsp; Long press = <strong>—</strong> dash
        &nbsp;|&nbsp;{' '}
        <span className="prosign-hint font-mono text-ecto">AR</span> to speak
        &nbsp;|&nbsp;{' '}
        <span className="prosign-hint prosign-hint--erase font-mono text-blood">HH</span> to erase
      </p>
    </div>
  )
}

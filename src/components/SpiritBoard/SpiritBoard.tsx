import { useEffect, useRef } from 'react'
import { BOARD_LETTERS, BOARD_DIGITS, MORSE_TABLE } from '../../core/morse'
import './SpiritBoard.css'

interface Props {
  activeLetter: string | null
  message: string
}

export function SpiritBoard({ activeLetter, message }: Props) {
  const activeRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    if (activeLetter && activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [activeLetter])

  function renderCell(ch: string) {
    const pattern = MORSE_TABLE[ch] ?? ''
    const isActive = activeLetter === ch
    return (
      <div
        key={ch}
        className={`board-cell${isActive ? ' board-cell--active' : ''}`}
        aria-hidden="true"
      >
        <span
          className="board-letter font-serif text-brass"
          ref={isActive ? (el) => { activeRef.current = el } : undefined}
        >
          {ch}
        </span>
        <span className="board-morse font-mono text-ash">{pattern}</span>
      </div>
    )
  }

  return (
    <section className="spirit-board" aria-label="Spirit board — Morse reference chart" aria-hidden="true">
      {/* Prosign corners */}
      <div className="board-corner board-corner--tl">
        <span className="corner-label label-caps text-ecto">SPEAK</span>
        <span className="corner-code font-mono text-xs text-ash">
          AR&nbsp;<span className="font-mono">.-.&nbsp;-.</span>
        </span>
      </div>
      <div className="board-corner board-corner--tr">
        <span className="corner-label label-caps text-ecto">ERASE</span>
        <span className="corner-code font-mono text-xs text-ash">
          HH&nbsp;<span className="font-mono">....&nbsp;....</span>
        </span>
      </div>

      {/* Letters arc */}
      <div className="board-letters">
        {BOARD_LETTERS.map(renderCell)}
      </div>

      {/* Digits row */}
      <div className="board-digits">
        {BOARD_DIGITS.map(renderCell)}
      </div>

      {/* Message footer (replaces classic GOODBYE) */}
      <div className="board-message tracking" aria-hidden="true">
        {message || <span className="board-message--empty text-ash">· · ·</span>}
      </div>
    </section>
  )
}

import './MessageDisplay.css'

interface Props {
  message: string
  currentWord: string
  currentPattern: string
  speechAvailable: boolean
}

export function MessageDisplay({ message, currentWord, currentPattern, speechAvailable }: Props) {
  const display = [message, currentWord].filter(Boolean).join(' ')

  return (
    <div className="message-display">
      <div className="message-text font-serif text-parchment tracking" role="status" aria-label="Composed message">
        {display || <span className="message-placeholder text-ash">Tap your message…</span>}
      </div>

      {currentPattern && (
        <div className="current-pattern font-mono text-candle" aria-hidden="true">
          <span className="pattern-label text-ash">current: </span>
          <span>{currentPattern}</span>
        </div>
      )}

      {!speechAvailable && (
        <p className="speech-unavailable text-blood text-sm" role="alert">
          Speech synthesis is not available in this browser. Your message will display but not be spoken.
        </p>
      )}
    </div>
  )
}

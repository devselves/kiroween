import { useCallback } from 'react'
import { speak, cancelSpeech, isSpeechAvailable } from '../audio/speech'
import type { SpeechOptions } from '../audio/speech'

export function useSpeech(options: SpeechOptions) {
  const speakText = useCallback(
    (text: string) => {
      if (!text.trim()) return
      speak(text, options)
    },
    [options]
  )

  return { speakText, cancelSpeech, speechAvailable: isSpeechAvailable() }
}

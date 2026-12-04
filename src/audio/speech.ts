/**
 * speechSynthesis wrapper.
 * Speaks text at an adjustable rate, with a graceful fallback when unavailable.
 */

export interface SpeechOptions {
  rate: number  // 0.5–2.0
  pitch: number // 0.5–2.0
  volume: number // 0–1
}

export const DEFAULT_SPEECH_OPTIONS: SpeechOptions = {
  rate: 0.9,
  pitch: 1.0,
  volume: 1.0,
}

export function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speak(text: string, options: SpeechOptions): void {
  if (!isSpeechAvailable()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = options.rate
  utterance.pitch = options.pitch
  utterance.volume = options.volume
  window.speechSynthesis.speak(utterance)
}

export function cancelSpeech(): void {
  if (isSpeechAvailable()) window.speechSynthesis.cancel()
}

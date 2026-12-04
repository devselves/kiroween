/**
 * Web Audio API sidetone – plays a tone while the key is held down.
 * Volume-controllable, mutable. Muting never affects speech synthesis.
 */

let ctx: AudioContext | null = null
let oscillator: OscillatorNode | null = null
let gainNode: GainNode | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

export function startTone(volume: number, muted: boolean): void {
  if (muted) return
  const ac = getCtx()
  if (ac.state === 'suspended') void ac.resume()

  if (oscillator) return // already playing

  gainNode = ac.createGain()
  gainNode.gain.setValueAtTime(volume, ac.currentTime)
  gainNode.connect(ac.destination)

  oscillator = ac.createOscillator()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(600, ac.currentTime)
  oscillator.connect(gainNode)
  oscillator.start()
}

export function stopTone(): void {
  if (oscillator) {
    try {
      oscillator.stop()
    } catch {
      // already stopped
    }
    oscillator.disconnect()
    oscillator = null
  }
  if (gainNode) {
    gainNode.disconnect()
    gainNode = null
  }
}

import { useState, useEffect } from 'react'
import type { SpeechOptions } from '../audio/speech'
import { DEFAULT_SPEECH_OPTIONS } from '../audio/speech'

export interface Settings {
  manualDotLength: number   // ms, 60–600
  slowMode: boolean         // doubles all thresholds
  sidetoneVolume: number    // 0–1
  sidetoneMuted: boolean
  speech: SpeechOptions
}

const DEFAULT_SETTINGS: Settings = {
  manualDotLength: 150,
  slowMode: false,
  sidetoneVolume: 0.5,
  sidetoneMuted: false,
  speech: DEFAULT_SPEECH_OPTIONS,
}

const STORAGE_KEY = 'spirit-telegraph-settings'

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function save(s: Settings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch {
    // quota exceeded – continue without persisting
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(load)

  useEffect(() => {
    save(settings)
  }, [settings])

  function update(partial: Partial<Settings>) {
    setSettings((prev) => ({ ...prev, ...partial }))
  }

  return { settings, update }
}

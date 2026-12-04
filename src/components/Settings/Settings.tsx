import { useState } from 'react'
import type { Settings as SettingsType } from '../../hooks/useSettings'
import './Settings.css'

interface Props {
  settings: SettingsType
  onUpdate: (partial: Partial<SettingsType>) => void
}

export function Settings({ settings, onUpdate }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="settings-panel">
      <button
        className="settings-toggle"
        aria-expanded={open}
        aria-controls="settings-body"
        onClick={() => setOpen((v) => !v)}
      >
        ⚙ Settings {open ? '▲' : '▼'}
      </button>

      {open && (
        <div id="settings-body" className="settings-body flex-col">
          {/* Manual dot length */}
          <label className="setting-row flex-col">
            <span className="setting-label flex-between text-parchment">
              Speed — dot length
              <span className="setting-value font-mono text-sm text-candle">
                {settings.manualDotLength} ms
              </span>
            </span>
            <input
              type="range"
              min={60}
              max={600}
              step={10}
              value={settings.manualDotLength}
              onChange={(e) => onUpdate({ manualDotLength: Number(e.target.value) })}
              aria-label="Manual dot length in milliseconds"
            />
          </label>

          {/* Slow mode */}
          <label className="setting-row setting-row--check flex-row">
            <input
              type="checkbox"
              checked={settings.slowMode}
              onChange={(e) => onUpdate({ slowMode: e.target.checked })}
              aria-label="Slow mode — doubles all timing thresholds"
            />
            <span className="setting-label text-parchment">Slow mode (doubles all thresholds)</span>
          </label>

          {/* Sidetone volume */}
          <label className="setting-row flex-col">
            <span className="setting-label flex-between text-parchment">
              Sidetone volume
              <span className="setting-value font-mono text-sm text-candle">
                {Math.round(settings.sidetoneVolume * 100)}%
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sidetoneVolume}
              onChange={(e) => onUpdate({ sidetoneVolume: Number(e.target.value) })}
              aria-label="Sidetone volume"
            />
          </label>

          {/* Sidetone mute */}
          <label className="setting-row setting-row--check flex-row">
            <input
              type="checkbox"
              checked={settings.sidetoneMuted}
              onChange={(e) => onUpdate({ sidetoneMuted: e.target.checked })}
              aria-label="Mute sidetone"
            />
            <span className="setting-label text-parchment">Mute sidetone (does not mute speech)</span>
          </label>

          {/* Speech rate */}
          <label className="setting-row flex-col">
            <span className="setting-label flex-between text-parchment">
              Speech rate
              <span className="setting-value font-mono text-sm text-candle">
                ×{settings.speech.rate.toFixed(1)}
              </span>
            </span>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.1}
              value={settings.speech.rate}
              onChange={(e) =>
                onUpdate({ speech: { ...settings.speech, rate: Number(e.target.value) } })
              }
              aria-label="Speech rate"
            />
          </label>
        </div>
      )}
    </div>
  )
}

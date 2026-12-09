import workspace from '../../assets/workspace.webp'
import recordPlayer from '../../assets/record-player.png'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import track from '../../assets/late-night.wav'
import './workspace-record-player.css'

export function WorkspaceRecordPlayer() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    if (open) panel.current?.focus()
  }, [open])

  function hide(stop: boolean) {
    const player = audio.current
    if (stop && player) {
      player.pause()
      player.currentTime = 0
    }
    setOpen(false)
    trigger.current?.focus()
  }

  async function togglePlayback() {
    const player = audio.current
    if (!player) return
    if (!player.paused) {
      player.pause()
      return
    }
    setError(false)
    try {
      await player.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setError(true)
    }
  }

  function seek(seconds: number) {
    const player = audio.current
    if (player && Number.isFinite(player.duration)) {
      player.currentTime = Math.max(0, Math.min(player.duration, player.currentTime + seconds))
    }
  }

  return (
    <>
      <div className="workspace-record-scene">
        <span className="old-coffee-steam-mask" />
        <span className="old-coffee-base-mask" />
        <img className="record-player" src={recordPlayer} alt="" />
        <img className="moved-coffee" src={workspace} alt="" />
        <button ref={trigger} className="workspace-control jukebox-trigger" type="button"
          aria-label={playing ? 'Open jukebox, music playing' : 'Open jukebox'}
          aria-expanded={open} onClick={() => setOpen(true)} />
      </div>
      <audio ref={audio} src={track} preload="metadata" loop
        onPlaying={() => setPlaying(true)} onWaiting={() => setPlaying(false)}
        onPause={() => setPlaying(false)} onError={() => { setError(true); setPlaying(false) }} />
      {open && createPortal(
        <section ref={panel} tabIndex={-1} className="jukebox-panel" role="dialog"
          aria-labelledby="jukebox-title" data-playing={playing}
          onKeyDown={(event) => { if (event.key === 'Escape') hide(true) }}>
          <header className="jukebox-header">
            <h2 id="jukebox-title">Jukebox</h2>
            <button type="button" aria-label="Minimize jukebox" onClick={() => hide(false)}>−</button>
            <button type="button" aria-label="Close jukebox and stop music" onClick={() => hide(true)}>×</button>
          </header>
          <span className="jukebox-disc-label" aria-hidden="true" />
          <div className="jukebox-controls">
            <button type="button" aria-label="Rewind 10 seconds" onClick={() => seek(-10)}>◀◀</button>
            <button type="button" className="jukebox-switch" aria-label="Play music"
              role="switch" aria-checked={playing} onClick={togglePlayback}><span /></button>
            <button type="button" aria-label="Fast forward 10 seconds" onClick={() => seek(10)}>▶▶</button>
          </div>
          {error && <p role="alert">Could not play the track.</p>}
        </section>, document.body)}
    </>
  )
}

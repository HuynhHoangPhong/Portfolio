import workspace from '../../assets/workspace.webp'
import recordPlayer from '../../assets/record-player.png'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import track from '../../assets/late-night.wav'
import sketch from '../../assets/late-night-sketch.wav'
import almostInF from '../../assets/almost-in-f.mp3'
import gymnopedie from '../../assets/gymnopedie-no-1.mp3'
import snowfall from '../../assets/snowfall.mp3'
import './workspace-record-player.css'

const tracks = [
  { title: 'Late Night Study', src: track },
  { title: 'Late Night Sketch', src: sketch },
  { title: 'Almost in F', src: almostInF },
  { title: 'Gymnopédie No. 1', src: gymnopedie },
  { title: 'Snowfall', src: snowfall },
]

export function WorkspaceRecordPlayer() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [tracksOpen, setTracksOpen] = useState(false)
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null)
  const drag = useRef<{ x: number; y: number; id: number } | null>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const trackPicker = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) panel.current?.focus()
  }, [open])

  function move(x: number, y: number) {
    const bounds = panel.current?.getBoundingClientRect()
    if (!bounds) return
    setPosition({
      x: Math.max(0, Math.min(x, document.documentElement.clientWidth - bounds.width)),
      y: Math.max(0, Math.min(y, window.innerHeight - bounds.height)),
    })
  }

  useEffect(() => {
    if (!open) return
    function keepVisible() {
      const bounds = panel.current?.getBoundingClientRect()
      if (bounds) move(bounds.left, bounds.top)
    }
    window.addEventListener('resize', keepVisible)
    return () => window.removeEventListener('resize', keepVisible)
  }, [open])

  function hide(stop: boolean) {
    const player = audio.current
    if (stop && player) {
      player.pause()
      player.currentTime = 0
    }
    if (stop) setPosition(null)
    setTracksOpen(false)
    setOpen(false)
    trigger.current?.focus()
  }

  async function play(player: HTMLAudioElement) {
    setError(false)
    try {
      await player.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setError(true)
    }
  }

  function togglePlayback() {
    const player = audio.current
    if (!player) return
    if (player.paused) void play(player)
    else player.pause()
  }

  function selectTrack(index: number) {
    setTracksOpen(false)
    trackPicker.current?.focus()
    const player = audio.current
    if (!player || index === trackIndex) return
    const resume = !player.paused
    setError(false)
    setPlaying(false)
    setTrackIndex(index)
    player.src = tracks[index].src
    if (resume) void play(player)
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
          style={position ? { left: position.x, top: position.y, translate: 'none' } : undefined}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return
            if (event.target.closest('button, .jukebox-track-list')) return
            const bounds = event.currentTarget.getBoundingClientRect()
            drag.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, id: event.pointerId }
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            const offset = drag.current
            if (offset?.id === event.pointerId) move(event.clientX - offset.x, event.clientY - offset.y)
          }}
          onLostPointerCapture={() => { drag.current = null }}
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return
            if (tracksOpen) {
              setTracksOpen(false)
              trackPicker.current?.focus()
            } else hide(true)
          }}>
          <div className="jukebox-drag-surface" aria-hidden="true" />
          <header className="jukebox-header">
            <button ref={trackPicker} id="jukebox-title" className="jukebox-track-picker" type="button"
              aria-expanded={tracksOpen} onClick={() => setTracksOpen(!tracksOpen)}>
              <span>{tracks[trackIndex].title}</span><span className="jukebox-track-chevron" aria-hidden="true" />
            </button>
            <div className="jukebox-drag" tabIndex={0} aria-label="Move jukebox with arrow keys"
              onKeyDown={(event) => {
                const delta = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key]
                const bounds = panel.current?.getBoundingClientRect()
                if (!delta || !bounds) return
                event.preventDefault()
                move(bounds.left + delta[0], bounds.top + delta[1])
              }} />
            <button className="jukebox-minimize" type="button" aria-label="Minimize jukebox" onClick={() => hide(false)}>−</button>
            <button className="jukebox-close" type="button" aria-label="Close jukebox and stop music" onClick={() => hide(true)}>×</button>
          </header>
          {tracksOpen && (
            <div className="jukebox-track-list" role="group" aria-label="Choose a track">
              {tracks.map(({ title }, index) => (
                <button key={title} type="button" aria-pressed={index === trackIndex} onClick={() => selectTrack(index)}>
                  {title}
                </button>
              ))}
            </div>
          )}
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

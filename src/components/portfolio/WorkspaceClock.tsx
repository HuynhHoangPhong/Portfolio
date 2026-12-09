import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { WorkspaceTimer } from './WorkspaceTimer'
import './workspace-clock.css'

const hoChiMinhClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

const hoChiMinhDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

interface Position { x: number; y: number }

function keepOnScreen(position: Position, panel: HTMLElement): Position {
  const viewport = document.documentElement
  return {
    x: Math.max(0, Math.min(position.x, viewport.clientWidth - panel.offsetWidth)),
    y: Math.max(0, Math.min(position.y, viewport.clientHeight - panel.offsetHeight)),
  }
}

export function WorkspaceClock() {
  const [now, setNow] = useState(() => new Date())
  const [windowState, setWindowState] = useState<'closed' | 'open' | 'minimized'>('closed')
  const [view, setView] = useState<'clock' | 'timer'>('clock')
  const [timerMinutes, setTimerMinutes] = useState<number | null>(null)
  const [position, setPosition] = useState<Position | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const drag = useRef<(Position & { pointerId: number }) | null>(null)
  const time = hoChiMinhClock.format(now)
  const open = windowState === 'open'
  const minimizedTimer = windowState === 'minimized' && timerMinutes !== null
  const face = minimizedTimer
    ? [Math.floor(timerMinutes / 60), timerMinutes % 60].map((part) => String(part).padStart(2, '0')).join(':')
    : time

  useEffect(() => {
    let timer: number

    function sync() {
      window.clearTimeout(timer)
      const now = new Date()
      setNow(now)
      timer = window.setTimeout(sync, 60_000 - (now.getTime() % 60_000))
    }

    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useLayoutEffect(() => {
    const dialog = panel.current
    const anchor = trigger.current
    if (!open || !dialog || !anchor) return
    const rect = anchor.getBoundingClientRect()
    const initial = {
      x: window.matchMedia('(min-width: 64rem)').matches ? rect.left : (document.documentElement.clientWidth - dialog.offsetWidth) / 2,
      y: rect.bottom + 8,
    }
    dialog.focus({ preventScroll: true })
    const clampPosition = () => setPosition((previous) => keepOnScreen(previous ?? initial, dialog))
    const resize = new ResizeObserver(clampPosition)
    resize.observe(dialog)
    clampPosition()
    window.addEventListener('resize', clampPosition)
    return () => {
      window.removeEventListener('resize', clampPosition)
      resize.disconnect()
    }
  }, [open])

  function hidePanel(state: 'closed' | 'minimized') {
    drag.current = null
    setWindowState(state)
    if (state === 'closed') setPosition(null)
    trigger.current?.focus()
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!panel.current || !event.isPrimary || event.button !== 0) return
    const rect = panel.current.getBoundingClientRect()
    drag.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, pointerId: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const offset = drag.current
    if (!offset || offset.pointerId !== event.pointerId || !panel.current) return
    setPosition(keepOnScreen({ x: event.clientX - offset.x, y: event.clientY - offset.y }, panel.current))
  }

  function moveWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const direction = { ArrowUp: [0, -12], ArrowDown: [0, 12], ArrowLeft: [-12, 0], ArrowRight: [12, 0] }[event.key]
    if (!direction || !panel.current) return
    event.preventDefault()
    const rect = panel.current.getBoundingClientRect()
    setPosition(keepOnScreen({ x: rect.left + direction[0], y: rect.top + direction[1] }, panel.current))
  }

  return (
    <div className="workspace-clock-overlay">
      <button
        type="button"
        ref={trigger}
        className="workspace-clock"
        aria-label={minimizedTimer ? `Restore timer, ${face} remaining` : `Open clock, ${time} in Ho Chi Minh City`}
        data-timer={minimizedTimer}
        aria-expanded={open}
        aria-controls="workspace-clock-panel"
        onClick={() => {
          if (open) hidePanel('closed')
          else {
            if (windowState === 'closed') setView('clock')
            setWindowState('open')
          }
        }}
      >
        <span className="workspace-clock-face">
          {minimizedTimer ? <span className="workspace-clock-digits">{face}</span>
            : <time className="workspace-clock-digits" dateTime={`${time}:00+07:00`}>{time}</time>}
        </span>
      </button>
      {createPortal(<section
        id="workspace-clock-panel"
        className="pixel-frame pixel-window workspace-clock-panel"
        role="dialog"
        aria-label="Clock and timer"
        tabIndex={-1}
        ref={panel}
        hidden={!open}
        style={position ? { left: position.x, top: position.y } : undefined}
        onKeyDown={(event) => {
          if (event.key === 'Escape') hidePanel('closed')
        }}
      >
        <div className="clock-panel-header pixel-window-titlebar">
          <div className="clock-panel-title" tabIndex={0} aria-label="Desk Clock, use arrow keys to move"
            onKeyDown={moveWithKeyboard} onPointerDown={startDrag} onPointerMove={moveDrag}
            onLostPointerCapture={() => { drag.current = null }}>
            Desk Clock
          </div>
          <div className="clock-window-actions">
            <button type="button" aria-label="Minimize clock" onClick={() => hidePanel('minimized')}>
              <span className="clock-window-glyph pixel-frame" aria-hidden="true">−</span>
            </button>
            <button type="button" aria-label="Close clock" onClick={() => hidePanel('closed')}>
              <span className="clock-window-glyph pixel-frame" aria-hidden="true">×</span>
            </button>
          </div>
        </div>
        <div role="group" aria-label="Clock mode" className="clock-tabs">
          <button className="pixel-frame" type="button" aria-pressed={view === 'clock'} onClick={() => setView('clock')}>Clock</button>
          <button className="pixel-frame" type="button" aria-pressed={view === 'timer'} onClick={() => setView('timer')}>Timer</button>
        </div>
        <div className="clock-date-view" hidden={view !== 'clock'}>
          <time className="clock-readout" dateTime={`${time}:00+07:00`}>{time}</time>
          <p>{hoChiMinhDate.format(now)}</p>
          <p className="clock-time-zone">Ho Chi Minh City · UTC+7</p>
        </div>
        <WorkspaceTimer hidden={view !== 'timer'} onMinutesChange={setTimerMinutes} />
      </section>, document.body)}
    </div>
  )
}

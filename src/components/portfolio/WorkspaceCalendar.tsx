import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './workspace-calendar.css'

const zone = 'Asia/Ho_Chi_Minh'
const dateKey = new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short' })
const monthLabel = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' })
const dayLabel = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' })
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const storagePrefix = 'portfolio.calendar.checked.'
const dayMs = 86_400_000

type Position = { x: number; y: number }

function isChecked(key: string) {
  try {
    return localStorage.getItem(storagePrefix + key) === 'true'
  } catch {
    return false
  }
}

function fit(position: Position, panel: HTMLElement): Position {
  const { clientWidth, clientHeight } = document.documentElement
  const { width, height } = panel.getBoundingClientRect()
  return {
    x: Math.max(0, Math.min(position.x, clientWidth - width)),
    y: Math.max(0, Math.min(position.y, clientHeight - height)),
  }
}

export function WorkspaceCalendar() {
  const [today, setToday] = useState(() => dateKey.format(new Date()))
  const [year, currentMonth, day] = today.split('-').map(Number)
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 })
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const drag = useRef<(Position & { id: number }) | null>(null)

  const monthIndex = selectedMonth ?? year * 12 + currentMonth - 1
  const viewedYear = Math.floor(monthIndex / 12)
  const month = monthIndex - viewedYear * 12 + 1
  const first = new Date(Date.UTC(viewedYear, month - 1, 1))
  const offset = (first.getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(viewedYear, month, 0)).getUTCDate()
  const todayUtc = Date.UTC(year, currentMonth - 1, day)
  const daysLeft = (Date.UTC(year, 11, 31) - todayUtc) / dayMs

  useEffect(() => {
    let timer: number
    function sync() {
      window.clearTimeout(timer)
      const now = new Date()
      setToday(dateKey.format(now))
      timer = window.setTimeout(sync, 60_000 - now.getTime() % 60_000)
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
    const x = rect.right + 8
    const beside = x + dialog.offsetWidth <= document.documentElement.clientWidth
    setPosition(fit({ x, y: beside ? rect.top : rect.bottom + 8 }, dialog))
    dialog.focus({ preventScroll: true })
    function clamp() {
      if (dialog) setPosition((previous) => fit(previous, dialog))
    }
    const resize = new ResizeObserver(clamp)
    resize.observe(dialog)
    window.addEventListener('resize', clamp)
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', clamp)
    }
  }, [open])

  function close() {
    drag.current = null
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  function toggleToday() {
    if (today !== dateKey.format(new Date())) return
    const next = !(overrides[today] ?? isChecked(today))
    try {
      if (next) localStorage.setItem(storagePrefix + today, 'true')
      else localStorage.removeItem(storagePrefix + today)
    } catch {
      // The check can still be changed for the current page session.
    }
    setOverrides((previous) => ({ ...previous, [today]: next }))
  }

  return (
    <>
      <div className="workspace-calendar-overlay">
        <button
          ref={trigger}
          className="workspace-calendar"
          type="button"
          aria-label={`Open calendar, ${dayLabel.format(todayUtc)}`}
          aria-expanded={open}
          aria-controls={open ? 'workspace-calendar-panel' : undefined}
          onClick={() => {
            if (open) close()
            else {
              setSelectedMonth(null)
              setOpen(true)
            }
          }}
        >
          <span className="calendar-paper" aria-hidden="true">
            <span className="calendar-binding" />
            <span className="calendar-fold" />
          </span>
          <time dateTime={today}>{day}</time>
        </button>
      </div>
      {open && createPortal(
        <section
          ref={panel}
          id="workspace-calendar-panel"
          className="workspace-calendar-panel pixel-frame pixel-window"
          role="dialog"
          aria-labelledby="workspace-calendar-title"
          tabIndex={-1}
          style={{ left: position.x, top: position.y }}
          onKeyDown={(event) => { if (event.key === 'Escape') close() }}
        >
          <header className="calendar-titlebar pixel-window-titlebar">
            <div
              id="workspace-calendar-title"
              className="calendar-drag"
              tabIndex={0}
              aria-label="Calendar, use arrow keys to move"
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0 || !panel.current) return
                const rect = panel.current.getBoundingClientRect()
                drag.current = { id: event.pointerId, x: event.clientX - rect.left, y: event.clientY - rect.top }
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={(event) => {
                const origin = drag.current
                if (origin?.id !== event.pointerId || !panel.current) return
                setPosition(fit({ x: event.clientX - origin.x, y: event.clientY - origin.y }, panel.current))
              }}
              onLostPointerCapture={() => { drag.current = null }}
              onKeyDown={(event) => {
                const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key]
                const dialog = panel.current
                if (!step || !dialog) return
                event.preventDefault()
                setPosition(({ x, y }) => fit({ x: x + step[0], y: y + step[1] }, dialog))
              }}
            >Calendar</div>
            <button className="calendar-close" type="button" aria-label="Close calendar" onClick={close}><span aria-hidden="true" /></button>
          </header>
          <div className="calendar-content">
            <div className="calendar-month">
              <button type="button" aria-label="Previous month" onClick={() => setSelectedMonth((previous) => (previous ?? monthIndex) - 1)}><span aria-hidden="true" /></button>
              <h2 id="calendar-month-label" aria-live="polite">{monthLabel.format(first)}</h2>
              <button type="button" aria-label="Next month" onClick={() => setSelectedMonth((previous) => (previous ?? monthIndex) + 1)}><span aria-hidden="true" /></button>
            </div>
            <div className="calendar-summary">
              <p>{dayLabel.format(todayUtc)}</p>
              <p>{daysLeft} {daysLeft === 1 ? 'day' : 'days'} left</p>
            </div>
            <table aria-labelledby="calendar-month-label">
              <thead><tr>{weekdays.map((weekday) => <th key={weekday} scope="col">{weekday}</th>)}</tr></thead>
              <tbody>
                {Array.from({ length: Math.ceil((offset + count) / 7) }, (_, week) => (
                  <tr key={week}>
                    {weekdays.map((weekday, index) => {
                      const value = week * 7 + index - offset + 1
                      if (value < 1 || value > count) return <td key={weekday} />
                      const key = `${viewedYear}-${String(month).padStart(2, '0')}-${String(value).padStart(2, '0')}`
                      const checked = overrides[key] ?? isChecked(key)
                      const mark = checked && <span className="calendar-check" role="img" aria-label="Checked" />
                      return (
                        <td key={weekday} data-today={key === today}>
                          {key === today ? (
                            <button type="button" aria-pressed={checked} aria-current="date"
                              aria-label={`Today, ${dayLabel.format(todayUtc)}`} onClick={toggleToday}>
                              {value}{mark}
                            </button>
                          ) : <>{value}{mark}</>}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>,
        document.body,
      )}
    </>
  )
}

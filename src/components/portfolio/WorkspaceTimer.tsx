import { useEffect, useState, type FormEvent } from 'react'

const units = [
  { name: 'Hours', max: 99, seconds: 3600 },
  { name: 'Minutes', max: 59, seconds: 60 },
  { name: 'Seconds', max: 59, seconds: 1 },
] as const

function formatCountdown(milliseconds: number) {
  const seconds = Math.ceil(milliseconds / 1000)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}

export function WorkspaceTimer({ hidden, onMinutesChange }: {
  hidden: boolean
  onMinutesChange: (minutes: number | null) => void
}) {
  const [endTime, setEndTime] = useState<number | null>(null)
  const [remaining, setRemaining] = useState<number | null>(null)
  const [error, setError] = useState('')
  const minutes = remaining === null ? null : Math.ceil(remaining / 60_000)

  useEffect(() => {
    onMinutesChange(minutes)
  }, [minutes, onMinutesChange])

  useEffect(() => {
    if (endTime === null) return
    let timer: number

    function tick(deadline: number) {
      const left = Math.max(0, deadline - Date.now())
      setRemaining(Math.ceil(left / 1000) * 1000)
      if (left === 0) {
        setEndTime(null)
        return
      }
      timer = window.setTimeout(() => tick(deadline), left % 1000 || 1000)
    }

    const sync = () => {
      window.clearTimeout(timer)
      tick(endTime)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [endTime])

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (endTime !== null) return
    const form = new FormData(event.currentTarget)
    const duration = remaining && remaining > 0
      ? remaining
      : 1000 * units.reduce((total, unit) => total + Number(form.get(unit.name)) * unit.seconds, 0)
    if (duration <= 0) {
      setError('Enter a duration greater than zero.')
      return
    }
    setError('')
    setRemaining(duration)
    setEndTime(Date.now() + duration)
  }

  function pause() {
    if (endTime === null) return
    setRemaining(Math.max(0, endTime - Date.now()))
    setEndTime(null)
  }

  function reset() {
    setEndTime(null)
    setRemaining(null)
    setError('')
  }

  const pending = remaining !== null && remaining > 0

  return (
    <form hidden={hidden} onSubmit={start} className="clock-timer">
      <div className="clock-readout" role="timer" aria-label="Time remaining">
        {formatCountdown(remaining ?? 0)}
      </div>
      <div className="clock-fields">
        {units.map(({ name, max }) => (
          <label key={name}>
            {name}
            <input name={name} type="number" min="0" max={max} step="1" defaultValue="0" inputMode="numeric" disabled={pending} />
          </label>
        ))}
      </div>
      <div className="clock-actions">
        {endTime !== null
          ? <button key="pause" type="button" className="pixel-frame clock-action-primary" onClick={pause}>Pause</button>
          : <button key="start" type="submit" className="pixel-frame clock-action-primary">{pending ? 'Resume' : 'Start'}</button>}
        <button type="button" className="pixel-frame" onClick={reset}>Reset</button>
      </div>
      {(error || remaining === 0) && (
        <p className="clock-status" role="status">{error || 'Time is up!'}</p>
      )}
    </form>
  )
}

import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'

const directions: Record<string, readonly [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
}

const controls = 'button:not(:disabled), a[href], summary, input:not(:disabled), textarea:not(:disabled)'
const editing = 'input, textarea, select, [contenteditable="true"]'

export function useAdminNavigation(soundEnabled: boolean) {
  const audio = useRef<AudioContext | null>(null)

  useEffect(() => () => {
    void audio.current?.close().catch(() => {})
    audio.current = null
  }, [])

  function beep(confirm: boolean) {
    if (!soundEnabled || typeof AudioContext === 'undefined') return
    try {
      const context = audio.current ??= new AudioContext()
      if (context.state === 'suspended') void context.resume().catch(() => {})
      const oscillator = context.createOscillator()
      const volume = context.createGain()
      const start = context.currentTime
      oscillator.type = 'triangle'
      const end = start + (confirm ? .16 : .085)
      oscillator.frequency.setValueAtTime(confirm ? 659.25 : 523.25, start)
      if (confirm) oscillator.frequency.setValueAtTime(880, start + .055)
      volume.gain.setValueAtTime(.001, start)
      volume.gain.exponentialRampToValueAtTime(confirm ? .055 : .035, start + .009)
      volume.gain.exponentialRampToValueAtTime(.001, end)
      oscillator.connect(volume).connect(context.destination)
      oscillator.start(start)
      oscillator.stop(end + .005)
    } catch {
      // Navigation remains usable if this browser cannot play a sound.
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const vector = directions[event.key]
    if (!vector || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const origin = event.target
    if (!(origin instanceof HTMLElement)) return
    if (origin instanceof HTMLInputElement || origin instanceof HTMLTextAreaElement) {
      const step = vector[1]
      if (!step || !origin.form) return
      if (origin instanceof HTMLTextAreaElement) {
        const edge = step < 0 ? 0 : origin.value.length
        if (origin.selectionStart !== edge || origin.selectionEnd !== edge) return
      }
      const fields = [...origin.form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        'input:not(:disabled), textarea:not(:disabled)',
      )].filter((field) => field.tabIndex >= 0 && field.getClientRects().length > 0)
      const next = fields[fields.indexOf(origin) + step]
      if (next) {
        event.preventDefault()
        next.focus()
        if (!event.repeat) beep(false)
      }
      return
    }
    if (origin.closest(editing)) return
    const [dx, dy] = vector
    const rect = origin.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    let next: HTMLElement | undefined
    let best = Infinity

    for (const candidate of event.currentTarget.querySelectorAll<HTMLElement>(controls)) {
      if (candidate === origin || candidate.tabIndex < 0 || !candidate.getClientRects().length) continue
      const box = candidate.getBoundingClientRect()
      const horizontal = box.left + box.width / 2 - x
      const vertical = box.top + box.height / 2 - y
      const forward = dx * horizontal + dy * vertical
      const sideways = Math.abs(dy * horizontal - dx * vertical)
      if (forward <= 1) continue
      // Prefer the same row or column when several controls are nearby.
      const score = forward + sideways * 2.5
      if (score < best) {
        best = score
        next = candidate
      }
    }
    if (!next) return
    event.preventDefault()
    next.focus()
    if (!event.repeat) beep(false)
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('[data-admin-sound-toggle]')) return
    if (event.target instanceof Element && event.target.closest('button:not(:disabled), a[href], summary')) {
      beep(true)
    }
  }

  return { onKeyDown, onClickCapture }
}

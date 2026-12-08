import { useEffect, useRef, useState } from 'react'
import turn from '../../assets/workspace-turn.webp'
import greet from '../../assets/workspace-greet.webp'
import './workspace-greeting.css'

type Phase = 'idle' | 'turning' | 'greeting' | 'returning'

function greetingAt(hour: number) {
  if (hour >= 5 && hour < 12) return 'Good morning!'
  if (hour >= 12 && hour < 18) return 'Good afternoon!'
  return 'Good evening!'
}

const phaseTiming = {
  turning: { duration: 160, next: 'greeting' },
  greeting: { duration: 2200, next: 'returning' },
  returning: { duration: 160, next: 'idle' },
} as const

export function WorkspaceGreeting() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [message, setMessage] = useState('')
  const hoverTimer = useRef<number | undefined>(undefined)
  const reducedMotion = useRef(false)

  useEffect(() => {
    if (phase === 'idle') return
    const { duration, next } = phaseTiming[phase]
    const nextPhase = phase === 'greeting' && reducedMotion.current ? 'idle' : next
    const timer = window.setTimeout(() => setPhase(nextPhase), duration)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  function startGreeting() {
    window.clearTimeout(hoverTimer.current)
    if (phase !== 'idle') return
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMessage(greetingAt(new Date().getHours()))
    setPhase(reducedMotion.current ? 'greeting' : 'turning')
  }

  return (
    <div className="workspace-greeting" data-phase={phase}>
      <img className="greeting-pose greeting-turn" src={turn} width="64" height="54" alt="" />
      <img className="greeting-pose greeting-facing" src={greet} width="64" height="54" alt="" />
      <button
        type="button"
        className="greeting-trigger"
        aria-label="Say hello to Phong"
        onClick={startGreeting}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse' && phase === 'idle') {
            hoverTimer.current = window.setTimeout(startGreeting, 350)
          }
        }}
        onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
        onPointerCancel={() => window.clearTimeout(hoverTimer.current)}
      />
      <div className={phase === 'greeting' ? 'pixel-frame greeting-bubble' : 'sr-only'} role="status">
        {phase === 'greeting' && (
          <>
            {message}
            <span className="greeting-tail" aria-hidden="true" />
          </>
        )}
      </div>
    </div>
  )
}

import type { CSSProperties } from 'react'
import city from '../../assets/workspace-city.webp'
import './workspace-window.css'

const rainLayers = [
  { depth: 'far', count: 40, duration: 2.15, spread: 1.3, length: 7 },
  { depth: 'near', count: 24, duration: 1.12, spread: .65, length: 10 },
] as const

export function WorkspaceWindow({ isRaining }: { isRaining: boolean }) {
  return (
    <div className="workspace-window" aria-hidden="true">
      <img className="workspace-city" src={city} width="127" height="108" alt="" />
      {isRaining && (
        <div className="window-rain">
          {rainLayers.flatMap(({ depth, count, duration, spread, length }, layer) =>
            Array.from({ length: count }, (_, index) => {
              const offset = ((index * 19 + layer * 11) % 29) / 29
              const left = 1 + ((index + offset) / count) * 98
              const period = duration + (((index * 7) % 11) / 10) * spread
              const phase = ((index * 37 + layer * 43) % 103) / 103
              return (
                <span
                  className={`window-drop window-drop-${depth}`}
                  key={`${depth}-${index}`}
                  style={{
                    left: `${left}%`,
                    '--drop-length': length + (index % 6),
                    '--drop-delay': `-${(period * phase).toFixed(3)}s`,
                    '--drop-period': `${period.toFixed(3)}s`,
                    '--drop-rest': `${Math.round(phase * 100)}%`,
                  } as CSSProperties}
                />
              )
            }),
          )}
        </div>
      )}
    </div>
  )
}

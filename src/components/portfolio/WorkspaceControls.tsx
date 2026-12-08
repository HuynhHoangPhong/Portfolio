import { useEffect, useRef, useState } from 'react'
import lampOff from '../../assets/workspace-lamp-off.webp'
import './workspace-controls.css'

export function WorkspaceControls() {
  const [lampOn, setLampOn] = useState(true)
  const [poodleAwake, setPoodleAwake] = useState(false)
  const sleepTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(sleepTimer.current), [])

  function wakePoodle() {
    window.clearTimeout(sleepTimer.current)
    setPoodleAwake(true)
    sleepTimer.current = window.setTimeout(() => setPoodleAwake(false), 2200)
  }

  return (
    <div className="workspace-controls" data-lamp-on={lampOn} data-poodle-awake={poodleAwake}>
      <img className="workspace-light-off" src={lampOff} width="396" height="172" alt="" />
      <span className="workspace-bulb-off" aria-hidden="true" />
      <button
        type="button"
        className="workspace-control lamp-switch"
        aria-label="Desk lamp"
        aria-pressed={lampOn}
        onClick={() => setLampOn((on) => !on)}
      />
      <button
        type="button"
        className="workspace-control poodle-target"
        aria-label="Say hello to the poodle"
        onClick={wakePoodle}
      />
      <div className={poodleAwake ? 'pixel-frame poodle-bubble' : 'sr-only'} role="status">
        {poodleAwake && (
          <>
            ...wao wao waoo
            <span className="poodle-bubble-tail" aria-hidden="true" />
          </>
        )}
      </div>
    </div>
  )
}

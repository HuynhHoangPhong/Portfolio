import workspace from '../../assets/workspace.webp'
import './workspace-motion.css'

export function WorkspaceMotion() {
  return (
    <div className="workspace-motion" aria-hidden="true">
      <div className="coffee-steam">
        <span />
        <span />
      </div>
      <img className="workspace-motion-layer poodle-breath" src={workspace} alt="" />
      <span className="poodle-eye poodle-eye-left" />
      <span className="poodle-eye poodle-eye-right" />
      <div className="monitor-activity">
        <span className="monitor-code monitor-code-first" />
        <span className="monitor-code monitor-code-second" />
        <span className="monitor-caret" />
      </div>
      <img className="workspace-motion-layer typing-hand typing-hand-left" src={workspace} alt="" />
      <img className="workspace-motion-layer typing-hand typing-hand-right" src={workspace} alt="" />
    </div>
  )
}

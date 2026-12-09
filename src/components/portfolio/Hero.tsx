import { profile } from '../../data/portfolio'
import workspace from '../../assets/workspace.webp'
import workspaceEdge from '../../assets/workspace-edge.webp'
import sguEmblem from '../../assets/sgu-emblem.webp'
import { PixelFire } from '../ui/PixelFire'
import { WorkspaceMotion } from './WorkspaceMotion'
import { WorkspaceGreeting } from './WorkspaceGreeting'
import { WorkspaceControls } from './WorkspaceControls'
import { WorkspaceWindow } from './WorkspaceWindow'
import { WorkspaceClock } from './WorkspaceClock'
import { WorkspaceCalendar } from './WorkspaceCalendar'
import { WorkspaceRecordPlayer } from './WorkspaceRecordPlayer'

export function Hero({ isRaining }: { isRaining: boolean }) {
  return (
    <section aria-labelledby="profile-title" className="hero relative isolate grid items-center gap-5 pt-7 sm:pt-10 lg:gap-0 lg:pt-0">
      <div className="hero-copy relative z-10 min-w-0 lg:py-10">
        <h1 id="profile-title" lang="vi" className="hero-title max-w-[8em] font-pixel text-[clamp(3.5rem,6.3vw,7rem)] leading-none">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-xl text-xl text-muted sm:text-2xl">{profile.major} · {profile.university}</p>
        <a href={`mailto:${profile.email}`} className="nav-link mt-1 inline-flex min-h-11 max-w-full items-center gap-2 text-[clamp(1.05rem,1.6vw,1.4rem)]">
          <span className="mail-icon shrink-0" aria-hidden="true" />
          <span className="[overflow-wrap:anywhere]">Email: {profile.email}</span>
        </a>
        <div className="mt-4">
          <a href="#projects" className="pixel-frame pixel-button fire-trigger inline-flex min-h-13 items-center gap-3 px-6 py-2 font-pixel text-[1.75rem] text-page">
            View projects <span className="pixel-arrow" aria-hidden="true" />
            <PixelFire />
          </a>
        </div>
      </div>
      <div className="hero-art">
        <img className="hero-art-scene" src={workspace} width="396" height="172" alt="" fetchPriority="high" />
        <WorkspaceWindow isRaining={isRaining} />
        <WorkspaceClock />
        <WorkspaceCalendar />
        <WorkspaceControls />
        <WorkspaceRecordPlayer />
        <WorkspaceMotion />
        <img className="hero-art-emblem" src={sguEmblem} width="48" height="54" alt="" />
        <img className="hero-art-edge" src={workspaceEdge} width="1187" height="76" alt="" />
        <WorkspaceGreeting />
      </div>
    </section>
  )
}

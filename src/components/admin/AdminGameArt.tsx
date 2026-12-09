import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react'
import atlas from '../../assets/admin-rpg-atlas.png'

const regions = {
  menu: [45, 52, 74, 69],
  expand: [1557, 51, 79, 69],
  projects: [49, 204, 77, 66],
  laptop: [399, 214, 96, 75],
  skillGroups: [52, 293, 70, 59],
  research: [51, 371, 72, 67],
  profile: [68, 818, 49, 49],
  profileButton: [31, 794, 298, 102],
  profileCompact: [1535, 797, 112, 100],
  editor: [832, 111, 94, 78],
  castle: [30, 558, 299, 230],
  forest: [371, 744, 407, 108],
  editorGroundLeft: [836, 804, 182, 49],
  editorGroundRight: [1308, 823, 126, 31],
  sidebarDivider: [50, 138, 260, 33],
  canopyLeft: [344, 36, 169, 43],
  canopyRight: [1294, 36, 166, 44],
  cover: [914, 615, 74, 55],
} as const

const atlasWidth = 1672
const atlasHeight = 941

// Percent positions are relative to the part of the atlas outside the sprite.
function regionStyle([x, y, width, height]: readonly number[]): CSSProperties {
  return {
    backgroundImage: `url(${atlas})`,
    backgroundSize: `${atlasWidth / width * 100}% ${atlasHeight / height * 100}%`,
    backgroundPosition: `${x / (atlasWidth - width) * 100}% ${y / (atlasHeight - height) * 100}%`,
    aspectRatio: `${width} / ${height}`,
  }
}

export function AdminSprite({ name, className = '' }: { name: keyof typeof regions; className?: string }) {
  return <span className={`admin-sprite ${className}`} data-sprite={name} aria-hidden="true" style={regionStyle(regions[name])} />
}

export function AdminBackdrop() {
  return (
    <div className="admin-backdrop" aria-hidden="true">
      {Array.from({ length: 48 }, (_, index) => (
        <AdminSprite key={index} name={index % 3 === 0 ? 'canopyRight' : 'canopyLeft'} />
      ))}
    </div>
  )
}

const parchment = [[372, 123, 24, 64], [398, 123, 5, 64], [551, 123, 22, 64]] as const

export function AdminHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="admin-art-heading">
      <span className="admin-heading-skin" aria-hidden="true">
        {parchment.map((region, index) => <span key={index} style={regionStyle(region)} />)}
      </span>
      <span className="admin-heading-label">{children}</span>
    </h2>
  )
}

const buttons = {
  mint: [[1249, 752, 21, 68], [1272, 752, 4, 68], [1424, 752, 23, 68]],
  cream: [[1021, 752, 20, 68], [1045, 752, 4, 68], [1219, 752, 22, 68]],
  wood: [[31, 794, 28, 102], [118, 794, 4, 102], [301, 794, 28, 102]],
} as const

export function AdminField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      <span className="admin-field-frame">{children}</span>
    </label>
  )
}

export function AdminButton({
  tone = 'mint', children, className = '', ...props
}: ComponentPropsWithoutRef<'button'> & { tone?: keyof typeof buttons }) {
  return (
    <button {...props} className={`admin-art-button admin-art-button--${tone} ${className}`}>
      <span className="admin-art-button-skin" aria-hidden="true">
        {buttons[tone].map((region, index) => <span key={index} style={regionStyle(region)} />)}
      </span>
      <span className="admin-art-button-label">{children}</span>
    </button>
  )
}

import atlas from '../../assets/admin-rpg-atlas.png'

const corners = {
  topLeft: [9, 12, 32, 34],
  topRight: [1456, 15, 35, 33],
  bottomLeft: [8, 889, 35, 39],
  bottomRight: [1454, 887, 37, 39],
} as const

export function PixelFrameCorners({ inset = false }: { inset?: boolean }) {
  return (
    <div className="pixel-frame-corners" data-inset={inset} aria-hidden="true">
      {Object.entries(corners).map(([corner, [x, y, width, height]]) => (
        <span key={corner} data-sprite={corner} style={{
          backgroundImage: `url(${atlas})`,
          backgroundSize: `${1672 / width * 100}% ${941 / height * 100}%`,
          backgroundPosition: `${x / (1672 - width) * 100}% ${y / (941 - height) * 100}%`,
          aspectRatio: `${width} / ${height}`,
        }} />
      ))}
    </div>
  )
}

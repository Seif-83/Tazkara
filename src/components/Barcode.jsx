import { barRects, seedFrom } from '../lib/codes.js'

export default function Barcode({ seed, width = 600, height = 38 }) {
  const rects = barRects(seedFrom(seed), width, height)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      {rects.map((r) => (
        <rect key={r.key} x={r.x} y="0" width={r.w} height={height} />
      ))}
    </svg>
  )
}

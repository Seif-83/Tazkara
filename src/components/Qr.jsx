import { qrCells, seedFrom } from '../lib/codes.js'

export default function Qr({ seed, px = 3 }) {
  const n = 21
  const cells = qrCells(seedFrom(seed), n)
  const rects = []
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (cells[y][x]) rects.push(<rect key={y + '-' + x} x={x * px} y={y * px} width={px} height={px} />)
  return (
    <svg viewBox={`0 0 ${n * px} ${n * px}`} width="100%" height="100%" shapeRendering="crispEdges" role="img" aria-label="Ticket code">
      {rects}
    </svg>
  )
}

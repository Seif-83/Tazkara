// Deterministic fake QR and barcode drawings, seeded from the order number so a
// ticket always draws the same way. Not a real scannable code.

export function seedFrom(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function prng(seed) {
  let s = (seed || 1) >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function qrCells(seed, n = 21) {
  const rnd = prng(seed)
  const m = Array.from({ length: n }, () => Array.from({ length: n }, () => (rnd() > 0.52 ? 1 : 0)))
  const finder = (oy, ox) => {
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 7; x++) {
        const edge = y === 0 || y === 6 || x === 0 || x === 6
        const core = y >= 2 && y <= 4 && x >= 2 && x <= 4
        m[oy + y][ox + x] = edge || core ? 1 : 0
      }
    for (let y = -1; y < 8; y++)
      for (let x = -1; x < 8; x++) {
        if (y < 0 || x < 0 || y > 6 || x > 6) {
          const yy = oy + y
          const xx = ox + x
          if (yy >= 0 && yy < n && xx >= 0 && xx < n) m[yy][xx] = 0
        }
      }
  }
  finder(0, 0)
  finder(0, n - 7)
  finder(n - 7, 0)
  return m
}

export function barRects(seed, width = 600, height = 38) {
  const rnd = prng(seed)
  const rects = []
  let x = 0
  while (x < width) {
    const w = 1 + Math.floor(rnd() * 4)
    rects.push({ x, w: Math.min(w, width - x) })
    x += w + 1 + Math.floor(rnd() * 3)
  }
  return rects.map((r, i) => ({ ...r, key: i, height }))
}

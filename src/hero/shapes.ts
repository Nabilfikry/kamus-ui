import { BufferGeometry, CylinderGeometry, ExtrudeGeometry, Shape, SphereGeometry, TorusGeometry } from 'three'
import type { Ball } from './physics'

type Tint = 'blue' | 'sky' | 'ink' | 'orange' | 'teal' | 'pink'
interface Part {
  geometry: BufferGeometry
  tint: Tint
}
export interface Piece {
  /** Topik yang dibuka saat benda diklik. */
  slug: string
  /** Tempat asal benda di sekitar pusat; benda selalu pelan-pelan kembali ke sini. */
  home: [x: number, y: number]
  /** Tempatnya di layar sempit. Benda tanpa nilai ini tidak ditampilkan di sana supaya sisanya bisa lebih besar. */
  narrow?: [x: number, y: number]
  scale: number
  parts: Part[]
  balls: Ball[]
}

function rounded(w: number, h: number, r: number) {
  const s = new Shape(), x = w / 2, y = h / 2
  s.moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false)
  s.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

/** Lempeng tebal dengan tepi membulat, berpusat di titik nol. */
function solid(shape: Shape, depth: number, bevel = 0.05) {
  const g = new ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 14 })
  return g.translate(0, 0, -(depth - bevel * 2) / 2)
}
const plate = (w: number, h: number, r: number, depth: number) => solid(rounded(w, h, r), depth)
const disc = (r: number, depth: number) => {
  const s = new Shape()
  s.absarc(0, 0, r, 0, Math.PI * 2, false)
  return solid(s, depth)
}
const polygon = (points: [number, number][]) => {
  const s = new Shape()
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  return s
}
const slice = (from: number, to: number) => {
  const s = new Shape()
  s.absarc(0, 0, 0.92, from, to, false)
  s.absarc(0, 0, 0.44, to, from, true)
  return solid(s, 0.42)
}
const row = (count: number, gap: number, r: number, y = 0): Ball[] =>
  Array.from({ length: count }, (_, i) => [(i - (count - 1) / 2) * gap, y, 0, r])

export const pieces = (): Piece[] => [
  {
    slug: 'switch',
    home: [-2.75, 2.5],
    narrow: [-1.95, 2.55],
    scale: 1.2,
    parts: [
      { geometry: plate(2.3, 1.2, 0.59, 0.5), tint: 'blue' },
      { geometry: disc(0.46, 0.36).translate(0.54, 0, 0.3), tint: 'ink' },
    ],
    balls: row(3, 0.56, 0.6),
  },
  {
    slug: 'card',
    home: [0, 0.45],
    narrow: [0, 0.3],
    scale: 1.3,
    parts: [
      { geometry: plate(1.75, 2.15, 0.2, 0.24), tint: 'ink' },
      { geometry: plate(1.4, 0.95, 0.12, 0.16).translate(0, 0.42, 0.14), tint: 'orange' },
      { geometry: plate(1.4, 0.17, 0.08, 0.12).translate(0, -0.36, 0.14), tint: 'blue' },
      { geometry: plate(0.9, 0.17, 0.08, 0.12).translate(-0.25, -0.7, 0.14), tint: 'sky' },
    ],
    balls: [[-0.4, 0.55, 0, 0.5], [0.4, 0.55, 0, 0.5], [-0.4, -0.55, 0, 0.5], [0.4, -0.55, 0, 0.5], [0, 0, 0, 0.5]],
  },
  {
    slug: 'checkbox',
    home: [-2.75, 0.3],
    narrow: [-2.45, 0.05],
    scale: 1.15,
    parts: [
      { geometry: plate(1.35, 1.35, 0.32, 0.46), tint: 'blue' },
      { geometry: solid(polygon([[-0.42, 0.02], [-0.28, 0.17], [-0.09, -0.03], [0.3, 0.38], [0.44, 0.24], [-0.09, -0.32]]), 0.2, 0.03).translate(0, 0, 0.28), tint: 'ink' },
    ],
    balls: [[0, 0, 0, 0.74]],
  },
  {
    slug: 'pie-chart',
    home: [2.7, 2],
    narrow: [1.95, 2.3],
    scale: 1.25,
    parts: [
      { geometry: slice(0.1, 2.5), tint: 'sky' },
      { geometry: slice(2.62, 4.35), tint: 'pink' },
      { geometry: slice(4.47, 6.26), tint: 'blue' },
    ],
    balls: [[0, 0, 0, 0.88]],
  },
  {
    slug: 'custom-cursor',
    home: [2.6, -0.65],
    narrow: [2.4, -0.25],
    scale: 1.15,
    parts: [{ geometry: solid(polygon([[-0.55, 0.85], [-0.55, -0.6], [-0.2, -0.28], [0.05, -0.85], [0.32, -0.73], [0.08, -0.18], [0.55, -0.16]]), 0.4, 0.07), tint: 'ink' }],
    balls: [[-0.25, 0.3, 0, 0.42], [-0.05, -0.2, 0, 0.42], [0.12, -0.6, 0, 0.28]],
  },
  {
    slug: 'column-chart',
    home: [-1.95, -2.05],
    narrow: [1.6, -2.45],
    scale: 1.2,
    parts: [
      { geometry: plate(0.42, 0.8, 0.1, 0.42).translate(-0.56, -0.4, 0), tint: 'teal' },
      { geometry: plate(0.42, 1.6, 0.1, 0.42).translate(0, 0, 0), tint: 'teal' },
      { geometry: plate(0.42, 1.2, 0.1, 0.42).translate(0.56, -0.2, 0), tint: 'teal' },
    ],
    balls: [[-0.5, -0.4, 0, 0.4], [0, -0.4, 0, 0.42], [0, 0.4, 0, 0.4], [0.5, -0.3, 0, 0.42]],
  },
  {
    slug: 'slider',
    home: [0.35, 3.3],
    scale: 1.05,
    parts: [
      { geometry: plate(2.7, 0.28, 0.13, 0.28), tint: 'ink' },
      { geometry: plate(1.7, 0.34, 0.16, 0.34).translate(-0.5, 0, 0), tint: 'blue' },
      { geometry: new SphereGeometry(0.4, 36, 24).translate(0.35, 0, 0), tint: 'ink' },
    ],
    balls: [...row(5, 0.55, 0.22), [0.35, 0, 0, 0.42]],
  },
  {
    slug: 'button',
    home: [0.95, -2.2],
    narrow: [-1.75, -2.35],
    scale: 1.1,
    parts: [
      { geometry: plate(2.1, 0.86, 0.42, 0.46), tint: 'orange' },
      { geometry: plate(0.95, 0.16, 0.07, 0.14).translate(0, 0, 0.24), tint: 'ink' },
    ],
    balls: row(3, 0.6, 0.45),
  },
  {
    slug: 'bento-grid',
    home: [3.45, -2.95],
    scale: 1.05,
    parts: [
      { geometry: plate(0.95, 1.7, 0.16, 0.3).translate(-0.45, 0, 0), tint: 'sky' },
      { geometry: plate(0.72, 0.8, 0.16, 0.3).translate(0.48, 0.45, 0), tint: 'ink' },
      { geometry: plate(0.72, 0.8, 0.16, 0.3).translate(0.48, -0.45, 0), tint: 'blue' },
    ],
    balls: [[-0.42, 0.42, 0, 0.45], [-0.42, -0.42, 0, 0.45], [0.42, 0.42, 0, 0.45], [0.42, -0.42, 0, 0.45]],
  },
  {
    slug: 'radio-group',
    home: [-4, -1.45],
    scale: 1.05,
    parts: [
      { geometry: new TorusGeometry(0.56, 0.13, 20, 56), tint: 'ink' },
      { geometry: new SphereGeometry(0.3, 32, 20), tint: 'pink' },
    ],
    balls: [[0, 0, 0, 0.68]],
  },
  {
    slug: 'kbd',
    home: [-0.35, -3.65],
    scale: 1,
    parts: [
      { geometry: new CylinderGeometry(0.72, 0.98, 0.6, 4, 1).rotateY(Math.PI / 4).rotateX(Math.PI / 2).toNonIndexed(), tint: 'sky' },
      { geometry: solid(polygon([[-0.24, 0.3], [-0.24, -0.3], [-0.1, -0.3], [-0.1, -0.06], [0.1, -0.3], [0.29, -0.3], [0.03, 0.02], [0.27, 0.3], [0.09, 0.3], [-0.1, 0.09], [-0.1, 0.3]]), 0.14, 0.02).translate(0, 0, 0.32), tint: 'ink' },
    ],
    balls: [[0, 0, 0, 0.68]],
  },
]

export type { Tint }

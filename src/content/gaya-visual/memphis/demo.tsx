import type { Controls } from '@/lib/controls'
const shapes = ['M-14 0l7-9 7 9 7-9 7 9', 'M-12-12h24v24h-24z', 'M0-14L14 11H-14z', 'M-13 0a13 13 0 0126 0', 'M-12-12L12 12M12-12L-12 12', 'M0-12a12 12 0 100 24 12 12 0 000-24']
const colors = ['#f472b6', '#2dd4bf', '#facc15', '#fb923c', '#a78bfa']

export default function Memphis({ density = 40, stroke = 4, back = '#fefce8' }) {
  const cols = Math.ceil(Math.sqrt(density * 1.6)), rows = Math.ceil(density / cols)
  return (
    <section style={{ background: back }} className="relative grid place-items-center overflow-hidden">
      <svg aria-hidden viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="absolute size-full">{Array.from({ length: cols * rows }, (_, i) => { const r = (n: number) => Math.abs(Math.sin((i + 1) * n) * 43758) % 1; return <path key={i} d={shapes[i % 6]} transform={`translate(${((i % cols) + 0.5 + (r(3) - 0.5) * 0.5) * (480 / cols)} ${(Math.floor(i / cols) + 0.5 + (r(7) - 0.5) * 0.5) * (300 / rows)}) rotate(${r(5) * 360})`} fill={i % 6 === 0 || i % 6 === 4 ? 'none' : colors[i % 5]} stroke={i % 6 === 0 || i % 6 === 4 ? colors[(i + 2) % 5] : '#1c1917'} strokeWidth={stroke} strokeLinejoin="round" /> })}</svg>
      <h1 className="relative bg-[#1c1917] px-6 py-4 text-4xl font-black text-[#facc15] shadow-[10px_10px_0_#f472b6]">Pasar Mainan</h1>
    </section>
  )
}

export const controls = {
  density: { type: 'range', label: 'Kerapatan', min: 10, max: 90, step: 5, default: 40 },
  stroke: { type: 'range', label: 'Tebal garis', min: 0, max: 8, step: 1, default: 4, unit: ' px' },
  back: { type: 'color', label: 'Warna latar', default: '#fefce8' },
} satisfies Controls

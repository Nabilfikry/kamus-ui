import type { Controls } from '@/lib/controls'
export default function ExtrudedText({ depth = 14, angle = 45, color = '#fbbf24' }) {
  const rad = (angle * Math.PI) / 180
  const shadow = (n: number) => Array.from({ length: n }, (_, i) => `${(Math.cos(rad) * (i + 1)).toFixed(1)}px ${(Math.sin(rad) * (i + 1)).toFixed(1)}px 0 color-mix(in oklab, ${color} ${Math.max(20, 55 - i * 1.4)}%, #7f1d1d)`).join(', ')
  return (
    <h2 style={{ color, textShadow: shadow(depth) }} className="-rotate-6 text-center text-7xl leading-[1.05] font-black tracking-tight transition-transform duration-300 hover:-translate-y-2 hover:-rotate-3 sm:text-8xl">
      Bakso<br />Pak Tri
    </h2>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Kedalaman', min: 1, max: 40, step: 1, default: 14, unit: ' px' },
  angle: { type: 'range', label: 'Arah', min: 0, max: 180, step: 5, default: 45, unit: ' derajat' },
  color: { type: 'color', label: 'Warna', default: '#fbbf24' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
const palettes: Record<string, string[]> = { hangat: ['#fef3c7', '#f59e0b', '#dc2626', '#0f766e', '#1c1917'], sejuk: ['#ecfeff', '#06b6d4', '#4338ca', '#84cc16', '#0f172a'], manis: ['#fff1f2', '#fb7185', '#a855f7', '#facc15', '#4c0519'] }
const shapes = ['M0 0H50V50Z', 'M0 0A50 50 0 0 1 50 50H0Z', 'M25 0A25 25 0 1 0 25.1 0Z', 'M0 0H50V25H0Z', 'M0 0A25 25 0 0 0 50 0ZM0 25A25 25 0 0 0 50 25Z', 'M0 50A50 50 0 0 1 50 0V50Z']

export default function GeometricPattern({ palette = 'hangat', seed = 7, size = 50 }) {
  const colors = palettes[palette], cols = Math.ceil(800 / size), rows = Math.ceil(600 / size)
  const pick = (i: number, n: number) => Math.floor((Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5) % 1) * n)
  return (
    <svg aria-hidden viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: cols * rows }, (_, i) => { const back = pick(i, 5), front = (back + 1 + pick(i + 999, 4)) % 5; return <g key={i} transform={`translate(${(i % cols) * size} ${Math.floor(i / cols) * size}) scale(${size / 50}) rotate(${pick(i + 55, 4) * 90} 25 25)`}><path d="M0 0H50.5V50.5H0Z" fill={colors[back]} /><path d={shapes[pick(i + 333, 6)]} fill={colors[front]} /></g> })}
    </svg>
  )
}

export const controls = {
  palette: { type: 'select', label: 'Palet', options: ['hangat', 'sejuk', 'manis'], default: 'hangat' },
  seed: { type: 'range', label: 'Benih', min: 1, max: 50, step: 1, default: 7 },
  size: { type: 'range', label: 'Ukuran ubin', min: 25, max: 120, step: 5, default: 50, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function VonRestorff({ special = 1, strength = 1, color = '#ea580c' }) {
  const on = [7, 2, 9, 4, 11, 0, 5, 14, 12, 3, 8, 1]
  return <div className="grid grid-cols-5 gap-4">{Array.from({ length: 15 }, (_, i) => { const mark = on.indexOf(i) > -1 && on.indexOf(i) < special; return <span key={i} style={mark ? { background: color, scale: 1 + strength * 0.25, borderRadius: strength * 24 } : undefined} className="size-11 bg-muted-foreground/35 transition-all duration-300" /> })}</div>
}

export const controls = {
  special: { type: 'range', label: 'Jumlah yang menonjol', min: 0, max: 12, step: 1, default: 1 },
  strength: { type: 'range', label: 'Perbedaan', min: 0, max: 1, step: 0.05, default: 1 },
  color: { type: 'color', label: 'Warna', default: '#ea580c' },
} satisfies Controls

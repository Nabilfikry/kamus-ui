import type { Controls } from '@/lib/controls'
export default function GridPattern({ size = 44, linger = 1.2, color = '#10b981' }) {
  const cells = Array.from({ length: 40 * 24 }, (_, i) => i)
  return (
    <div className="relative overflow-hidden mask-[radial-gradient(ellipse_75%_75%_at_center,black_35%,transparent)]">
      <div aria-hidden className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(40, ${size}px)`, gridAutoRows: size, '--c': color, '--l': `${linger}s` } as React.CSSProperties}>
        {cells.map((i) => <span key={i} style={(i * 7919) % 47 === 0 ? { background: `color-mix(in oklab, ${color} ${20 + (i % 5) * 9}%, transparent)` } : undefined} className="border-r border-b transition-[background] duration-(--l) hover:bg-(--c)! hover:duration-0" />)}
      </div>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran petak', min: 20, max: 100, step: 2, default: 44, unit: ' px' },
  linger: { type: 'range', label: 'Lama padam', min: 0, max: 4, step: 0.1, default: 1.2, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#10b981' },
} satisfies Controls

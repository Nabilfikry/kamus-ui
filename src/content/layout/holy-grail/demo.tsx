import type { Controls } from '@/lib/controls'
export default function HolyGrail({ left = 130, right = 110, gap = 6 }) {
  const box = 'grid place-items-center rounded-lg p-2 text-center font-medium text-black'
  return (
    <div style={{ gap, padding: gap, gridTemplate: `"atas atas atas" 52px "menu isi info" 1fr "bawah bawah bawah" 44px / ${left}px minmax(0, 1fr) ${right}px` }} className="grid">
      <header style={{ gridArea: 'atas' }} className={`${box} bg-chart-3`}>header</header><nav style={{ gridArea: 'menu' }} className={`${box} bg-chart-2`}>nav</nav><main style={{ gridArea: 'isi' }} className={`${box} bg-muted text-foreground!`}>main</main><aside style={{ gridArea: 'info' }} className={`${box} bg-chart-4`}>aside</aside><footer style={{ gridArea: 'bawah' }} className={`${box} bg-chart-6`}>footer</footer>
    </div>
  )
}

export const controls = {
  left: { type: 'range', label: 'Kolom kiri', min: 0, max: 220, step: 5, default: 130, unit: ' px' },
  right: { type: 'range', label: 'Kolom kanan', min: 0, max: 220, step: 5, default: 110, unit: ' px' },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 1, default: 6, unit: ' px' },
} satisfies Controls

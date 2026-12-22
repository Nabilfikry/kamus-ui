import type { Controls } from '@/lib/controls'
export default function Card({ radius = 18, padding = 18, border = true, shadow = false }) {
  return (
    <article
      style={{ borderRadius: radius, padding }}
      className={`relative w-full max-w-64 bg-card ${border ? 'border' : ''} ${shadow ? 'shadow-xl shadow-black/25' : ''}`}
    >
      <div style={{ borderRadius: Math.max(0, radius - padding / 2) }} className="grid h-28 grid-cols-3 overflow-hidden" aria-hidden>
        <span className="bg-chart-3" />
        <span className="bg-chart-4" />
        <span className="bg-chart-5" />
      </div>
      <h3 className="mt-4 font-medium">
        <a href="#kelas" onClick={(e) => e.preventDefault()} className="after:absolute after:inset-0">
          Kelas Warna Dasar
        </a>
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">6 pelajaran, 48 menit</p>
    </article>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Radius', min: 0, max: 32, step: 2, default: 18, unit: ' px' },
  padding: { type: 'range', label: 'Jarak dalam', min: 8, max: 32, step: 2, default: 18, unit: ' px' },
  border: { type: 'toggle', label: 'Garis tepi', default: true },
  shadow: { type: 'toggle', label: 'Bayangan', default: false },
} satisfies Controls

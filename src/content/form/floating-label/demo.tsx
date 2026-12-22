import type { Controls } from '@/lib/controls'
export default function FloatingLabel({ duration = 180, scale = 78 }) {
  return (
    <div className="w-full max-w-72 space-y-4">
      {['Nama lengkap', 'Kota'].map((label) => (
        <div key={label} className="relative">
          <input id={label} placeholder=" " className="peer h-14 w-full rounded-xl border border-input bg-card px-4 pt-4 text-base outline-none focus:border-chart-5 focus:ring-2 focus:ring-chart-5/40" />
          <label
            htmlFor={label}
            style={{ transitionDuration: `${duration}ms`, ['--s' as string]: scale / 100 }}
            className="pointer-events-none absolute top-4 left-4 origin-left -translate-y-2.5 scale-(--s) text-muted-foreground transition-transform peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-2.5 peer-focus:scale-(--s)"
          >
            {label}
          </label>
        </div>
      ))}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0, max: 600, step: 20, default: 180, unit: ' ms' },
  scale: { type: 'range', label: 'Ukuran label', min: 60, max: 100, step: 2, default: 78, unit: ' %' },
} satisfies Controls

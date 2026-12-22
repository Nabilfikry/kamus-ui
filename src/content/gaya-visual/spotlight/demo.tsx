import type { Controls } from '@/lib/controls'

export default function Spotlight({ size = 180, strength = 45, color = '#f97316' }) {
  return (
    <div
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
      }}
      className="relative h-56 w-full max-w-xs overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e14] p-6 text-white"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(${size}px circle at var(--x, 75%) var(--y, 20%), color-mix(in srgb, ${color} ${strength}%, transparent), transparent)`,
        }}
      />
      <div className="relative flex h-full flex-col justify-end">
        <p className="text-lg font-semibold">Pantau suhu sangrai</p>
        <p className="mt-1 text-sm text-white/75">Gerakkan kursor di atas kartu ini.</p>
      </div>
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran cahaya', min: 60, max: 400, step: 10, default: 180, unit: ' px' },
  strength: { type: 'range', label: 'Kekuatan', min: 5, max: 100, step: 5, default: 45, unit: '%' },
  color: { type: 'color', label: 'Warna', default: '#f97316' },
} satisfies Controls

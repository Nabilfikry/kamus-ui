import type { Controls } from '@/lib/controls'

export default function Proximity({ inside = 6, between = 22 }) {
  return (
    <div className="flex w-full max-w-64 flex-col" style={{ gap: between }}>
      {['Nama', 'Kota', 'Nomor telepon'].map((label) => (
        <label key={label} className="flex flex-col text-sm font-medium" style={{ gap: inside }}>
          {label}
          <input className="h-9 rounded-lg border border-input bg-card px-3 text-base" />
        </label>
      ))}
    </div>
  )
}

export const controls = {
  inside: { type: 'range', label: 'Jarak label ke kolom', min: 0, max: 32, step: 2, default: 6, unit: ' px' },
  between: { type: 'range', label: 'Jarak antarkelompok', min: 0, max: 40, step: 2, default: 22, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
const variants = {
  utama: 'bg-primary text-primary-foreground hover:bg-primary/85',
  sekunder: 'bg-muted hover:bg-accent',
  garis: 'border border-input hover:bg-muted',
  polos: 'hover:bg-muted',
}

export default function Buttons({ variant = 'utama', radius = 20, height = 40, disabled = false }) {
  return (
    <button
      disabled={disabled}
      style={{ borderRadius: radius, height, paddingInline: height / 2 }}
      className={`text-sm font-medium transition active:scale-97 disabled:pointer-events-none disabled:opacity-50 ${variants[variant as keyof typeof variants]}`}
    >
      Simpan perubahan
    </button>
  )
}

export const controls = {
  variant: { type: 'select', label: 'Varian', options: ['utama', 'sekunder', 'garis', 'polos'], default: 'utama' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 32, step: 2, default: 20, unit: ' px' },
  height: { type: 'range', label: 'Tinggi', min: 32, max: 64, step: 4, default: 40, unit: ' px' },
  disabled: { type: 'toggle', label: 'Nonaktif', default: false },
} satisfies Controls

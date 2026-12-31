import type { Controls } from '@/lib/controls'
import { useId, type CSSProperties } from 'react'

export default function AnchoredPopover({ side = 'bottom', gap = 8 }) {
  const id = useId()
  return (
    <>
      <button type="button" popoverTarget={id} className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        Bagikan
      </button>
      {/* Tombol pemicu otomatis menjadi jangkar popover-nya. */}
      <div id={id} popover="auto" aria-label="Pilihan bagikan" style={{ positionArea: side, margin: gap } as CSSProperties} className="inset-auto rounded-xl border bg-popover p-3 text-sm text-foreground shadow-lg">
        <p>Salin tautan</p>
        <p className="mt-2">Kirim lewat email</p>
      </div>
    </>
  )
}

export const controls = {
  side: { type: 'select', label: 'Sisi', options: ['bottom', 'top', 'left', 'right'], default: 'bottom' },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 2, default: 8 },
} satisfies Controls

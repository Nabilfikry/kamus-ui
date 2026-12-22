import type { Controls } from '@/lib/controls'
export default function Separator({ label = true, style = 'solid', gap = 16 }) {
  const line = <span className="flex-1 border-t border-input" style={{ borderStyle: style }} />
  return (
    <div className="w-full max-w-64 text-sm font-medium">
      <button className="h-10 w-full rounded-full bg-primary text-primary-foreground">Masuk dengan email</button>
      <div role="separator" style={{ marginBlock: gap }} className="flex items-center gap-3 text-xs text-muted-foreground">
        {line}
        {label && 'atau'}
        {label && line}
      </div>
      <button className="h-10 w-full rounded-full border border-input hover:bg-muted">Masuk dengan passkey</button>
    </div>
  )
}

export const controls = {
  label: { type: 'toggle', label: 'Tulisan', default: true },
  style: { type: 'select', label: 'Garis', options: ['solid', 'dashed', 'dotted'], default: 'solid' },
  gap: { type: 'range', label: 'Jarak', min: 4, max: 40, step: 4, default: 16, unit: ' px' },
} satisfies Controls

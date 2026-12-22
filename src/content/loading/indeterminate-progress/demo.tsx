import type { Controls } from '@/lib/controls'
export default function IndeterminateProgress({ duration = 1.6, height = 5, color = '#ec4899' }) {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border bg-card">
      <style>{'@keyframes jalan { 0% { left: -40%; width: 35% } 50% { width: 60% } 100% { left: 105%; width: 20% } }'}</style>
      <div role="progressbar" aria-label="Memuat halaman" style={{ height }} className="relative overflow-hidden bg-muted"><span style={{ background: color, animation: `jalan ${duration}s cubic-bezier(.5,.1,.4,.9) infinite` }} className="absolute inset-y-0 rounded-full" /></div>
      <div aria-hidden className="space-y-3 p-5 opacity-40"><div className="h-6 w-2/5 rounded bg-muted" /><div className="h-24 rounded-xl bg-muted" /><div className="h-3.5 w-4/5 rounded bg-muted" /><div className="h-3.5 w-3/5 rounded bg-muted" /></div>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.5, max: 5, step: 0.1, default: 1.6, unit: ' detik' },
  height: { type: 'range', label: 'Tebal', min: 2, max: 16, step: 1, default: 5, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#ec4899' },
} satisfies Controls

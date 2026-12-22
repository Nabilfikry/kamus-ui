import type { Controls } from '@/lib/controls'

export default function VisualHierarchy({ hierarchy = true }) {
  const flat = 'text-base'
  return (
    <div className="w-full max-w-64 rounded-2xl border bg-card p-5">
      <p className={hierarchy ? 'text-sm text-muted-foreground' : flat}>Paket Harian</p>
      <p className={hierarchy ? 'mt-1 text-4xl font-semibold tracking-tight' : flat}>Rp79.000</p>
      <p className={hierarchy ? 'mt-2 text-sm text-muted-foreground' : flat}>Dua kantong kopi setiap bulan</p>
      <button className={hierarchy ? 'mt-5 h-10 w-full rounded-full bg-[#0f766e] text-sm font-medium text-white' : flat}>
        Langganan
      </button>
      <button className={hierarchy ? 'mt-1 h-10 w-full text-sm text-muted-foreground' : `block ${flat}`}>Lihat rincian</button>
    </div>
  )
}

export const controls = {
  hierarchy: { type: 'toggle', label: 'Pakai hierarki', default: true },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function SafeArea({ safe = true, inset = 34 }) {
  return (
    <div className="relative h-80 w-44 overflow-hidden rounded-[2rem] border-4 border-foreground bg-[#4c1d95] text-xs font-medium text-white">
      <div style={{ paddingTop: safe ? inset : 6 }} className="flex justify-between bg-[#6d28d9] px-4 pb-2"><span>Album</span><span>Ubah</span></div>
      <div className="grid grid-cols-2 gap-2 p-3">{[1, 2, 3, 4].map((n) => <span key={n} style={{ background: `var(--chart-${n + 1})` }} className="h-16 rounded-xl" />)}</div>
      <div style={{ paddingBottom: safe ? inset * 0.65 : 4 }} className="absolute inset-x-0 bottom-0 bg-[#6d28d9] pt-2 text-center">Tambah foto</div>
      <span className="absolute top-1.5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-full bg-black" />
      <span className="absolute bottom-1.5 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-white" />
    </div>
  )
}

export const controls = {
  safe: { type: 'toggle', label: 'Pakai safe area', default: true },
  inset: { type: 'range', label: 'Ukuran inset', min: 24, max: 48, step: 2, default: 34, unit: ' px' },
} satisfies Controls

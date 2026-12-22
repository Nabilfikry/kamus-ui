import type { Controls } from '@/lib/controls'
export default function StickySidebar({ top = 16, sticky = true }) {
  return (
    <div tabIndex={0} className="overflow-y-auto p-4">
      <div className="grid grid-cols-[1fr_9rem] items-start gap-4 sm:grid-cols-[1fr_13rem]">
        <div className="grid gap-3">{['#fde68a', '#a7f3d0', '#fbcfe8', '#ddd6fe', '#fed7aa', '#a5f3fc'].map((c, i) => <div key={c} style={{ background: c }} className="grid h-32 place-items-center rounded-xl font-medium text-black">Barang {i + 1}</div>)}</div>
        <aside style={{ top }} className={`rounded-xl border p-4 ${sticky ? 'sticky' : ''}`}><p className="text-sm">6 barang</p><p className="text-xl font-semibold">Rp742 rb</p><button className="mt-3 w-full rounded-lg bg-[#c2410c] py-2 text-sm font-semibold text-white">Bayar</button></aside>
      </div>
    </div>
  )
}

export const controls = {
  top: { type: 'range', label: 'Jarak dari atas', min: 0, max: 80, step: 4, default: 16, unit: ' px' },
  sticky: { type: 'toggle', label: 'Menempel', default: true },
} satisfies Controls

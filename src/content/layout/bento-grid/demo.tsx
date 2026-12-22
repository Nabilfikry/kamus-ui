import type { Controls } from '@/lib/controls'

export default function BentoGrid({ gap = 10, radius = 16 }) {
  const cell = 'flex items-end border bg-card p-3 text-sm font-medium'
  return (
    <div className="grid h-60 w-full max-w-xs grid-cols-3 grid-rows-3" style={{ gap }}>
      <div style={{ borderRadius: radius }} className="col-span-2 row-span-2 flex flex-col justify-end bg-[#c2410c] p-4 text-white">
        <span className="text-3xl font-semibold tracking-tight">1.284</span>
        <span className="text-sm">Pesanan bulan ini</span>
      </div>
      <div style={{ borderRadius: radius }} className={cell}>Stok</div>
      <div style={{ borderRadius: radius }} className={cell}>Ulasan</div>
      <div style={{ borderRadius: radius }} className={cell}>Kurir</div>
      <div style={{ borderRadius: radius }} className={`col-span-2 ${cell}`}>Pelanggan tetap</div>
    </div>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak kotak', min: 0, max: 24, step: 1, default: 10, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 32, step: 1, default: 16, unit: ' px' },
} satisfies Controls

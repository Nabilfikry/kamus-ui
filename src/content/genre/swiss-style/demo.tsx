import type { Controls } from '@/lib/controls'
export default function SwissStyle({ grid = false, color = '#dc2626', angle = 0 }) {
  return (
    <section style={{ background: color }} className="relative grid grid-cols-6 grid-rows-6 overflow-hidden p-6 text-white">
      {grid && <div aria-hidden className="pointer-events-none absolute inset-6 grid grid-cols-6 grid-rows-6">{Array.from({ length: 36 }, (_, i) => <span key={i} className="border border-white/40" />)}</div>}
      <h1 style={{ rotate: `${angle}deg` }} className="col-span-6 row-span-4 origin-bottom-left self-end text-[clamp(3rem,17cqw,10rem)] leading-[0.8] font-bold tracking-tighter">Bentuk<br />dan<br />fungsi</h1>
      <div className="col-span-2 row-span-2 self-end"><span aria-hidden className="block aspect-square w-3/4 rounded-full bg-black" /></div>
      <p className="col-span-2 row-span-2 self-end font-medium">Pameran poster<br />1950–1970</p><p className="col-span-2 row-span-2 self-end font-medium">Galeri Kota<br />3 Maret – 9 Mei</p>
    </section>
  )
}

export const controls = {
  grid: { type: 'toggle', label: 'Tampilkan kisi', default: false },
  color: { type: 'color', label: 'Warna', default: '#dc2626' },
  angle: { type: 'range', label: 'Putar judul', min: -20, max: 10, step: 1, default: 0, unit: ' derajat' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const tiles = [['Aceh', 0, 0], ['Sumut', 1, 0], ['Riau', 1, 1], ['Sumbar', 0, 1], ['Jambi', 1, 2], ['Bengkulu', 0, 2], ['Sumsel', 1, 3], ['Lampung', 1, 4], ['Babel', 2, 2], ['Banten', 2, 5], ['Jakarta', 3, 4], ['Jabar', 3, 5], ['Jateng', 4, 5], ['Yogya', 4, 6], ['Jatim', 5, 5], ['Bali', 6, 5], ['NTB', 7, 5], ['NTT', 8, 5], ['Kalbar', 3, 1], ['Kalteng', 4, 2], ['Kaltara', 4, 0], ['Kaltim', 4, 1], ['Kalsel', 5, 2], ['Sulut', 7, 0], ['Gorontalo', 6, 0], ['Sulteng', 6, 1], ['Sulbar', 6, 2], ['Sulsel', 6, 3], ['Sultra', 7, 2], ['Malut', 8, 0], ['Maluku', 8, 2], ['Pabar', 9, 1], ['Papua', 10, 2]] as const
const value = (i: number) => 20 + ((i * 37) % 75)

export default function TileGridMap({ gap = 3, radius = 6 }) {
  const [active, setActive] = useState(11)
  return (
    <figure className="w-full max-w-md text-[10px]">
      <Head title={tiles[active][0]} info={`${value(active)}% desa punya internet cepat (data rekaan)`} />
      <div style={{ gap }} role="group" aria-label="Peta kotak provinsi" className="grid grid-cols-11">
        {tiles.map(([name, col, row], i) => (
          <div key={name} role="img" aria-label={`${name} ${value(i)}%`} {...hit(() => setActive(i))} style={{ gridColumn: col + 1, gridRow: row + 1, borderRadius: radius, background: `color-mix(in oklab, var(--chart-2) ${value(i)}%, var(--muted))` }} className={`grid aspect-square place-items-center font-medium ${i === active ? 'outline-2 outline-foreground' : 'outline-none'}`}>{value(i)}</div>
        ))}
      </div>
    </figure>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Jarak', min: 0, max: 8, step: 1, default: 3, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 20, step: 1, default: 6, unit: ' px' },
} satisfies Controls

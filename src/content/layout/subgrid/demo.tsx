import type { Controls } from '@/lib/controls'
const cards = [['Tenda', 'Muat dua orang.', 'Rp450 rb'], ['Kompor lapangan yang bisa dilipat', 'Menyala saat hujan angin.', 'Rp180 rb'], ['Matras', 'Tebal 5 cm, dan bisa digulung sampai sebesar botol minum.', 'Rp95 rb']]

export default function Subgrid({ active = true, gap = 8 }) {
  return (
    <div style={{ gridTemplateRows: 'repeat(3, auto)', columnGap: 10 }} className="grid w-full grid-cols-3">
      {cards.map(([t, d, p], i) => <article key={t} style={{ background: ['#fde68a', '#a7f3d0', '#fbcfe8'][i], gridRow: 'span 3', gridTemplateRows: active ? 'subgrid' : 'auto auto 1fr', rowGap: gap }} className="grid rounded-xl p-3 text-sm text-black"><h3 className="border-b border-black/30 pb-2 text-base leading-tight font-semibold">{t}</h3><p>{d}</p><b className="self-start border-t border-black/30 pt-2">{p}</b></article>)}
    </div>
  )
}

export const controls = {
  active: { type: 'toggle', label: 'Subgrid', default: true },
  gap: { type: 'range', label: 'Jarak baris', min: 0, max: 24, step: 1, default: 8, unit: ' px' },
} satisfies Controls

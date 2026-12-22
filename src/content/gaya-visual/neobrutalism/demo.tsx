import type { Controls } from '@/lib/controls'

export default function Neobrutalism({ border = 3, shadow = 6, color = '#fbbf24' }) {
  return (
    <div className="grid h-60 w-full max-w-xs place-items-center rounded-3xl bg-[#f4f1e6]">
      <button
        className="px-7 py-4 text-lg font-bold text-black transition-[translate,box-shadow] duration-100 [box-shadow:var(--s)_var(--s)_0_#000] active:translate-(--s) active:[box-shadow:0_0_0_#000]"
        style={{ '--s': `${shadow}px`, border: `${border}px solid #000`, background: color } as React.CSSProperties}
      >
        Pesan sekarang
      </button>
    </div>
  )
}

export const controls = {
  border: { type: 'range', label: 'Tebal garis', min: 1, max: 8, step: 1, default: 3, unit: ' px' },
  shadow: { type: 'range', label: 'Jarak bayangan', min: 0, max: 16, step: 1, default: 6, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#fbbf24' },
} satisfies Controls

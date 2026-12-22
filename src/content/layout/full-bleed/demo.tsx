import type { Controls } from '@/lib/controls'
export default function FullBleed({ measure = 340, bleed = 'penuh' }) {
  const line = <div aria-hidden className="space-y-2">{[96, 100, 88, 60].map((w) => <span key={w} style={{ width: `${w}%` }} className="block h-2.5 rounded bg-muted-foreground/40" />)}</div>
  return (
    <article style={{ gridTemplateColumns: `[penuh-start] minmax(1rem, 1fr) [lebar-start] minmax(0, 3rem) [isi-start] min(${measure}px, 100% - 2rem) [isi-end] minmax(0, 3rem) [lebar-end] minmax(1rem, 1fr) [penuh-end]` }} className="grid content-start gap-y-5 overflow-y-auto py-6 *:[grid-column:isi]">
      <h1 className="text-3xl font-semibold tracking-tight">Sungai yang berpindah</h1>{line}
      <svg role="img" aria-label="Sungai berkelok dari udara" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" style={{ gridColumn: bleed }} className="h-40 w-full bg-[#4d7c0f]"><path d="M-10 90Q60 0 130 60T270 50T410 40" fill="none" stroke="#5eead4" strokeWidth="26" /><path d="M-10 90Q60 0 130 60T270 50T410 40" fill="none" stroke="#fde68a" strokeWidth="3" strokeDasharray="30 18" /></svg>{line}
    </article>
  )
}

export const controls = {
  measure: { type: 'range', label: 'Lebar teks', min: 200, max: 600, step: 10, default: 340, unit: ' px' },
  bleed: { type: 'select', label: 'Lebar gambar', options: ['isi', 'lebar', 'penuh'], default: 'penuh' },
} satisfies Controls

import type { Controls } from '@/lib/controls'

export default function HandDrawn({ wobble = 24 }) {
  return (
    <div style={{ borderRadius: `${wobble * 8}px ${wobble}px ${wobble * 7}px ${wobble}px / ${wobble}px ${wobble * 7}px ${wobble}px ${wobble * 8}px` }} className="w-64 -rotate-1 border-2 border-foreground p-6 font-['Comic_Sans_MS',cursive]">
      <p className="text-2xl">Catatan hari ini</p>
      <svg viewBox="0 0 200 10" aria-hidden className="w-40 text-chart-3"><path d="M2 7 C 40 2, 60 9, 100 5 S 170 3, 198 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      <p className="mt-2 text-sm">Sedikit miring itu justru enak dilihat.</p>
    </div>
  )
}

export const controls = {
  wobble: { type: 'range', label: 'Goyangan garis', min: 4, max: 32, step: 2, default: 24 },
} satisfies Controls

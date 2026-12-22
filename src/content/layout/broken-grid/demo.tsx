import type { Controls } from '@/lib/controls'
export default function BrokenGrid({ overlap = 1, shift = 34 }) {
  return (
    <section className="grid grid-cols-12 grid-rows-6 gap-2 overflow-hidden bg-[#fef2f2] p-5 text-[#450a0a]">
      <span aria-hidden style={{ gridColumn: `4 / 13`, gridRow: '1 / 5', translate: `0 ${-shift * 0.3}px` }} className="bg-[#f97316]" />
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ gridColumn: `1 / ${5 + overlap}`, gridRow: '2 / 6', translate: `0 ${shift * 0.4}px` }} className="size-full bg-[#fecaca]"><circle cx="50" cy="42" r="20" fill="#7f1d1d" /><path d="M14 100q4-36 36-36t36 36z" fill="#7f1d1d" /></svg>
      <h1 style={{ gridColumn: `${5 - overlap + 1} / 13`, gridRow: '4 / 7', translate: `${shift * 0.5}px 0` }} className="relative self-center text-[clamp(2.25rem,11cqw,5.5rem)] leading-[0.85] font-bold tracking-tighter">Musim yang miring</h1>
    </section>
  )
}

export const controls = {
  overlap: { type: 'range', label: 'Tumpang tindih', min: 0, max: 3, step: 1, default: 1, unit: ' kolom' },
  shift: { type: 'range', label: 'Pergeseran', min: 0, max: 90, step: 2, default: 34, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function FrutigerAero({ gloss = 0.75, hue = 130 }) {
  return (
    <div className="relative grid h-72 w-full max-w-sm place-items-center overflow-hidden rounded-3xl bg-[linear-gradient(#38bdf8,#e0f2fe_62%,#84cc16_63%,#3f6212)]">
      {[[14, 20, 46], [78, 14, 30], [84, 54, 60], [8, 60, 26], [62, 32, 16]].map(([x, y, s]) => <span key={x} aria-hidden style={{ left: `${x}%`, top: `${y}%`, width: s, height: s }} className="absolute -translate-1/2 rounded-full bg-[radial-gradient(circle_at_32%_28%,white_6%,#fff3_24%,#fff1_60%,#fff9)] shadow-[inset_0_0_8px_#fff9]" />)}
      <button style={{ background: `linear-gradient(hsl(${hue} 80% 62%), hsl(${hue} 90% 30%))` }} className="relative overflow-hidden rounded-full border border-white/70 px-12 py-5 text-2xl font-semibold text-white shadow-[0_8px_18px_#0005,inset_0_-6px_14px_#fff5] [text-shadow:0_1px_3px_#000c]"><span aria-hidden style={{ opacity: gloss }} className="absolute inset-x-3 top-1 h-[44%] rounded-full bg-linear-to-b from-white to-white/10" /><span className="relative">Putar lagu</span></button>
    </div>
  )
}

export const controls = {
  gloss: { type: 'range', label: 'Kilau', min: 0, max: 1, step: 0.05, default: 0.75 },
  hue: { type: 'range', label: 'Rona', min: 0, max: 360, step: 10, default: 130, unit: ' derajat' },
} satisfies Controls

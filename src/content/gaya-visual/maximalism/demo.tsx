import type { Controls } from '@/lib/controls'
const pattern: Record<string, string> = { garis: 'repeating-linear-gradient(45deg,#be185d 0 14px,#fbbf24 14px 28px)', titik: 'radial-gradient(#7c2d12 28%,#fb923c 30%) 0 0/34px 34px', kotak: 'repeating-conic-gradient(#0f766e 0 25%,#fef3c7 0 50%) 0 0/48px 48px', zigzag: 'linear-gradient(135deg,#4c1d95 25%,transparent 25%) 0 0/30px 30px,linear-gradient(225deg,#4c1d95 25%,#f9a8d4 25%) 0 0/30px 30px' }

export default function Maximalism({ tilt = 5, patterns = 4 }) {
  const names = Object.keys(pattern).slice(0, patterns)
  return (
    <section className="relative overflow-hidden bg-[#fbbf24]">
      <div aria-hidden className="absolute -inset-10 grid grid-cols-3 grid-rows-3">{Array.from({ length: 9 }, (_, i) => <span key={i} style={{ background: pattern[names[(i * 2 + Math.floor(i / 3)) % names.length]], borderRadius: i % 4 === 1 ? '50%' : i % 4 === 3 ? '0 50% 0 50%' : 0 }} />)}</div>
      <h1 style={{ rotate: `${-tilt}deg` }} className="absolute top-1/2 left-1/2 w-max -translate-1/2 bg-[#dc2626] px-7 py-5 text-center text-[clamp(2rem,10cqw,5rem)] leading-[0.85] font-black tracking-tighter text-white ring-8 ring-[#1c1917]">LAPAR<br />MATA</h1>
      <p style={{ rotate: `${tilt * 2}deg` }} className="absolute right-[6%] bottom-[8%] grid size-28 place-items-center rounded-full bg-[#fef3c7] text-center leading-tight font-bold text-[#1c1917] ring-6 ring-[#1c1917]">Buka sampai habis</p>
    </section>
  )
}

export const controls = {
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 20, step: 1, default: 5, unit: ' derajat' },
  patterns: { type: 'range', label: 'Jumlah pola', min: 1, max: 4, step: 1, default: 4 },
} satisfies Controls

import type { Controls } from '@/lib/controls'

export default function Dopamine({ radius = 32, tilt = 3 }) {
  return (
    <div style={{ borderRadius: radius, rotate: `-${tilt}deg` }} className="w-64 bg-[#ff3ea5] p-6 text-[#1b0033] shadow-[10px_10px_0_#ffd60a]">
      <p className="text-4xl leading-none font-black">Hari seru!</p>
      <p className="mt-3 text-sm font-semibold">Koleksi baru penuh warna.</p>
      <button type="button" className="mt-4 rounded-full bg-[#1b0033] px-4 py-2 text-sm font-bold text-[#ffd60a]">Lihat koleksi</button>
    </div>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Sudut', min: 0, max: 48, step: 4, default: 32, unit: 'px' },
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 10, step: 1, default: 3 },
} satisfies Controls

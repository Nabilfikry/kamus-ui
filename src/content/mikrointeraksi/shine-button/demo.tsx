import type { Controls } from '@/lib/controls'
export default function ShineButton({ duration = 0.7, tilt = 20, color = '#be185d' }) {
  return (
    <button style={{ background: color }} className="group relative overflow-hidden rounded-full px-8 py-4 text-lg font-semibold text-white">
      Pesan meja
      <span aria-hidden style={{ transitionDuration: `${duration}s`, transform: `skewX(-${tilt}deg)` }} className="absolute inset-y-0 -left-1/2 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent transition-[left] ease-out group-hover:left-[120%] group-focus-visible:left-[120%]" />
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 2, step: 0.1, default: 0.7, unit: ' detik' },
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 50, step: 5, default: 20, unit: ' derajat' },
  color: { type: 'color', label: 'Warna', default: '#be185d' },
} satisfies Controls

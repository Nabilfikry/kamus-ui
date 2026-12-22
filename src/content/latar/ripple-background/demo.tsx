import type { Controls } from '@/lib/controls'
export default function RippleBackground({ rings = 5, duration = 5, color = '#14b8a6' }) {
  return (
    <div className="relative grid place-items-center overflow-hidden bg-[#042f2e]">
      <style>{'@keyframes sebar { from { scale: .08; opacity: 1 } to { scale: 1; opacity: 0 } }'}</style>
      {Array.from({ length: rings }, (_, i) => <span key={i} aria-hidden style={{ background: `radial-gradient(circle, transparent 40%, ${color}66)`, borderColor: color, animation: `sebar ${duration}s linear ${(-i * duration) / rings}s infinite` }} className="absolute aspect-square w-[130%] max-w-3xl rounded-full border motion-reduce:[animation-play-state:paused]!" />)}
      <p role="status" className="relative rounded-full bg-white px-5 py-2.5 font-medium text-black">Mencari perangkat</p>
    </div>
  )
}

export const controls = {
  rings: { type: 'range', label: 'Jumlah cincin', min: 1, max: 12, step: 1, default: 5 },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 15, step: 0.5, default: 5, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#14b8a6' },
} satisfies Controls

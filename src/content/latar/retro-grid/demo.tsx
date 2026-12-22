import type { Controls } from '@/lib/controls'
export default function RetroGrid({ angle = 72, size = 54, duration = 1.6 }) {
  return (
    <div aria-hidden className="relative overflow-hidden bg-[linear-gradient(#1a0b2e_10%,#4c1d95_38%,#be185d_52%)]">
      <style>{`@keyframes maju { to { background-position: 0 ${size}px } }`}</style>
      <div className="absolute top-[18%] left-1/2 aspect-square h-[44%] -translate-x-1/2 rounded-full bg-[linear-gradient(#fde047,#f43f5e)] mask-[linear-gradient(black_55%,transparent_55%_58%,black_58%_68%,transparent_68%_72%,black_72%_80%,transparent_80%_86%,black_86%)]" />
      <div style={{ perspective: 220, perspectiveOrigin: '50% 0' }} className="absolute inset-x-0 top-1/2 bottom-0 overflow-hidden bg-[#12061f]">
        <div style={{ transform: `rotateX(${angle}deg)`, backgroundImage: 'linear-gradient(90deg, #f0abfc 2px, transparent 2px), linear-gradient(#f0abfc 2px, transparent 2px)', backgroundSize: `${size}px ${size}px`, animation: `maju ${duration}s linear infinite` }} className="absolute -inset-x-full top-0 h-[600%] origin-top motion-reduce:[animation:none]!" />
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-[#12061f] to-transparent" />
      </div>
    </div>
  )
}

export const controls = {
  angle: { type: 'range', label: 'Kemiringan', min: 40, max: 85, step: 1, default: 72, unit: ' derajat' },
  size: { type: 'range', label: 'Ukuran petak', min: 20, max: 120, step: 2, default: 54, unit: ' px' },
  duration: { type: 'range', label: 'Durasi satu petak', min: 0.3, max: 6, step: 0.1, default: 1.6, unit: ' detik' },
} satisfies Controls

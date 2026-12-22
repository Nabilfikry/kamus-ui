import type { Controls } from '@/lib/controls'
export default function SquashStretch({ amount = 0.35, duration = 0.9, height = 150 }) {
  return (
    <div role="img" aria-label="Bola memantul" className="relative h-64 w-52">
      <style>{`@keyframes pantul { 0%, 100% { translate: 0 0; scale: ${1 + amount} ${1 - amount}; animation-timing-function: cubic-bezier(.2,.7,.4,1) } 12% { translate: 0 -8%; scale: ${1 - amount * 0.5} ${1 + amount * 0.6} } 50% { translate: 0 ${-height}px; scale: 1; animation-timing-function: cubic-bezier(.6,0,.8,.3) } 90% { translate: 0 -8%; scale: ${1 - amount * 0.5} ${1 + amount * 0.6} } }
        @keyframes bayang { 0%, 100% { scale: 1.2 1; opacity: .5 } 50% { scale: .5 1; opacity: .15 } }`}</style>
      <span style={{ animation: `bayang ${duration}s infinite` }} className="absolute bottom-2 left-1/2 h-3 w-24 -translate-x-1/2 rounded-[50%] bg-foreground motion-reduce:[animation:none]!" />
      <span style={{ animation: `pantul ${duration}s infinite` }} className="absolute bottom-3 left-1/2 -ml-10 size-20 origin-bottom rounded-full bg-[radial-gradient(circle_at_35%_30%,#fda4af,#e11d48_60%)] motion-reduce:[animation:none]!" />
    </div>
  )
}

export const controls = {
  amount: { type: 'range', label: 'Kekenyalan', min: 0, max: 0.6, step: 0.05, default: 0.35 },
  duration: { type: 'range', label: 'Durasi', min: 0.4, max: 3, step: 0.1, default: 0.9, unit: ' detik' },
  height: { type: 'range', label: 'Tinggi lompatan', min: 20, max: 170, step: 10, default: 150, unit: ' px' },
} satisfies Controls

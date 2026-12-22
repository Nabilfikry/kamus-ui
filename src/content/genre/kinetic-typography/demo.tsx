import type { Controls } from '@/lib/controls'
export default function KineticTypography({ amount = 40, duration = 4, color = '#a3e635' }) {
  return (
    <section style={{ background: color }} className="relative flex flex-col justify-center overflow-hidden text-black">
      <style>{'@keyframes geser-huruf { from { transform: translateX(calc(var(--g) * -1)) scaleY(.55) } to { transform: translateX(var(--g)) scaleY(1.25) } }'}</style>
      <h1 className="sr-only">Festival Bunyi</h1>
      <div aria-hidden className="grid">{Array.from({ length: 7 }, (_, i) => <p key={i} style={{ '--g': `${amount}px`, animation: `geser-huruf ${duration}s ease-in-out ${-i * 0.32}s infinite alternate`, WebkitTextStroke: i % 2 ? '2px black' : undefined, color: i % 2 ? 'transparent' : undefined } as React.CSSProperties} className="text-center text-[15cqw] leading-[0.86] font-black tracking-tighter whitespace-nowrap motion-reduce:[animation:none]!">FESTIVAL BUNYI</p>)}</div>
      <p className="absolute right-4 bottom-4 bg-black px-3 py-2 font-semibold text-white">7 dan 8 Maret, Bandung</p>
    </section>
  )
}

export const controls = {
  amount: { type: 'range', label: 'Jarak geser', min: 0, max: 140, step: 5, default: 40, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 12, step: 0.5, default: 4, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#a3e635' },
} satisfies Controls

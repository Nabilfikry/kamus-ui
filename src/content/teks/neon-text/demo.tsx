import type { Controls } from '@/lib/controls'
export default function NeonText({ glow = 22, flicker = true, color = '#f472b6' }) {
  const shadow = [0.15, 0.5, 1, 2].map((k) => `0 0 ${glow * k}px ${color}`).join(', ')
  return (
    <div className="grid w-full max-w-md place-items-center rounded-2xl bg-[#160f1c] py-14">
      <style>{'@keyframes kedip { 0%, 91%, 94%, 97%, 100% { opacity: 1 } 92%, 95.5% { opacity: 0.35 } }'}</style>
      <h2 style={{ textShadow: shadow, animation: flicker ? 'kedip 5s linear infinite' : undefined }} className="text-6xl font-light tracking-wide text-[#fff5fb] italic motion-reduce:[animation:none]!">warung</h2>
      <p style={{ textShadow: `0 0 ${glow * 0.7}px #22d3ee` }} className="mt-3 text-lg text-cyan-100">buka sampai pagi</p>
    </div>
  )
}

export const controls = {
  glow: { type: 'range', label: 'Kekuatan cahaya', min: 0, max: 50, step: 1, default: 22, unit: ' px' },
  flicker: { type: 'toggle', label: 'Berkedip', default: true },
  color: { type: 'color', label: 'Warna', default: '#f472b6' },
} satisfies Controls

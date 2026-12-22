import type { Controls } from '@/lib/controls'
export default function GlowButton({ blur = 24, opacity = 0.7, duration = 6 }) {
  return (
    <button className="group relative rounded-full bg-neutral-950 px-9 py-4 text-lg font-semibold text-white">
      <style>{'@keyframes hue { to { filter: blur(var(--b)) hue-rotate(360deg) } }'}</style>
      <span aria-hidden style={{ '--b': `${blur}px`, opacity, filter: `blur(${blur}px)`, animation: `hue ${duration}s linear infinite` } as React.CSSProperties} className="absolute -inset-1.5 -z-10 rounded-full bg-[linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6,#06b6d4)] transition-[inset] duration-300 group-hover:-inset-4 motion-reduce:[animation:none]!" />
      <span aria-hidden className="absolute -inset-0.5 -z-10 rounded-full bg-[linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6,#06b6d4)]" /><span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-neutral-950" />
      Dengarkan lagunya
    </button>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Kabur', min: 4, max: 60, step: 2, default: 24, unit: ' px' },
  opacity: { type: 'range', label: 'Kekuatan', min: 0.1, max: 1, step: 0.05, default: 0.7 },
  duration: { type: 'range', label: 'Putaran warna', min: 1, max: 20, step: 1, default: 6, unit: ' detik' },
} satisfies Controls

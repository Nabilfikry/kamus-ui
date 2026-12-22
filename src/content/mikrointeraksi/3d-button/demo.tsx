import type { Controls } from '@/lib/controls'
export default function PushButton({ depth = 9, speed = 90, color = '#84cc16' }) {
  return (
    <button style={{ '--d': `${depth}px`, background: `color-mix(in oklab, ${color} 62%, black)`, paddingBottom: depth } as React.CSSProperties} className="group rounded-3xl select-none">
      <span style={{ background: color, transitionDuration: `${speed}ms` }} className="block rounded-3xl px-10 py-5 text-2xl font-bold text-black transition-transform group-hover:brightness-110 group-active:translate-y-(--d)">Mulai main</span>
    </button>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Ketebalan', min: 2, max: 20, step: 1, default: 9, unit: ' px' },
  speed: { type: 'range', label: 'Laju tekan', min: 20, max: 300, step: 10, default: 90, unit: ' ms' },
  color: { type: 'color', label: 'Warna', default: '#84cc16' },
} satisfies Controls

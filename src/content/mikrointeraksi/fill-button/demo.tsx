import type { Controls } from '@/lib/controls'
export default function FillButton({ duration = 0.5, origin = 'kursor', color = '#facc15' }) {
  const place = (e: React.PointerEvent<HTMLElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    const [x, y] = origin === 'kursor' ? [e.clientX - b.left, e.clientY - b.top] : [b.width / 2, b.height + 20]
    e.currentTarget.style.setProperty('--x', `${x}px`); e.currentTarget.style.setProperty('--y', `${y}px`)
  }
  return (
    <button onPointerEnter={place} onPointerLeave={place} className="group relative isolate overflow-hidden rounded-full border-2 px-10 py-5 text-xl font-semibold transition-colors duration-300 hover:text-black" style={{ borderColor: color }}>
      <span aria-hidden style={{ background: color, transitionDuration: `${duration}s`, left: 'var(--x, 20%)', top: 'var(--y, 90%)' }} className="absolute -z-10 size-160 -translate-1/2 scale-[0.05] rounded-full transition-transform ease-out group-hover:scale-100" />
      Lihat koleksi
    </button>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.5, step: 0.05, default: 0.5, unit: ' detik' },
  origin: { type: 'select', label: 'Asal', options: ['kursor', 'bawah'], default: 'kursor' },
  color: { type: 'color', label: 'Warna', default: '#facc15' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function TextRoll({ stagger = 25, duration = 0.4 }) {
  return (
    <nav aria-label="Contoh" className="grid justify-items-center gap-1 text-5xl font-bold tracking-tight uppercase">
      {['Beranda', 'Karya', 'Kontak'].map((label, n) => (
        <a key={label} href="#contoh" onClick={(e) => e.preventDefault()} aria-label={label} className="group flex overflow-hidden leading-[1.15] outline-none">
          {[...label].map((char, i) => (
            <span key={i} aria-hidden style={{ transitionDelay: `${i * stagger}ms`, transitionDuration: `${duration}s` }} className="relative transition-transform ease-in-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
              {char}<span className={`absolute top-full left-0 ${['text-chart-3', 'text-chart-2', 'text-chart-4'][n]}`}>{char}</span>
            </span>
          ))}
        </a>
      ))}
    </nav>
  )
}

export const controls = {
  stagger: { type: 'range', label: 'Jeda huruf', min: 0, max: 100, step: 5, default: 25, unit: ' ms' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.05, default: 0.4, unit: ' detik' },
} satisfies Controls

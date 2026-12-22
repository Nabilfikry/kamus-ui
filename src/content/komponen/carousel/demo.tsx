import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const slides = ['bg-chart-1', 'bg-chart-2', 'bg-chart-3', 'bg-chart-4', 'bg-chart-5']

export default function Carousel({ width = 70, gap = 12 }) {
  const track = useRef<HTMLUListElement>(null)
  const move = (direction: number) => track.current!.scrollBy({ left: direction * track.current!.clientWidth * (width / 100), behavior: 'smooth' })
  const button = 'grid size-9 place-items-center rounded-full border border-input hover:bg-muted'
  return (
    <section aria-roledescription="carousel" aria-label="Foto produk" className="w-full max-w-sm">
      <ul ref={track} tabIndex={0} style={{ gap }} className="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none]">
        {slides.map((color, i) => (
          <li key={color} aria-label={`${i + 1} dari ${slides.length}`} style={{ flexBasis: `${width}%` }} className={`relative h-40 shrink-0 snap-center overflow-hidden rounded-xl ${color}`}>
            <span className="absolute -right-6 -bottom-10 size-32 rounded-full bg-white/20" />
            <span className="absolute top-4 left-4 text-2xl font-semibold text-white">{i + 1}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <button aria-label="Sebelumnya" onClick={() => move(-1)} className={button}><ArrowLeft className="size-4" /></button>
        <button aria-label="Berikutnya" onClick={() => move(1)} className={button}><ArrowRight className="size-4" /></button>
      </div>
    </section>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar slide', min: 40, max: 100, step: 5, default: 70, unit: ' %' },
  gap: { type: 'range', label: 'Jarak', min: 0, max: 32, step: 4, default: 12, unit: ' px' },
} satisfies Controls

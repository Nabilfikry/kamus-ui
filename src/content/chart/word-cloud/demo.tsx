import type { Controls } from '@/lib/controls'
import { useMemo, useState } from 'react'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const words = [['enak', 92], ['ramah', 74], ['kopi', 68], ['antre', 55], ['nyaman', 50], ['murah', 44], ['wifi', 38], ['parkir', 34], ['musik', 30], ['bersih', 28], ['lama', 26], ['hangat', 24], ['sempit', 20], ['kue', 18], ['pagi', 16], ['colokan', 14], ['teras', 13], ['hujan', 11]] as const

export default function WordCloud({ max = 58, min = 13 }) {
  const [info, setInfo] = useState('Dari 640 ulasan')
  const placed = useMemo(() => {
    const boxes: { text: string; n: number; size: number; x: number; y: number; w: number; h: number }[] = []
    for (const [text, n] of words) {
      const size = min + ((n - 11) / 81) * (max - min), w = text.length * size * 0.58 + 6, h = size * 0.95
      for (let t = 0; t < 900; t++) {
        const x = 200 + Math.cos(t * 0.35) * t * 0.36, y = 112 + Math.sin(t * 0.35) * t * 0.19
        if (x - w / 2 > 0 && x + w / 2 < 400 && boxes.every((b) => Math.abs(b.x - x) > (b.w + w) / 2 || Math.abs(b.y - y) > (b.h + h) / 2)) { boxes.push({ text, n, size, x, y, w, h }); break }
      }
    }
    return boxes
  }, [max, min])
  return (
    <figure className="w-full max-w-md">
      <Head title="Kata yang sering ditulis" info={info} />
      <svg viewBox="0 0 400 225" role="group" aria-label="Kata dalam ulasan" textAnchor="middle" className="font-semibold">
        {placed.map((p, i) => <text key={p.text} aria-label={`${p.text} ${p.n} kali`} {...hit(() => setInfo(`"${p.text}" muncul ${p.n} kali`))} x={p.x} y={p.y + p.size * 0.33} fontSize={p.size} fill={`var(--chart-${(i % 5) + 1})`} className="cursor-default outline-none hover:fill-foreground focus:fill-foreground">{p.text}</text>)}
      </svg>
    </figure>
  )
}

export const controls = {
  max: { type: 'range', label: 'Ukuran terbesar', min: 30, max: 76, step: 2, default: 58, unit: ' px' },
  min: { type: 'range', label: 'Ukuran terkecil', min: 9, max: 22, step: 1, default: 13, unit: ' px' },
} satisfies Controls

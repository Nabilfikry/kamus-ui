import type { Controls } from '@/lib/controls'
const words = ['Payung', 'Jeruk', 'Kereta', 'Sepatu', 'Bintang', 'Garam', 'Pensil', 'Hujan', 'Kancing', 'Perahu', 'Madu', 'Lonceng']

export default function SerialPosition({ count = 9, primacy = 0.85, recency = 0.95 }) {
  const recall = (i: number) => 0.22 + (primacy - 0.22) * Math.exp(-i * 0.85) + (recency - 0.22) * Math.exp(-(count - 1 - i) * 0.85)
  return <ol className="grid w-full max-w-xs gap-1.5">{words.slice(0, count).map((w, i) => { const r = Math.min(1, recall(i)); return <li key={w} className="grid grid-cols-[5rem_1fr] items-center gap-3"><span>{w}</span><span style={{ width: `${r * 100}%`, background: `color-mix(in oklab, var(--chart-4) ${r * 100}%, var(--muted-foreground))` }} className="h-5 rounded-r transition-[width] duration-300" /></li> })}</ol>
}

export const controls = {
  count: { type: 'range', label: 'Panjang daftar', min: 3, max: 12, step: 1, default: 9 },
  primacy: { type: 'range', label: 'Kesan pertama', min: 0.22, max: 1, step: 0.05, default: 0.85 },
  recency: { type: 'range', label: 'Kesan terakhir', min: 0.22, max: 1, step: 0.05, default: 0.95 },
} satisfies Controls

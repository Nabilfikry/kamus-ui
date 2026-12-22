import type { Controls } from '@/lib/controls'
export default function PeakEndRule({ peak = 80, end = 60 }) {
  const y = [55, 30, peak, 42, 50, end], pts = y.map((v, i) => [24 + i * 52, 150 - v * 1.3]), memory = Math.round((peak + end) / 2), average = Math.round(y.reduce((a, b) => a + b) / 6)
  return (
    <figure className="w-full max-w-sm"><svg role="img" aria-label={`Puncak ${peak}, akhir ${end}`} viewBox="0 0 310 180" className="w-full"><path d={`M${pts.map((p, i) => (i ? `C${pts[i - 1][0] + 26} ${pts[i - 1][1]} ${p[0] - 26} ${p[1]} ${p[0]} ${p[1]}` : p.join(' '))).join('')}`} fill="none" stroke="var(--chart-2)" strokeWidth="4" />{pts.map(([x, cy], i) => <circle key={i} cx={x} cy={cy} r={i === 2 || i === 5 ? 10 : 5} fill={i === 2 ? 'var(--chart-3)' : i === 5 ? 'var(--chart-4)' : 'var(--chart-2)'} />)}{['Cari', 'Pilih', 'Coba', 'Bayar', 'Tunggu', 'Buka'].map((t, i) => <text key={t} x={24 + i * 52} y="174" textAnchor="middle" fontSize="12" fill="currentColor">{t}</text>)}</svg><figcaption className="mt-3 flex justify-between text-sm"><span>Rata-rata <b>{average}</b></span><span>Yang diingat <b className="text-lg">{memory}</b></span></figcaption></figure>
  )
}

export const controls = {
  peak: { type: 'range', label: 'Titik puncak', min: 10, max: 100, step: 5, default: 80 },
  end: { type: 'range', label: 'Bagian akhir', min: 0, max: 100, step: 5, default: 60 },
} satisfies Controls

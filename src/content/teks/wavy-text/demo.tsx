import type { Controls } from '@/lib/controls'
const colors = ['text-chart-4', 'text-chart-3', 'text-chart-6', 'text-chart-2', 'text-chart-5']

export default function WavyText({ height = 16, duration = 1.4, spread = 0.09 }) {
  return (
    <h2 aria-label="Selamat ulang tahun" className="flex flex-wrap justify-center gap-x-4 text-5xl font-bold" style={{ '--h': `${-height}px` } as React.CSSProperties}>
      <style>{'@keyframes ombak { 50% { translate: 0 var(--h) } }'}</style>
      {['Selamat', 'ulang tahun'].map((word, w) => (
        <span key={word} aria-hidden className="flex whitespace-pre">{[...word].map((char, i) => <span key={i} style={{ animation: `ombak ${duration}s ease-in-out ${-(w * 7 + i) * spread}s infinite` }} className={`motion-reduce:[animation:none]! ${colors[(w * 7 + i) % 5]}`}>{char}</span>)}</span>
      ))}
    </h2>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi gelombang', min: 2, max: 50, step: 2, default: 16, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.4, max: 4, step: 0.1, default: 1.4, unit: ' detik' },
  spread: { type: 'range', label: 'Selisih huruf', min: 0.02, max: 0.3, step: 0.01, default: 0.09, unit: ' detik' },
} satisfies Controls

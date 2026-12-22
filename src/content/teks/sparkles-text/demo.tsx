import type { Controls } from '@/lib/controls'
const spots = [[2, 8], [96, 14], [24, 88], [70, -8], [88, 84], [46, 102], [10, 60], [58, 20], [34, -4], [102, 52]]

export default function SparklesText({ count = 8, size = 20, duration = 1.6 }) {
  return (
    <h2 className="relative text-6xl font-bold tracking-tight">
      <style>{'@keyframes kilap { 0%, 100% { scale: 0; rotate: 0deg } 50% { scale: 1; rotate: 80deg } }'}</style>
      Istimewa
      {spots.slice(0, count).map(([x, y], i) => (
        <svg key={i} aria-hidden viewBox="0 0 20 20" style={{ left: `${x}%`, top: `${y}%`, width: size * (0.6 + (i % 3) * 0.35), animation: `kilap ${duration}s ease-in-out ${-i * 0.37}s infinite` }} className={`absolute -translate-1/2 ${['text-chart-3', 'text-chart-4', 'text-chart-5'][i % 3]}`}><path d="M10 0C11 7 13 9 20 10C13 11 11 13 10 20C9 13 7 11 0 10C7 9 9 7 10 0Z" fill="currentColor" /></svg>
      ))}
    </h2>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah kilau', min: 1, max: 10, step: 1, default: 8 },
  size: { type: 'range', label: 'Ukuran', min: 8, max: 50, step: 2, default: 20, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 0.5, max: 5, step: 0.1, default: 1.6, unit: ' detik' },
} satisfies Controls

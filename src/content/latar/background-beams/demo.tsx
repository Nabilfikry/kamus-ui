import type { Controls } from '@/lib/controls'
export default function BackgroundBeams({ count = 18, duration = 5, length = 14 }) {
  return (
    <div aria-hidden className="bg-[#0c0a1d]">
      <style>{`@keyframes serat { from { stroke-dashoffset: ${length} } to { stroke-dashoffset: -100 } }`}</style>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" className="size-full">
        {Array.from({ length: count }, (_, i) => { const o = (i - count / 2) * 13, d = `M${-60 + o} 320C${60 + o} 180 ${150 + o * 1.6} 210 ${230 + o * 1.4} 120S${380 + o} 20 ${460 + o} -20`; return <g key={i}><path d={d} stroke="white" strokeOpacity="0.07" /><path d={d} pathLength={100} stroke={['#22d3ee', '#f472b6', '#facc15', '#a78bfa'][i % 4]} strokeWidth="1.8" strokeLinecap="round" strokeDasharray={`${length} 200`} style={{ animation: `serat ${duration * (0.7 + ((i * 0.37) % 0.9))}s linear ${-i * 1.1}s infinite` }} /></g> })}
      </svg>
    </div>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah garis', min: 2, max: 40, step: 1, default: 18 },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 15, step: 0.5, default: 5, unit: ' detik' },
  length: { type: 'range', label: 'Panjang cahaya', min: 2, max: 50, step: 1, default: 14 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Gestalt({ principle = 'kemiripan', strength = 1 }) {
  const dots = Array.from({ length: 25 }, (_, i) => i)
  return (
    <svg role="img" aria-label={`Contoh prinsip ${principle}`} viewBox="0 0 220 220" className="h-72 max-w-full">
      {principle === 'kemiripan' && dots.map((i) => <circle key={i} cx={30 + (i % 5) * 40} cy={30 + Math.floor(i / 5) * 40} r="13" fill={i % 5 === 1 || i % 5 === 3 ? 'var(--chart-4)' : 'var(--chart-2)'} opacity={i % 5 === 1 || i % 5 === 3 ? 1 : 1.2 - strength * 0.7} />)}
      {principle === 'penutupan' && [[50, 50, 0], [170, 50, 90], [170, 170, 180], [50, 170, 270]].map(([x, y, a]) => <path key={a} transform={`translate(${x} ${y}) rotate(${a})`} d={`M0 0L${38} 0A38 38 0 1 0 0 38Z`} fill="var(--chart-3)" opacity={0.3 + strength * 0.7} />)}
      {principle === 'wilayah bersama' && <><rect x="10" y="50" width={strength * 118} height="120" rx="16" fill="var(--chart-5)" opacity="0.35" />{dots.slice(0, 10).map((i) => <circle key={i} cx={30 + (i % 5) * 40} cy={90 + Math.floor(i / 5) * 40} r="13" fill="currentColor" />)}</>}
      {principle === 'kesinambungan' && Array.from({ length: 17 }, (_, i) => { const x = 14 + i * 12; return <g key={i}><circle cx={x} cy={110 + Math.sin(i * 0.42) * 70 * strength} r="5.5" fill="var(--chart-4)" /><circle cx={x} cy={110 - Math.sin(i * 0.42) * 70 * strength} r="5.5" fill="var(--chart-6)" /></g> })}
      {principle === 'bentuk dan latar' && <><rect width="220" height="220" rx="16" fill="var(--chart-3)" /><path d={`M0 0H${70 - strength * 8}Q${84 - strength * 6} 50 ${74 + strength * 22} 84Q${74 + strength * 24} 96 ${70 + strength * 10} 104Q${72 + strength * 20} 120 ${70 + strength * 12} 132Q${76} 190 40 220H0zM220 0H${150 + strength * 8}Q${136 + strength * 6} 50 ${146 - strength * 22} 84Q${146 - strength * 24} 96 ${150 - strength * 10} 104Q${148 - strength * 20} 120 ${150 - strength * 12} 132Q144 190 180 220H220z`} fill="#1c1917" /></>}
    </svg>
  )
}

export const controls = {
  principle: { type: 'select', label: 'Prinsip', options: ['kemiripan', 'penutupan', 'wilayah bersama', 'kesinambungan', 'bentuk dan latar'], default: 'kemiripan' },
  strength: { type: 'range', label: 'Kekuatan', min: 0.1, max: 1, step: 0.05, default: 1 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Progress({ value = 68, thickness = 10 }) {
  const radius = 50 - thickness / 2
  return (
    <div className="flex w-full max-w-sm items-center gap-8">
      <div role="progressbar" aria-label="Target bulanan" aria-valuenow={value} className="relative size-28 shrink-0">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" strokeWidth={thickness} className="stroke-muted" />
          <circle cx="50" cy="50" r={radius} fill="none" strokeWidth={thickness} strokeLinecap="round" pathLength={100} strokeDasharray={`${value} 100`} className="stroke-chart-2 transition-all duration-500" />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-xl font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="flex-1 space-y-4 text-sm">
        {[['Desain', value, 'bg-chart-5'], ['Kode', Math.max(0, value - 24), 'bg-chart-3']].map(([name, amount, color]) => (
          <div key={name}>
            <div className="mb-1.5 flex justify-between"><span>{name}</span><span className="text-muted-foreground tabular-nums">{amount}%</span></div>
            <div role="progressbar" aria-label={String(name)} aria-valuenow={Number(amount)} style={{ height: thickness }} className="overflow-hidden rounded-full bg-muted">
              <div style={{ width: `${amount}%` }} className={`h-full rounded-full transition-all duration-500 ${color}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const controls = {
  value: { type: 'range', label: 'Nilai', min: 0, max: 100, step: 1, default: 68, unit: ' %' },
  thickness: { type: 'range', label: 'Ketebalan', min: 4, max: 18, step: 1, default: 10, unit: ' px' },
} satisfies Controls

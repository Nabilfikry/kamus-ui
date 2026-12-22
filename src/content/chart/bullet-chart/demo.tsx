import type { Controls } from '@/lib/controls'
const rows = [['Pendapatan', 78, 70, 'Rp78 jt'], ['Pelanggan baru', 52, 65, '520'], ['Kepuasan', 91, 85, '91%']] as const

export default function BulletChart({ thickness = 10, height = 30 }) {
  return (
    <figure className="w-full max-w-md space-y-5 text-sm">
      {rows.map(([name, value, target, label]) => (
        <div key={name}>
          <div className="mb-1.5 flex justify-between"><span className="font-medium">{name}</span><span className="text-muted-foreground">{label}, target {target > value ? 'belum tercapai' : 'tercapai'}</span></div>
          <div role="img" aria-label={`${name} ${value} dari target ${target}`} style={{ height }} className="relative overflow-hidden rounded bg-[linear-gradient(90deg,color-mix(in_oklab,var(--muted-foreground)_45%,var(--background))_50%,color-mix(in_oklab,var(--muted-foreground)_28%,var(--background))_50%_75%,color-mix(in_oklab,var(--muted-foreground)_15%,var(--background))_75%)]">
            <span style={{ width: `${value}%`, height: thickness, top: (height - thickness) / 2 }} className={`absolute left-0 rounded-r-sm ${value >= target ? 'bg-chart-2' : 'bg-chart-4'}`} />
            <span style={{ left: `${target}%` }} className="absolute inset-y-[12%] w-0.75 bg-foreground" />
          </div>
        </div>
      ))}
    </figure>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Tebal batang', min: 4, max: 24, step: 1, default: 10, unit: ' px' },
  height: { type: 'range', label: 'Tinggi latar', min: 14, max: 44, step: 2, default: 30, unit: ' px' },
} satisfies Controls

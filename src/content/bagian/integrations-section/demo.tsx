import type { Controls } from '@/lib/controls'
const apps = [['Kalender', '#f59e0b'], ['Email', '#ec4899'], ['Gudang', '#84cc16'], ['Kasir', '#22d3ee'], ['Peta', '#f97316'], ['Pajak', '#a78bfa']]

export default function IntegrationsSection({ radius = 118, lines = true, duration = 3 }) {
  return (
    <section className="grid place-items-center overflow-hidden bg-[#1c1917] p-4 text-white">
      <style>{'@keyframes arus { to { stroke-dashoffset: -24 } }'}</style>
      <div className="text-center"><h2 className="text-2xl font-semibold tracking-tight">Pesanan masuk ke tempat yang tepat</h2>
        <svg viewBox="-190 -165 380 345" role="img" aria-label={`Toko terhubung ke ${apps.map((a) => a[0]).join(', ')}`} className="mx-auto mt-2 h-80 max-w-full">
          {apps.map(([n, c], i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 6, x = Math.cos(a) * radius * 1.2, y = Math.sin(a) * radius * 0.92; return <g key={n}>{lines && <path d={`M0 0L${x} ${y}`} stroke={c} strokeWidth="2" strokeDasharray="6 6" style={{ animation: `arus ${duration}s linear infinite` }} />}<circle cx={x} cy={y} r="27" fill={c} /><text x={x} y={y + (Math.sin(a) < -0.9 ? -36 : 44)} textAnchor="middle" fill="white" fontSize="13">{n}</text><circle cx={x} cy={y} r="9" fill="none" stroke="#1c1917" strokeWidth="4" strokeDasharray={i % 2 ? '14 6' : undefined} /></g> })}
          <rect x="-38" y="-38" width="76" height="76" rx="20" fill="#fafaf9" /><text textAnchor="middle" y="6" fontSize="18" fontWeight="700" fill="#1c1917">Toko</text>
        </svg>
      </div>
    </section>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Jarak', min: 60, max: 125, step: 1, default: 118 },
  lines: { type: 'toggle', label: 'Garis', default: true },
  duration: { type: 'range', label: 'Kecepatan arus', min: 0.5, max: 10, step: 0.5, default: 3, unit: ' detik' },
} satisfies Controls

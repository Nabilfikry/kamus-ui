import type { Controls } from '@/lib/controls'
/** Isi halaman contoh supaya ada yang digulir. */
const Page = () => (
  <div className="mx-auto max-w-2xl space-y-3 p-5" aria-hidden>
    <div className="h-36 rounded-2xl bg-chart-5/80" />
    <div className="grid grid-cols-3 gap-3">
      <div className="h-24 rounded-xl bg-chart-3/80" /><div className="h-24 rounded-xl bg-chart-4/80" /><div className="h-24 rounded-xl bg-chart-2/80" />
    </div>
    {[70, 90, 60, 80].map((w) => <div key={w} className="h-3 rounded bg-muted" style={{ width: `${w}%` }} />)}
    <div className="h-52 rounded-2xl bg-chart-1/80" />
    <div className="grid grid-cols-2 gap-3"><div className="h-40 rounded-xl bg-chart-6/80" /><div className="h-40 rounded-xl bg-chart-4/80" /></div>
    <div className="h-52 rounded-2xl bg-chart-3/80" />
  </div>
)

export default function FooterReveal({ height = 260, radius = 28 }) {
  return (
    <div tabIndex={0} className="overflow-y-auto bg-chart-3">
      <main style={{ borderRadius: `0 0 ${radius}px ${radius}px` }} className="relative z-10 bg-background pb-6 shadow-2xl"><Page /></main>
      <footer style={{ height }} className="sticky bottom-0 flex flex-col justify-between p-6 text-black"><p className="max-w-60 text-lg">Punya rencana? Ceritakan sambil minum teh.</p><p className="text-7xl font-black tracking-tighter">halo@teras</p></footer>
    </div>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi footer', min: 160, max: 340, step: 10, default: 260, unit: ' px' },
  radius: { type: 'range', label: 'Radius', min: 0, max: 60, step: 4, default: 28, unit: ' px' },
} satisfies Controls

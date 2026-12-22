import type { Controls } from '@/lib/controls'
const brands = [['Nusaria', 'M12 2l10 18H2z'], ['Lentera', 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 5a5 5 0 110 10 5 5 0 010-10z'], ['Kaldera', 'M2 20L8 6l4 7 4-7 6 14z'], ['Samudra', 'M2 9q5-6 10 0t10 0v4q-5 6-10 0T2 13z'], ['Tenun', 'M3 3h8v8H3zM13 13h8v8h-8zM13 3h8v8h-8z'], ['Rimba', 'M12 2l7 9h-4l5 7h-7v4h-2v-4H4l5-7H5z']]

export default function LogoCloud({ moving = true, duration = 22, color = '#a16207' }) {
  const list = (hidden: boolean) => <ul aria-hidden={hidden || undefined} className={`flex shrink-0 items-center gap-12 pr-12 ${moving ? '' : 'flex-wrap justify-center gap-y-8 pr-0!'}`}>{brands.map(([n, d]) => <li key={n} className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight"><svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-current"><path fillRule="evenodd" d={d} /></svg>{n}</li>)}</ul>
  return (
    <section style={{ color }} className="group flex flex-col justify-center gap-10 overflow-hidden bg-[#fefce8] py-10">
      <style>{'@keyframes logo { to { transform: translateX(-50%) } }'}</style>
      <h2 className="px-6 text-center text-lg text-[#422006]">Dipakai setiap hari oleh 2.300 tim</h2>
      <div style={moving ? { animation: `logo ${duration}s linear infinite` } : undefined} className={`flex group-hover:[animation-play-state:paused]! motion-reduce:[animation:none]! ${moving ? 'w-max' : 'justify-center px-6'}`}>{list(false)}{moving && list(true)}</div>
    </section>
  )
}

export const controls = {
  moving: { type: 'toggle', label: 'Berjalan', default: true },
  duration: { type: 'range', label: 'Durasi', min: 5, max: 60, step: 1, default: 22, unit: ' detik' },
  color: { type: 'color', label: 'Warna', default: '#a16207' },
} satisfies Controls

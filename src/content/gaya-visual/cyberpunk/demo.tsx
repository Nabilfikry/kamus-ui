import type { Controls } from '@/lib/controls'
export default function Cyberpunk({ cut = 22, shift = 3, main = '#fde047' }) {
  const clip = `polygon(0 0, calc(100% - ${cut}px) 0, 100% ${cut}px, 100% 100%, ${cut}px 100%, 0 calc(100% - ${cut}px))`
  return (
    <section className="grid content-center gap-6 overflow-hidden bg-[linear-gradient(#22d3ee14_1px,transparent_1px),linear-gradient(90deg,#22d3ee14_1px,transparent_1px)] bg-size-[32px_32px] bg-[#0a0a12] p-7 text-white">
      <h1 style={{ color: main, textShadow: `${shift}px 0 #f43f5e, ${-shift}px 0 #22d3ee` }} className="text-[clamp(2.5rem,12cqw,6rem)] leading-[0.85] font-black tracking-tighter italic">SEKTOR 9</h1>
      <div style={{ clipPath: clip, background: main }} className="max-w-md p-0.5"><div style={{ clipPath: clip }} className="bg-[#14141f] p-5"><p className="font-mono text-[#22d3ee]">sinyal 87% / suhu 41°</p><div aria-hidden className="mt-3 flex gap-1">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ background: i < 21 ? '#22d3ee' : '#ffffff26' }} className="h-6 grow -skew-x-12" />)}</div></div></div>
      <button style={{ clipPath: clip, background: main }} className="justify-self-start px-9 py-4 text-lg font-black text-black hover:bg-[#22d3ee]!">MASUK JARINGAN</button>
    </section>
  )
}

export const controls = {
  cut: { type: 'range', label: 'Potongan sudut', min: 0, max: 40, step: 2, default: 22, unit: ' px' },
  shift: { type: 'range', label: 'Geser warna', min: 0, max: 12, step: 1, default: 3, unit: ' px' },
  main: { type: 'color', label: 'Warna utama', default: '#fde047' },
} satisfies Controls

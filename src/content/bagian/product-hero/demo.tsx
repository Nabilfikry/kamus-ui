import type { Controls } from '@/lib/controls'
export default function ProductHero({ tilt = 24, frame = true }) {
  return (
    <section className="overflow-hidden bg-[linear-gradient(#fff7ed,#fed7aa)] p-6 text-center text-[#431407]">
      <h1 className="mx-auto max-w-xl text-4xl font-semibold tracking-tight text-balance">Jadwal toko beres sebelum kopi habis</h1>
      <p className="mt-3">Susun giliran kerja, setujui cuti, dan hitung jam dalam satu layar.</p>
      <a href="#coba" className="mt-5 inline-block rounded-full bg-[#c2410c] px-6 py-3 font-semibold text-white">Coba 14 hari</a>
      <div className="mx-auto mt-8 max-w-3xl perspective-[1200px]">
        <div role="img" aria-label="Tampilan jadwal kerja mingguan" style={{ transform: `rotateX(${tilt}deg)` }} className="origin-top overflow-hidden rounded-t-xl bg-white text-left text-sm shadow-2xl">
          {frame && <div className="flex gap-1.5 bg-[#ffedd5] p-3">{[0, 1, 2].map((i) => <span key={i} className="size-3 rounded-full bg-[#fdba74]" />)}</div>}
          <div className="grid grid-cols-[5rem_repeat(5,1fr)] gap-1.5 p-4">
            <span />{['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].map((d) => <b key={d} className="text-center">{d}</b>)}
            {['Ayu', 'Bima', 'Citra', 'Dewa'].map((n, r) => [<b key={n} className="py-2">{n}</b>, ...[0, 1, 2, 3, 4].map((c) => { const k = (r * 3 + c * 2) % 4; return <span key={n + c} style={{ background: ['#fde68a', '#a7f3d0', '#fbcfe8', '#f5f5f4'][k] }} className="grid h-9 place-items-center rounded-md text-xs">{['Pagi', 'Siang', 'Malam', ''][k]}</span> })])}
          </div>
        </div>
      </div>
    </section>
  )
}

export const controls = {
  tilt: { type: 'range', label: 'Kemiringan', min: 0, max: 50, step: 1, default: 24, unit: ' derajat' },
  frame: { type: 'toggle', label: 'Bingkai jendela', default: true },
} satisfies Controls

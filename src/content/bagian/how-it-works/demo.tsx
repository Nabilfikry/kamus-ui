import type { Controls } from '@/lib/controls'
const steps = [['Foto pakaianmu', 'Dua foto saja, depan dan label.'], ['Kami jemput', 'Kurir datang di jam yang kamu pilih.'], ['Terima uangnya', 'Masuk ke rekening setelah barang laku.']]

export default function HowItWorks({ direction = 'mendatar', color = '#b45309' }) {
  const row = direction === 'mendatar'
  return (
    <section className="grid content-center-safe overflow-y-auto p-6 sm:p-10">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight">Lemari lega dalam seminggu</h2>
      <ol className={row ? 'grid gap-6 sm:grid-cols-3' : 'max-w-md'}>{steps.map(([t, d], i) => <li key={t} className={`relative ${row ? '' : 'flex gap-5 pb-8 last:pb-0'}`}>{i < 2 && <span aria-hidden style={{ background: color }} className={`absolute opacity-40 ${row ? 'top-6 left-16 hidden h-0.5 w-[calc(100%-3.5rem)] sm:block' : 'top-14 bottom-2 left-6 w-0.5'}`} />}<span style={{ background: color }} className="grid size-12 shrink-0 place-items-center rounded-full text-lg font-semibold text-white">{i + 1}</span><div className={row ? 'mt-4' : ''}><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div></li>)}</ol>
    </section>
  )
}

export const controls = {
  direction: { type: 'select', label: 'Arah', options: ['mendatar', 'menurun'], default: 'mendatar' },
  color: { type: 'color', label: 'Warna', default: '#b45309' },
} satisfies Controls

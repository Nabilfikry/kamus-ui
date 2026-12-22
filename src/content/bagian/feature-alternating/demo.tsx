import type { Controls } from '@/lib/controls'
const rows = [['Pilih tanaman sesuai cahaya', 'Jawab tiga pertanyaan tentang ruangan Anda, lalu lihat yang cocok.', '#d9f99d', 'M50 85V45M50 60Q25 58 22 32Q48 34 50 60ZM50 48Q70 44 76 20Q50 22 50 48Z', '#3f6212'], ['Diingatkan saat haus', 'Jadwal siram berubah mengikuti cuaca di kota Anda.', '#a5f3fc', 'M50 18Q76 52 76 64A26 24 0 0 1 24 64Q24 52 50 18Z', '#155e75'], ['Tanya ahlinya', 'Kirim foto daun yang menguning dan dapatkan jawaban hari itu juga.', '#fecdd3', 'M18 25H82V68H48L30 84V68H18Z', '#9f1239']]

export default function FeatureAlternating({ alternate = true, gap = 28 }) {
  return (
    <section className="overflow-y-auto p-6">
      <div style={{ gap }} className="mx-auto grid max-w-3xl">
        {rows.map(([t, d, back, path, ink], i) => <div key={t} className="grid items-center gap-5 sm:grid-cols-2 sm:gap-10"><div className={alternate && i % 2 ? 'sm:order-2' : ''}><h3 className="text-2xl font-semibold tracking-tight">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div><div style={{ background: back }} className="grid h-44 place-items-center rounded-2xl"><svg aria-hidden viewBox="0 0 100 100" fill={ink} stroke={ink} strokeWidth="3" className="h-32"><path d={path} /></svg></div></div>)}
      </div>
    </section>
  )
}

export const controls = {
  alternate: { type: 'toggle', label: 'Selang-seling', default: true },
  gap: { type: 'range', label: 'Jarak baris', min: 8, max: 80, step: 4, default: 28, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Editorial({ columns = 2, dropCap = true, accent = '#b91c1c' }) {
  return (
    <article className="overflow-y-auto bg-[#fbf7ef] p-6 font-[Georgia,serif] text-[#1c1917] sm:p-9">
      <p className="flex justify-between border-b border-current pb-2 text-sm"><span>Nomor 14</span><span>Musim hujan</span></p>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.25rem,9cqw,5.5rem)] leading-[0.95] tracking-tight">Penjaga mercu yang <em style={{ color: accent }}>tak pernah</em> berlayar</h1>
      <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_2.4fr]"><svg role="img" aria-label="Mercusuar di atas karang" viewBox="0 0 100 130" style={{ background: accent }} className="w-full max-sm:max-h-60"><path d="M42 34h16l6 74H36z" fill="#fbf7ef" /><path d="M41 50h18l1 12H40zM39 76h22l1 12H38z" fill={accent} /><path d="M44 22h12v12H44z" fill="#fde68a" /><path d="M56 26L100 8V46Z" fill="#fde68a" opacity="0.7" /><path d="M0 130Q30 96 50 106T100 118V130Z" fill="#1c1917" /></svg>
        <div style={{ columnCount: columns }} className={`gap-6 leading-relaxed ${dropCap ? 'first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:leading-[0.8]' : ''}`}>Setiap sore, lampu itu dinyalakan dengan tangan. Bukan karena mesinnya rusak, melainkan karena ia ingin tahu kapan hari benar-benar selesai. Dari jendela, kapal terlihat seperti titik yang ragu. Ia mencatat namanya satu per satu, juga kapal yang tidak pernah singgah. Buku catatannya kini tiga puluh jilid, dan belum ada yang memintanya berhenti menulis.</div></div>
    </article>
  )
}

export const controls = {
  columns: { type: 'range', label: 'Kolom', min: 1, max: 3, step: 1, default: 2 },
  dropCap: { type: 'toggle', label: 'Huruf awal besar', default: true },
  accent: { type: 'color', label: 'Warna aksen', default: '#b91c1c' },
} satisfies Controls

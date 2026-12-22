import type { Controls } from '@/lib/controls'
const people = [['Tara', 'Pendiri', '#f59e0b', '#7c2d12'], ['Bagas', 'Arsitek', '#5eead4', '#134e4a'], ['Wulan', 'Interior', '#f9a8d4', '#831843'], ['Damar', 'Struktur', '#c4b5fd', '#4c1d95'], ['Kirana', 'Lanskap', '#bef264', '#365314'], ['Satria', 'Proyek', '#fdba74', '#7c2d12']]

export default function TeamSection({ shape = 'kotak', columns = 3 }) {
  return (
    <section className="overflow-y-auto p-6">
      <h2 className="mb-6 text-3xl font-semibold tracking-tight">Enam orang, satu meja besar</h2>
      <ul style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }} className="grid gap-4">{people.map(([n, job, back, ink], i) => <li key={n}><svg role="img" aria-label={`Potret ${n}`} viewBox="0 0 100 100" style={{ background: back }} className={`mb-2 w-full ${shape === 'bulat' ? 'rounded-full' : shape === 'lengkung' ? 'rounded-t-full rounded-b-xl' : 'rounded-xl'}`}><path d={i % 2 ? 'M22 100V52a28 30 0 0156 0v48z' : 'M26 58V44a24 24 0 0148 0v14z'} fill={ink} /><circle cx="50" cy="50" r="19" fill={['#fcd9b8', '#c68642', '#e8b48a'][i % 3]} /><path d="M18 100q2-28 32-28t32 28z" fill="#fafaf9" /></svg><b>{n}</b><span className="block text-sm text-muted-foreground">{job}</span></li>)}</ul>
    </section>
  )
}

export const controls = {
  shape: { type: 'select', label: 'Bentuk foto', options: ['kotak', 'bulat', 'lengkung'], default: 'kotak' },
  columns: { type: 'range', label: 'Kolom', min: 2, max: 6, step: 1, default: 3 },
} satisfies Controls

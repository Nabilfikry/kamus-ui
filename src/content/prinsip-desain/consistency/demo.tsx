import type { Controls } from '@/lib/controls'
export default function Consistency({ chaos = 0 }) {
  const looks = [{ borderRadius: 10 }, { borderRadius: 99, padding: '14px 30px', background: '#be185d' }, { borderRadius: 0, background: '#a16207', fontWeight: 400, textTransform: 'uppercase' as const }]
  return (
    <div className="grid w-full max-w-sm gap-3">{['Alamat', 'Pembayaran', 'Catatan'].map((t, i) => <div key={t} className={`flex items-center justify-between rounded-xl border p-4 ${chaos > i && i ? 'flex-row-reverse' : ''}`}><b>{t}</b><button style={{ background: '#0f766e', padding: '10px 18px', ...looks[0], ...(i && chaos >= i ? looks[i] : {}) }} className="font-semibold text-white">{chaos >= i && i ? ['', 'Edit', 'ganti!'][i] : 'Ubah'}</button></div>)}</div>
  )
}

export const controls = {
  chaos: { type: 'range', label: 'Jumlah yang berbeda', min: 0, max: 2, step: 1, default: 0 },
} satisfies Controls

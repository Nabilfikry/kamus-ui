import type { Controls } from '@/lib/controls'
export default function ArtDeco({ rays = 13, layers = 4, gold = '#d4a94e' }) {
  return (
    <section className="grid place-items-center overflow-hidden bg-[#0c2b2a] p-5">
      <svg role="img" aria-label="Undangan Malam Berlian, 31 Desember" viewBox="0 0 400 300" className="h-full max-w-full" fill="none" stroke={gold} strokeWidth="2">
        <path d="M10 10h380v280H10zM18 18h364v264H18z" /><g transform="translate(200 190)">{Array.from({ length: layers }, (_, i) => { const r = 62 + i * 26; return <path key={i} d={`M${-r} 0A${r} ${r} 0 01${r} 0`} strokeWidth={i === layers - 1 ? 4 : 2} /> })}{Array.from({ length: rays }, (_, i) => { const a = Math.PI + (i / (rays - 1)) * Math.PI, r = 62 + (layers - 1) * 26; return <path key={i} d={`M${Math.cos(a) * 40} ${Math.sin(a) * 40}L${Math.cos(a) * r} ${Math.sin(a) * r}`} /> })}<path d="M-40 0A40 40 0 0140 0Z" fill={gold} /></g>
        <g fill={gold} stroke="none" textAnchor="middle" fontFamily="Georgia, serif"><text x="200" y="232" fontSize="32" letterSpacing="4">Malam Berlian</text><text x="200" y="262" fontSize="15" letterSpacing="3">31 Desember, pukul delapan</text></g>
      </svg>
    </section>
  )
}

export const controls = {
  rays: { type: 'range', label: 'Jumlah jari-jari', min: 3, max: 31, step: 2, default: 13 },
  layers: { type: 'range', label: 'Lapisan', min: 1, max: 5, step: 1, default: 4 },
  gold: { type: 'color', label: 'Warna garis', default: '#d4a94e' },
} satisfies Controls

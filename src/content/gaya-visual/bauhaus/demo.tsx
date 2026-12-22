import type { Controls } from '@/lib/controls'
export default function Bauhaus({ turn = 0, red = '#dc2626', yellow = '#facc15' }) {
  return (
    <section className="grid place-items-center overflow-hidden bg-[#f5f0e1] p-4">
      <svg role="img" aria-label="Poster pameran Bentuk Dasar" viewBox="0 0 400 300" className="h-full max-w-full"><g transform={`rotate(${turn} 200 150)`}><circle cx="140" cy="130" r="96" fill={red} /><path d="M140 34a96 96 0 010 192z" fill="#1c1917" /><path d="M220 226L330 40V226z" fill={yellow} /><path d="M44 236h286v14H44z" fill="#1c1917" /><circle cx="275" cy="170" r="24" fill="#f5f0e1" /><path d="M64 60h40v40H64z" fill={yellow} /></g><text x="44" y="284" fontSize="30" fontWeight="800" fill="#1c1917" textLength="286">bentuk dasar</text><text transform="translate(372 250) rotate(-90)" fontSize="20" fontWeight="700" fill={red} textLength="210">pameran 1919–2019</text></svg>
    </section>
  )
}

export const controls = {
  turn: { type: 'range', label: 'Putar bentuk', min: -45, max: 45, step: 1, default: 0, unit: ' derajat' },
  red: { type: 'color', label: 'Warna utama', default: '#dc2626' },
  yellow: { type: 'color', label: 'Warna kedua', default: '#facc15' },
} satisfies Controls

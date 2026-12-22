import type { Controls } from '@/lib/controls'
const cities = ['Ambon', 'Balikpapan', 'Bandung', 'Banjarmasin', 'Denpasar', 'Jakarta', 'Jayapura', 'Makassar', 'Malang', 'Medan', 'Padang', 'Palembang', 'Pontianak', 'Semarang', 'Surabaya', 'Yogyakarta']

export default function ScrollArea({ fade = 40, thin = true }) {
  return (
    <div className="w-60 rounded-2xl border bg-card p-2 text-sm">
      <p className="px-3 py-2 font-medium">Kota tujuan</p>
      <ul
        tabIndex={0}
        aria-label="Kota tujuan"
        style={{ maskImage: `linear-gradient(transparent, #000 ${fade}px calc(100% - ${fade}px), transparent)`, scrollbarWidth: thin ? 'thin' : 'auto' }}
        className="h-52 overflow-y-auto overscroll-contain py-5"
      >
        {cities.map((city) => (
          <li key={city} className="px-3 py-1.5">{city}</li>
        ))}
      </ul>
    </div>
  )
}

export const controls = {
  fade: { type: 'range', label: 'Panjang pudar', min: 0, max: 90, step: 5, default: 40, unit: ' px' },
  thin: { type: 'toggle', label: 'Scrollbar tipis', default: true },
} satisfies Controls

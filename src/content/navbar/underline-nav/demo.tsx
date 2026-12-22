import type { Controls } from '@/lib/controls'
const colors = ['bg-chart-1', 'bg-chart-4', 'bg-chart-3', 'bg-chart-2']

export default function UnderlineNav({ thickness = 3, duration = 350, origin = 'lewat' }) {
  return (
    <nav aria-label="Utama" className="flex gap-7 text-lg font-medium">
      {['Musim', 'Kain', 'Butik', 'Kami'].map((name, i) => (
        <a key={name} href={`#${name}`} onClick={(e) => e.preventDefault()} className="group relative py-2">
          {name}
          <span
            style={{ height: thickness, transitionDuration: `${duration}ms` }}
            className={`absolute inset-x-0 bottom-0 scale-x-0 rounded-full transition-transform ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 ${origin === 'tengah' ? 'origin-center' : origin === 'kiri' ? 'origin-left' : 'origin-right group-hover:origin-left'} ${colors[i]}`}
          />
        </a>
      ))}
    </nav>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Ketebalan', min: 1, max: 12, step: 1, default: 3, unit: ' px' },
  duration: { type: 'range', label: 'Durasi', min: 50, max: 1000, step: 50, default: 350, unit: ' ms' },
  origin: { type: 'select', label: 'Arah', options: ['lewat', 'kiri', 'tengah'], default: 'lewat' },
} satisfies Controls

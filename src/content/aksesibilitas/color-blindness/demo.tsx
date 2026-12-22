import type { Controls } from '@/lib/controls'
const matrix: Record<string, string> = { normal: '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0', deuteranopia: '.367 .861 -.228 0 0 .28 .673 .047 0 0 -.012 .043 .969 0 0 0 0 0 1 0', protanopia: '.152 1.053 -.205 0 0 .115 .786 .099 0 0 -.004 -.048 1.052 0 0 0 0 0 1 0', tritanopia: '1.256 -.077 -.179 0 0 -.078 .931 .148 0 0 .005 .691 .304 0 0 0 0 0 1 0', akromatopsia: '.213 .715 .072 0 0 .213 .715 .072 0 0 .213 .715 .072 0 0 0 0 0 1 0' }

export default function ColorBlindness({ vision = 'deuteranopia', labels = false }) {
  const rows: [string, string, number, string][] = [['Jakarta', '#dc2626', 82, '✕ terlambat'], ['Bandung', '#16a34a', 64, '✓ tepat waktu'], ['Medan', '#d97706', 48, '! hampir'], ['Bali', '#16a34a', 90, '✓ tepat waktu']]
  return (
    <div className="w-full max-w-sm"><svg aria-hidden className="absolute size-0"><filter id="mata" colorInterpolationFilters="linearRGB"><feColorMatrix values={matrix[vision]} /></filter></svg>
      <ul style={{ filter: 'url(#mata)' }} className="space-y-3">{rows.map(([city, c, v, text]) => <li key={city}><p className="mb-1 flex justify-between"><span>{city}</span>{labels && <b>{text}</b>}</p><span style={{ width: `${v}%`, background: c }} className="block h-7 rounded" /></li>)}</ul></div>
  )
}

export const controls = {
  vision: { type: 'select', label: 'Penglihatan', options: ['normal', 'deuteranopia', 'protanopia', 'tritanopia', 'akromatopsia'], default: 'deuteranopia' },
  labels: { type: 'toggle', label: 'Tambah tulisan', default: false },
} satisfies Controls

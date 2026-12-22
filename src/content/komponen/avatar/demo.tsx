import type { Controls } from '@/lib/controls'
const people = [
  ['Ayu Lestari', 'bg-chart-1'],
  ['Bima Putra', 'bg-chart-2'],
  ['Citra Dewi', 'bg-chart-4'],
  ['Dimas Arya', 'bg-chart-5'],
  ['Eka Sari', 'bg-chart-6'],
  ['Fajar Nur', 'bg-chart-1'],
]
const initials = (name: string) => name.split(' ').map((word) => word[0]).join('')

export default function AvatarGroup({ size = 48, overlap = 8, max = 4 }) {
  const rest = people.length - max
  const circle = 'grid shrink-0 place-items-center rounded-full font-medium ring-3 ring-background'
  const style = { width: size, height: size, fontSize: size * 0.36, marginLeft: -overlap }
  return (
    <ul aria-label="Anggota tim" className="flex" style={{ paddingLeft: overlap }}>
      {people.slice(0, max).map(([name, color]) => (
        <li key={name} title={name} aria-label={name} style={style} className={`${circle} ${color} text-white [text-shadow:0_1px_2px_rgb(0_0_0/.4)]`}>
          {initials(name)}
        </li>
      ))}
      {rest > 0 && <li style={style} aria-label={`${rest} anggota lain`} className={`${circle} bg-muted`}>+{rest}</li>}
    </ul>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 28, max: 72, step: 4, default: 48, unit: ' px' },
  overlap: { type: 'range', label: 'Tumpukan', min: 0, max: 28, step: 2, default: 8, unit: ' px' },
  max: { type: 'range', label: 'Jumlah tampil', min: 1, max: 6, step: 1, default: 4 },
} satisfies Controls

import type { Controls } from '@/lib/controls'
const slides = [['Pagi', '#fbbf24', '#422006'], ['Siang', '#38bdf8', '#082f49'], ['Sore', '#fb7185', '#4c0519'], ['Malam', '#312e81', '#e0e7ff']]

export default function ScrollSnap({ axis = 'vertikal', strength = 'mandatory', size = 100 }) {
  const across = axis === 'horizontal'
  return (
    <div tabIndex={0} aria-label="Empat waktu dalam sehari" style={{ scrollSnapType: `${across ? 'x' : 'y'} ${strength}` }} className={`[container-type:size] ${across ? 'flex overflow-x-auto' : 'overflow-y-auto'}`}>
      {slides.map(([name, background, color]) => <section key={name} style={{ background, color, scrollSnapAlign: 'start', [across ? 'width' : 'height']: `${size}${across ? 'cqw' : 'cqh'}`, [across ? 'height' : 'width']: '100%' }} className="grid shrink-0 place-items-center text-7xl font-semibold tracking-tight">{name}</section>)}
    </div>
  )
}

export const controls = {
  axis: { type: 'select', label: 'Arah', options: ['vertikal', 'horizontal'], default: 'vertikal' },
  strength: { type: 'select', label: 'Kekuatan', options: ['mandatory', 'proximity'], default: 'mandatory' },
  size: { type: 'range', label: 'Ukuran bagian', min: 50, max: 100, step: 5, default: 100, unit: ' %' },
} satisfies Controls

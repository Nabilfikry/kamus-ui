import type { Controls } from '@/lib/controls'
export default function NestedRadius({ radius = 40, padding = 16, correct = true }) {
  return (
    <div style={{ borderRadius: radius, padding }} className="w-72 bg-chart-3">
      <div style={{ borderRadius: correct ? Math.max(0, radius - padding) : radius }} className="grid h-44 place-items-center bg-[#fef3c7] text-center text-[#451a03]"><p><b className="block text-3xl tabular-nums">{correct ? Math.max(0, radius - padding) : radius} px</b>radius dalam</p></div>
    </div>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Radius luar', min: 0, max: 80, step: 2, default: 40, unit: ' px' },
  padding: { type: 'range', label: 'Jarak', min: 4, max: 48, step: 2, default: 16, unit: ' px' },
  correct: { type: 'toggle', label: 'Dihitung', default: true },
} satisfies Controls

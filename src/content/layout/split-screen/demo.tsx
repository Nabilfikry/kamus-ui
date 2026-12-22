import type { Controls } from '@/lib/controls'
export default function SplitScreen({ ratio = 50, stack = false }) {
  return (
    <div style={stack ? { gridTemplateRows: `${ratio}fr ${100 - ratio}fr` } : { gridTemplateColumns: `${ratio}fr ${100 - ratio}fr` }} className="grid overflow-hidden text-2xl font-semibold">
      <a href="#pagi" className="grid place-items-center bg-[#fbbf24] text-[#451a03] transition-[filter] hover:brightness-105">Pagi</a><a href="#malam" className="grid place-items-center bg-[#312e81] text-white transition-[filter] hover:brightness-125">Malam</a>
    </div>
  )
}

export const controls = {
  ratio: { type: 'range', label: 'Bagian pertama', min: 20, max: 80, step: 1, default: 50, unit: '%' },
  stack: { type: 'toggle', label: 'Ditumpuk', default: false },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function LineArt({ stroke = 3, offset = 8, color = '#fb923c' }) {
  return (
    <svg role="img" aria-label="Secangkir teh dan buku" viewBox="0 0 240 180" className="w-full max-w-sm">
      <g fill={color} transform={`translate(${offset} ${offset})`}><path d="M60 70h84v34a34 34 0 01-34 34H94a34 34 0 01-34-34z" /><path d="M40 146h150v14H40z" /></g>
      <g fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"><path d="M60 70h84v34a34 34 0 01-34 34H94a34 34 0 01-34-34z" /><path d="M144 80h12a16 16 0 010 32h-13" /><path d="M40 146h150v14H40zM52 146v14M176 146v14" /><path d="M84 54q-8-10 0-18t0-18M104 54q-8-10 0-18t0-18M124 54q-8-10 0-18t0-18" /><path d="M96 70v22M90 92h12v14H90z" /></g>
    </svg>
  )
}

export const controls = {
  stroke: { type: 'range', label: 'Tebal garis', min: 1, max: 8, step: 0.5, default: 3, unit: ' px' },
  offset: { type: 'range', label: 'Geser warna', min: 0, max: 24, step: 1, default: 8, unit: ' px' },
  color: { type: 'color', label: 'Warna isi', default: '#fb923c' },
} satisfies Controls

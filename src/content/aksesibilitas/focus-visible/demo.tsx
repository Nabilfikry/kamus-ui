import type { Controls } from '@/lib/controls'

export default function FocusVisible({ width = 3, offset = 3, color = '#5b8dff' }) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <style>{`.focus-demo:focus-visible { outline: ${width}px solid ${color}; outline-offset: ${offset}px }`}</style>
      {['Kopi', 'Teh', 'Cokelat'].map((name) => (
        <button key={name} className="focus-demo h-10 rounded-full bg-muted px-5 text-sm font-medium">
          {name}
        </button>
      ))}
      <p className="w-full text-center text-sm text-muted-foreground">Klik salah satu, lalu tekan Tab</p>
    </div>
  )
}

export const controls = {
  width: { type: 'range', label: 'Tebal', min: 1, max: 8, step: 1, default: 3, unit: ' px' },
  offset: { type: 'range', label: 'Jarak', min: 0, max: 12, step: 1, default: 3, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#5b8dff' },
} satisfies Controls

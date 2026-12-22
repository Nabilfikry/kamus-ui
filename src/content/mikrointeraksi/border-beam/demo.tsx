import type { Controls } from '@/lib/controls'
export default function BorderBeam({ duration = 4, width = 2, length = 70 }) {
  return (
    <div style={{ padding: width, background: `conic-gradient(from var(--sudut), transparent ${360 - length}deg, var(--chart-3) ${360 - length * 0.4}deg, var(--chart-4) 360deg), var(--border)`, animation: `keliling ${duration}s linear infinite` }} className="w-full max-w-xs rounded-3xl">
      <style>{"@property --sudut { syntax: '<angle>'; inherits: false; initial-value: 0deg } @keyframes keliling { to { --sudut: 360deg } }"}</style>
      <div style={{ borderRadius: `calc(1.5rem - ${width}px)` }} className="bg-card p-7"><h3 className="text-xl font-semibold">Paket keluarga</h3><p className="mt-2 text-muted-foreground">Enam porsi, satu harga, diantar sebelum magrib.</p><p className="mt-6 text-3xl font-semibold tracking-tight">Rp189.000</p></div>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Satu putaran', min: 1, max: 15, step: 0.5, default: 4, unit: ' detik' },
  width: { type: 'range', label: 'Tebal tepi', min: 1, max: 8, step: 1, default: 2, unit: ' px' },
  length: { type: 'range', label: 'Panjang cahaya', min: 20, max: 240, step: 10, default: 70, unit: ' derajat' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Color603010({ second = 30, accent = 10, main = '#fef3c7', support = '#134e4a', pop = '#f97316' }) {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="flex h-10 overflow-hidden rounded-lg border">{[[main, 100 - second - accent], [support, second], [pop, accent]].map(([c, w]) => <span key={String(c)} style={{ background: String(c), width: `${w}%` }} />)}</div>
      <div style={{ background: main }} className="relative h-56 overflow-hidden rounded-2xl"><div style={{ background: support, height: `${second * 1.3}%` }} className="absolute inset-x-0 bottom-0" /><p style={{ color: support }} className="p-5 text-3xl leading-none font-bold tracking-tight">Teras<br />sore</p><span style={{ background: pop, width: `${accent * 2.6}%` }} className="absolute right-6 bottom-6 aspect-square rounded-full" /></div>
    </div>
  )
}

export const controls = {
  second: { type: 'range', label: 'Pendukung', min: 5, max: 50, step: 1, default: 30, unit: '%' },
  accent: { type: 'range', label: 'Aksen', min: 1, max: 40, step: 1, default: 10, unit: '%' },
  main: { type: 'color', label: 'Warna dominan', default: '#fef3c7' },
  support: { type: 'color', label: 'Warna pendukung', default: '#134e4a' },
  pop: { type: 'color', label: 'Warna aksen', default: '#f97316' },
} satisfies Controls

import type { Controls } from '@/lib/controls'

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

export default function ColorContrast({ text = '#ffffff', background = '#2563eb' }) {
  const ratio = contrast(text, background)
  const checks = [
    { label: 'Teks biasa', min: 4.5 },
    { label: 'Teks besar', min: 3 },
    { label: 'Tingkat AAA', min: 7 },
  ]
  return (
    <div className="w-full max-w-72">
      <div className="rounded-2xl border p-5" style={{ color: text, background }}>
        <p className="text-4xl font-semibold tracking-tight">{(Math.floor(ratio * 100) / 100).toFixed(2)}</p>
        <p className="mt-1 text-sm">Seduh kopi dengan air 92 derajat.</p>
      </div>
      <dl className="mt-3 text-sm">
        {checks.map((c) => (
          <div key={c.label} className="flex justify-between border-b py-2">
            <dt>
              {c.label} <span className="text-muted-foreground">≥ {c.min}</span>
            </dt>
            <dd className="font-medium">{ratio >= c.min ? 'Lolos' : 'Gagal'}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export const controls = {
  text: { type: 'color', label: 'Warna teks', default: '#ffffff' },
  background: { type: 'color', label: 'Warna latar', default: '#2563eb' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
export default function Typography({ size = 16, leading = 1.65, width = 48 }) {
  return (
    <article style={{ fontSize: size, lineHeight: leading, maxWidth: `${width}ch` }}>
      <h2 className="text-[1.6em] leading-tight font-semibold tracking-tight">Menyeduh dengan sabar</h2>
      <p className="mt-[0.8em] text-muted-foreground">Air yang terlalu panas membuat kopi pahit. Tunggu <strong className="text-foreground">satu menit</strong> setelah mendidih.</p>
      <blockquote className="mt-[1.2em] border-l-3 border-chart-3 pl-[1em] font-medium">Rasa terbaik datang dari takaran yang ajek.</blockquote>
      <ul className="mt-[1em] list-disc pl-[1.2em] marker:text-chart-3">
        <li>15 gram kopi</li>
        <li>240 ml air</li>
      </ul>
    </article>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran teks', min: 13, max: 20, step: 1, default: 16, unit: ' px' },
  leading: { type: 'range', label: 'Tinggi baris', min: 1.2, max: 2, step: 0.05, default: 1.65 },
  width: { type: 'range', label: 'Panjang baris', min: 24, max: 70, step: 2, default: 48, unit: ' ch' },
} satisfies Controls

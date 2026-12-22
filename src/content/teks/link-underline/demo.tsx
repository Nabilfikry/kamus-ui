import type { Controls } from '@/lib/controls'
const styles: Record<string, string> = {
  melintas: 'bg-[length:0%_2px] bg-right-bottom hover:bg-[length:100%_2px] hover:bg-left-bottom focus-visible:bg-[length:100%_2px]',
  'dari tengah': 'bg-[length:0%_2px] bg-bottom hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px]',
  naik: 'bg-[length:100%_2px] bg-bottom hover:bg-[length:100%_100%] hover:text-black focus-visible:bg-[length:100%_100%]',
}

export default function LinkUnderline({ variant = 'melintas', duration = 0.35 }) {
  return (
    <nav aria-label="Contoh" className="grid gap-5 text-4xl font-semibold tracking-tight">
      {['Karya terbaru', 'Tentang kami', 'Kirim pesan'].map((label, i) => (
        <a key={label} href="#contoh" onClick={(e) => e.preventDefault()} style={{ transitionDuration: `${duration}s`, backgroundImage: `linear-gradient(var(--chart-${[3, 4, 2][i]}), var(--chart-${[3, 4, 2][i]}))` }} className={`w-fit bg-no-repeat pb-1 transition-[background-size,color] ${styles[variant]}`}>{label}</a>
      ))}
    </nav>
  )
}

export const controls = {
  variant: { type: 'select', label: 'Gaya', options: ['melintas', 'dari tengah', 'naik'], default: 'melintas' },
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.2, step: 0.05, default: 0.35, unit: ' detik' },
} satisfies Controls

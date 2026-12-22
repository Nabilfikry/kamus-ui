import type { Controls } from '@/lib/controls'
export default function ShinyText({ duration = 2.2, width = 30 }) {
  return (
    <p role="status" className="text-2xl font-medium">
      <style>{'@keyframes shine { from { background-position: 150% 0 } to { background-position: -50% 0 } }'}</style>
      <span style={{ animation: `shine ${duration}s linear infinite`, backgroundImage: `linear-gradient(100deg, var(--muted-foreground) ${50 - width / 2}%, var(--foreground) 50%, var(--muted-foreground) ${50 + width / 2}%)` }} className="bg-[length:200%_100%] bg-clip-text text-transparent motion-reduce:[animation:none]!">Menyusun jadwal perjalanan…</span>
    </p>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.6, max: 6, step: 0.2, default: 2.2, unit: ' detik' },
  width: { type: 'range', label: 'Lebar kilau', min: 8, max: 80, step: 2, default: 30, unit: ' %' },
} satisfies Controls

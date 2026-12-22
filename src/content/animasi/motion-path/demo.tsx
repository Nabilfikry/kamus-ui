import type { Controls } from '@/lib/controls'
import { Plane } from 'lucide-react'

const path = 'M20 190C70 40 150 40 170 120S260 220 290 110S330 20 380 40'

export default function MotionPath({ duration = 5, follow = true }) {
  return (
    <div role="img" aria-label="Pesawat mengikuti rute" className="relative h-56 w-[400px] origin-center max-sm:scale-[0.82]">
      <style>{'@keyframes terbang { from { offset-distance: 0% } to { offset-distance: 100% } }'}</style>
      <svg viewBox="0 0 400 224" className="absolute inset-0"><path d={path} fill="none" stroke="var(--chart-2)" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" /><circle cx="20" cy="190" r="7" fill="var(--chart-3)" /><circle cx="380" cy="40" r="7" fill="var(--chart-4)" /></svg>
      <span style={{ offsetPath: `path('${path}')`, offsetRotate: follow ? 'auto' : '0deg', animation: `terbang ${duration}s ease-in-out infinite` }} className="absolute top-0 left-0"><Plane className="size-9 rotate-45 fill-foreground" /></span>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 1, max: 15, step: 0.5, default: 5, unit: ' detik' },
  follow: { type: 'toggle', label: 'Menghadap arah', default: true },
} satisfies Controls

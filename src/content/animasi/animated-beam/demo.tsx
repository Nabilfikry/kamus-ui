import type { Controls } from '@/lib/controls'
import { Camera, Database, FileText, Mail, Smartphone } from 'lucide-react'

const lines = [['M40 40C120 40 110 110 180 110', '--chart-3', Camera], ['M40 110H180', '--chart-4', Mail], ['M40 180C120 180 110 110 180 110', '--chart-2', FileText]] as const
const node = 'absolute grid size-12 -translate-1/2 place-items-center rounded-full border bg-card'

export default function AnimatedBeam({ duration = 2.4, length = 40 }) {
  const beam = (d: string, color: string, delay: number, key?: string) => <g key={key}><path d={d} stroke="var(--border)" strokeWidth="2" /><path d={d} pathLength={200} stroke={`var(${color})`} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${length} 400`} style={{ animation: `alir ${duration}s linear ${delay}s infinite` }} /></g>
  return (
    <div role="img" aria-label="Foto, surel, dan dokumen masuk ke basis data lalu ke ponsel" className="relative h-[220px] w-[340px]">
      <style>{`@keyframes alir { from { stroke-dashoffset: ${length} } to { stroke-dashoffset: -220 } }`}</style>
      <svg viewBox="0 0 340 220" fill="none" className="absolute inset-0">{lines.map(([d, color], i) => beam(d, color, i * -0.5, d))}{beam('M180 110H300', '--chart-5', -0.9)}</svg>
      {lines.map(([, color, Icon], i) => <span key={color} style={{ left: 40, top: 40 + i * 70 }} className={node}><Icon className="size-5" /></span>)}
      <span style={{ left: 180, top: 110 }} className={`${node} size-16! bg-foreground! text-background`}><Database className="size-6" /></span><span style={{ left: 300, top: 110 }} className={node}><Smartphone className="size-5" /></span>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.6, max: 6, step: 0.2, default: 2.4, unit: ' detik' },
  length: { type: 'range', label: 'Panjang cahaya', min: 10, max: 120, step: 5, default: 40 },
} satisfies Controls

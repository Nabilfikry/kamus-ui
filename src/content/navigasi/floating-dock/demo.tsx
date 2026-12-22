import type { Controls } from '@/lib/controls'
import { useRef, type ReactNode } from 'react'
import { Calendar, House, Mail, Music, Settings } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'

const apps = [
  { label: 'Beranda', icon: <House /> },
  { label: 'Surat', icon: <Mail /> },
  { label: 'Kalender', icon: <Calendar /> },
  { label: 'Musik', icon: <Music /> },
  { label: 'Pengaturan', icon: <Settings /> },
]

type ItemProps = { mouseX: MotionValue<number>; size: number; range: number; label: string; children: ReactNode }

function DockItem({ mouseX, size, range, label, children }: ItemProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const target = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect()
    const distance = box ? Math.abs(x - box.left - box.width / 2) : Infinity
    return 40 + (size - 40) * Math.max(0, 1 - distance / range)
  })
  const width = useSpring(target, { stiffness: 300, damping: 25, mass: 0.3 })
  return (
    <motion.button
      ref={ref}
      aria-label={label}
      style={{ width, height: width }}
      className="grid shrink-0 place-items-center rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground [&_svg]:size-1/2"
    >
      {children}
    </motion.button>
  )
}

export default function FloatingDock({ size = 68, range = 110 }) {
  const mouseX = useMotionValue(Infinity)
  return (
    <div
      onPointerMove={(e) => e.pointerType === 'mouse' && mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className="flex h-14 items-end gap-2 rounded-2xl border bg-card px-2 pb-2"
    >
      {apps.map((app) => (
        <DockItem key={app.label} mouseX={mouseX} size={size} range={range} label={app.label}>
          {app.icon}
        </DockItem>
      ))}
    </div>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran maksimum', min: 40, max: 110, step: 2, default: 68, unit: ' px' },
  range: { type: 'range', label: 'Jangkauan', min: 40, max: 260, step: 10, default: 110, unit: ' px' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const panels = [['Pesisir', '#0f766e'], ['Ladang', '#4d7c0f'], ['Kota', '#be185d'], ['Kawah', '#c2410c'], ['Malam', '#5b21b6']]

export default function HorizontalScroll({ width = 72, length = 400 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  const x = useTransform(scrollYProgress, (v) => `${-v * (panels.length * width - 100)}cqw`)
  return (
    <div ref={box} tabIndex={0} className="overflow-y-auto [container-type:size]">
      <div style={{ height: `${length}cqh` }}>
        <div className="sticky top-0 h-[100cqh] overflow-hidden">
          <motion.ul style={{ x }} className="flex h-full w-max">
            {panels.map(([name, color], i) => <li key={name} style={{ width: `${width}cqw` }} className="h-full p-2"><div style={{ background: color }} className="flex h-full flex-col justify-between rounded-2xl p-6 text-white"><span className="font-mono text-sm">{i + 1}</span><h3 className="text-4xl font-semibold tracking-tight">{name}</h3></div></li>)}
          </motion.ul>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar panel', min: 40, max: 100, step: 4, default: 72, unit: ' %' },
  length: { type: 'range', label: 'Panjang guliran', min: 200, max: 800, step: 50, default: 400, unit: ' %' },
} satisfies Controls

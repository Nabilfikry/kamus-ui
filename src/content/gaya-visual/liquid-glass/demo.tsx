import type { Controls } from '@/lib/controls'
import { useId, useRef } from 'react'
import { motion } from 'motion/react'

const map = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="80"><linearGradient id="x"><stop stop-color="red"/><stop offset="1"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="lime"/><stop offset="1"/></linearGradient><rect width="200" height="80" fill="url(#x)"/><rect width="200" height="80" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="11" y="11" width="178" height="58" rx="29" fill="rgb(128,128,0)" style="filter:blur(7px)"/></svg>')}`

export default function LiquidGlass({ bend = 60, blur = 1, shine = 0.6 }) {
  const id = useId().replace(/\W/g, ''), box = useRef<HTMLDivElement>(null)
  return (
    <div ref={box} className="relative grid h-72 w-full max-w-md place-items-center overflow-hidden rounded-3xl bg-[#fef3c7]">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ background: ['#f97316', '#fef3c7', '#0f766e', '#fbbf24', '#be185d'][(i * 3 + (i >> 2)) % 5], borderRadius: i % 3 ? 0 : '50%' }} />)}</div>
      <svg aria-hidden className="absolute size-0"><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feImage href={map} width="200" height="80" preserveAspectRatio="none" result="peta" /><feDisplacementMap in="SourceGraphic" in2="peta" scale={bend} xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      <motion.div drag dragConstraints={box} whileTap={{ scale: 1.05 }} style={{ backdropFilter: `blur(${blur}px) url(#${id})`, boxShadow: `inset 0 1px 1px rgb(255 255 255 / ${shine}), inset 0 0 12px rgb(255 255 255 / ${shine * 0.5}), 0 10px 30px #0004` }} className="relative flex h-20 w-50 cursor-grab touch-none items-center justify-center gap-7 rounded-full bg-white/15 active:cursor-grabbing">
        {['M6 4l14 8-14 8z', 'M5 4h4v16H5zM15 4h4v16h-4z', 'M4 4l10 8-10 8zM16 4h4v16h-4z'].map((d) => <svg key={d} aria-hidden viewBox="0 0 24 24" className="size-6 fill-black"><path d={d} /></svg>)}
      </motion.div>
    </div>
  )
}

export const controls = {
  bend: { type: 'range', label: 'Pembiasan', min: 0, max: 160, step: 5, default: 60 },
  blur: { type: 'range', label: 'Blur', min: 0, max: 16, step: 0.5, default: 1, unit: ' px' },
  shine: { type: 'range', label: 'Kilau', min: 0, max: 1, step: 0.05, default: 0.6 },
} satisfies Controls

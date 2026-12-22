import type { Controls } from '@/lib/controls'
import { useRef } from 'react'
import { motion } from 'motion/react'

const photos = [['#fdba74', 'M0 70L30 35L52 58L70 42L100 72V100H0Z', '#9a3412', 'Bromo, jam lima', -7, '9%', '7%'], ['#a5f3fc', 'M0 60Q25 45 50 60T100 60V100H0Z', '#0e7490', 'Ombak pertama', 5, '62%', '5%'], ['#d9f99d', 'M50 20L78 65H62V90H38V65H22Z', '#3f6212', 'Pohon tua', -3, '54%', '44%']] as const

export default function Scrapbook({ messy = 1, tape = true, paper = '#e7dcc6' }) {
  const box = useRef<HTMLElement>(null)
  return (
    <section ref={box} style={{ backgroundColor: paper }} className="relative overflow-hidden text-[#292524]">
      <h1 className="absolute bottom-6 left-6 max-w-[9ch] -rotate-2 font-[Georgia,serif] text-3xl leading-none italic sm:text-5xl">Liburan yang salah jalan</h1>
      {photos.map(([back, d, ink, text, turn, left, top]) => <motion.figure key={text} drag dragConstraints={box} whileDrag={{ scale: 1.06 }} style={{ rotate: turn * messy, left, top }} className="absolute w-40 cursor-grab touch-none bg-white p-2.5 pb-1 shadow-[0_3px_8px_#0003] active:cursor-grabbing sm:w-52">{tape && <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-[#fde047]/80" />}<svg aria-hidden viewBox="0 0 100 100" style={{ background: back }}><path d={d} fill={ink} /></svg><figcaption className="py-2 text-center font-[Georgia,serif] italic">{text}</figcaption></motion.figure>)}
      <svg aria-hidden viewBox="0 0 120 60" className="absolute right-[6%] bottom-8 w-36 fill-none stroke-[#be123c] stroke-3"><path d="M5 40Q30 5 60 30T110 20M98 12L112 20L102 32" strokeLinecap="round" /></svg>
    </section>
  )
}

export const controls = {
  messy: { type: 'range', label: 'Kemiringan', min: 0, max: 3, step: 0.1, default: 1, unit: ' x' },
  tape: { type: 'toggle', label: 'Selotip', default: true },
  paper: { type: 'color', label: 'Warna kertas', default: '#e7dcc6' },
} satisfies Controls

import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'
import { motion } from 'motion/react'

const raised = 'border-2 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0]'

export default function RetroOs({ desk = '#008080', bar = '#000080' }) {
  const [open, setOpen] = useState([0, 1]), box = useRef<HTMLElement>(null)
  const windows: [string, React.ReactNode, string][] = [['Tentang.txt', <p key="t" className="h-24 overflow-auto border-2 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white p-2">Halo, saya membuat gim kecil dan memperbaiki radio.</p>, '8% 10%'], ['Lukis.exe', <svg key="l" aria-hidden viewBox="0 0 120 60" className="h-28 bg-white"><circle cx="30" cy="30" r="18" fill="#ff0000" /><path d="M50 50L75 10L100 50z" fill="#ffff00" stroke="#000" /><path d="M10 54q20-14 40 0t50-4" stroke="#0000ff" strokeWidth="3" fill="none" /></svg>, '38% 38%']]
  return (
    <section ref={box} style={{ background: desk }} className="relative overflow-hidden font-[Tahoma,Verdana,sans-serif] text-sm text-black">
      {windows.map(([name, body, at], i) => open.includes(i) && <motion.div key={name} drag dragConstraints={box} dragMomentum={false} onPointerDown={() => setOpen([...open.filter((o) => o !== i), i])} style={{ left: at.split(' ')[0], top: at.split(' ')[1], zIndex: open.indexOf(i) }} className={`absolute w-64 touch-none p-0.5 ${raised}`}><div style={{ background: bar }} className="flex items-center justify-between px-1.5 py-1 font-bold text-white"><span>{name}</span><button aria-label={`Tutup ${name}`} onClick={() => setOpen(open.filter((o) => o !== i))} className={`grid h-5 w-6 place-items-center text-xs text-black ${raised}`}>✕</button></div><div className="p-2">{body}</div></motion.div>)}
      <div className={`absolute inset-x-0 bottom-0 z-10 flex gap-1 p-1 ${raised}`}>{windows.map(([name], i) => <button key={name} aria-pressed={open.includes(i)} onClick={() => setOpen(open.includes(i) ? open.filter((o) => o !== i) : [...open, i])} className={`px-3 py-1 font-bold ${raised} aria-pressed:border-t-[#404040] aria-pressed:border-l-[#404040] aria-pressed:border-r-white aria-pressed:border-b-white`}>{name}</button>)}</div>
    </section>
  )
}

export const controls = {
  desk: { type: 'color', label: 'Warna desktop', default: '#008080' },
  bar: { type: 'color', label: 'Warna judul', default: '#000080' },
} satisfies Controls

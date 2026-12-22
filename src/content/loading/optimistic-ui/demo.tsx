import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Check, CircleAlert, Clock } from 'lucide-react'
import { motion } from 'motion/react'

type Item = { id: number; text: string; state: 'kirim' | 'sampai' | 'gagal' }
const samples = ['Bawa payung ya', 'Aku sudah di stasiun', 'Ketemu di pintu timur', 'Lima menit lagi']

export default function OptimisticUI({ latency = 1200, fail = false }) {
  const [items, setItems] = useState<Item[]>([{ id: 0, text: 'Jadi berangkat jam berapa?', state: 'sampai' }])
  const mark = (id: number, state: Item['state']) => setItems((list) => list.map((i) => (i.id === id ? { ...i, state } : i)))
  const deliver = (id: number, ok: boolean) => { mark(id, 'kirim'); setTimeout(() => mark(id, ok ? 'sampai' : 'gagal'), latency) }
  const add = () => { const id = Date.now(); setItems((list) => [...list.slice(-3), { id, text: samples[list.length % 4], state: 'kirim' }]); setTimeout(() => mark(id, fail ? 'gagal' : 'sampai'), latency) }
  return (
    <div className="flex h-80 w-full max-w-xs flex-col text-sm">
      <ul aria-live="polite" className="flex flex-1 flex-col items-end justify-end gap-2.5 overflow-hidden">
        {items.map(({ id, text, state }) => (
          <motion.li key={id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: state === 'kirim' ? 0.6 : 1, y: 0 }} className={`flex items-center gap-2.5 rounded-2xl rounded-br-md px-4 py-2.5 font-medium text-white ${state === 'gagal' ? 'bg-[#b91c1c]' : 'bg-[#0f766e]'}`}>
            {text}{state === 'gagal' ? <button onClick={() => deliver(id, true)} className="flex items-center gap-1 underline"><CircleAlert className="size-4" />Kirim ulang</button> : state === 'kirim' ? <Clock aria-label="Mengirim" className="size-3.5" /> : <Check aria-label="Terkirim" className="size-3.5" />}
          </motion.li>
        ))}
      </ul>
      <button onClick={add} className="mt-4 rounded-full bg-foreground py-3 font-semibold text-background">Kirim pesan contoh</button>
    </div>
  )
}

export const controls = {
  latency: { type: 'range', label: 'Waktu server', min: 200, max: 4000, step: 100, default: 1200, unit: ' ms' },
  fail: { type: 'toggle', label: 'Server menolak', default: false },
} satisfies Controls

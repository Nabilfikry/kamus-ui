import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const facts = [['Vegetarian', 'dari obrolan resep', 'bg-chart-2'], ['Suka jawaban singkat', 'dari pengaturan', 'bg-chart-5'], ['Tinggal di Malang', 'dari obrolan cuaca', 'bg-chart-3']]

export default function MemoryPanel() {
  const [on, setOn] = useState(true)
  const [items, setItems] = useState(facts)
  return (
    <div className="w-full max-w-80 text-sm">
      <label className="mb-4 flex justify-between font-medium">Ingat tentang saya<input type="checkbox" role="switch" checked={on} onChange={() => setOn(!on)} className="size-5 accent-chart-2" /></label>
      <ul className={`transition-opacity ${on ? '' : 'opacity-40'}`}>
        <AnimatePresence>
          {items.map(([fact, from, color]) => (
            <motion.li key={fact} exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><div className="mb-2 flex items-center gap-3 rounded-xl border bg-card px-3.5 py-2.5"><span className={`h-8 w-1 rounded-full ${color}`} /><span className="flex-1 font-medium">{fact}<span className="block font-normal text-muted-foreground">{from}</span></span><button disabled={!on} aria-label={`Lupakan ${fact}`} onClick={() => setItems(items.filter(([f]) => f !== fact))} className="text-link">Lupakan</button></div></motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p aria-live="polite" className="mt-2 text-muted-foreground">{on ? `${items.length} hal diingat.` : 'Ingatan dimatikan.'} {items.length < 3 && <button onClick={() => setItems(facts)} className="text-link">Kembalikan</button>}</p>
    </div>
  )
}

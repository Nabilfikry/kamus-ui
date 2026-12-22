import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const Weather = () => <div className="rounded-2xl bg-[linear-gradient(150deg,#0e7490,#1e3a8a)] p-5 text-white"><p>Bandung, besok</p><p className="my-1 text-4xl font-semibold">24°</p><div className="mt-3 flex justify-between text-xs">{[22, 24, 27, 25, 21].map((t, i) => <span key={i} className="text-center">{t}°<span style={{ height: (t - 18) * 5 }} className="mt-1 block w-6 rounded bg-[#fcd34d]" /></span>)}</div></div>
const Split = () => { const [n, setN] = useState(3); return <div className="rounded-2xl border bg-card p-5"><label className="flex justify-between">Orang <b>{n}</b><input type="range" min={1} max={8} value={n} onChange={(e) => setN(+e.target.value)} className="w-32 accent-chart-4" /></label><p className="mt-4 text-3xl font-semibold tabular-nums">Rp{Math.ceil(240 / n)}.000</p><p className="text-muted-foreground">per orang dari Rp240.000</p></div> }
const Colors = () => <div className="grid h-32 grid-cols-4 overflow-hidden rounded-2xl">{['#7c2d12', '#ea580c', '#fbbf24', '#115e59'].map((c) => <span key={c} style={{ background: c }} className={`flex items-end p-2 font-mono text-[10px] ${c === '#fbbf24' || c === '#ea580c' ? 'text-black' : 'text-white'}`}>{c}</span>)}</div>
const answers = { 'Cuaca besok?': Weather, 'Bagi tagihan 240 ribu': Split, 'Palet warna senja': Colors }

export default function GenerativeUi() {
  const [ask, setAsk] = useState<keyof typeof answers>('Bagi tagihan 240 ribu')
  const Answer = answers[ask]
  return (
    <div className="w-full max-w-sm text-sm">
      <div className="min-h-44"><AnimatePresence mode="wait"><motion.div key={ask} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><Answer /></motion.div></AnimatePresence></div>
      <div className="mt-4 flex flex-wrap gap-2">{(Object.keys(answers) as (keyof typeof answers)[]).map((name) => <button key={name} aria-pressed={ask === name} onClick={() => setAsk(name)} className={`rounded-full px-3.5 py-2 ${ask === name ? 'bg-accent' : 'bg-muted'}`}>{name}</button>)}</div>
    </div>
  )
}

import { useState } from 'react'
import { motion } from 'motion/react'

const all = [['Ayu', 'bg-chart-4'], ['Bima', 'bg-chart-2'], ['Citra', 'bg-chart-5'], ['Dimas', 'bg-chart-3'], ['Eka', 'bg-chart-1']]

export default function TransferList() {
  const [team, setTeam] = useState(['Citra'])
  const column = (title: string, inTeam: boolean) => {
    const people = all.filter(([name]) => team.includes(name) === inTeam)
    return (
      <div className="min-h-60 rounded-2xl border bg-card p-3">
        <h3 className="mb-2 px-1 font-medium">{title} ({people.length})</h3>
        <ul className="space-y-1.5">
          {people.map(([name, color]) => (
            <motion.li key={name} layoutId={name} transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}>
              <button aria-label={inTeam ? `Keluarkan ${name}` : `Masukkan ${name}`} onClick={() => setTeam(inTeam ? team.filter((n) => n !== name) : [...team, name])} className="flex w-full items-center gap-2.5 rounded-lg bg-background px-2.5 py-1.5 text-left hover:bg-muted">
                <span className={`size-3 rounded-full ${color}`} />{name}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    )
  }
  return <div className="grid w-full max-w-sm grid-cols-2 gap-3 text-sm">{column('Semua', false)}{column('Tim', true)}</div>
}

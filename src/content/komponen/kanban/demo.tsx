import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'

const columns = [
  { name: 'Antre', color: 'bg-chart-3' },
  { name: 'Dikerjakan', color: 'bg-chart-1' },
  { name: 'Selesai', color: 'bg-chart-2' },
]

export default function Kanban() {
  const [cards, setCards] = useState([
    { title: 'Riset warna', at: 0 },
    { title: 'Uji form', at: 0 },
    { title: 'Desain kartu', at: 1 },
    { title: 'Audit teks', at: 2 },
  ])
  const move = (title: string, at: number) => setCards((all) => all.map((card) => (card.title === title ? { ...card, at } : card)))
  return (
    <div className="grid w-full max-w-lg grid-cols-3 gap-2 text-xs sm:gap-3 sm:text-sm">
      {columns.map((column, at) => (
        <section
          key={column.name}
          aria-label={column.name}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => move(e.dataTransfer.getData('text'), at)}
          className="min-h-52 rounded-xl bg-card p-2"
        >
          <h3 className="mb-2 flex items-center gap-1.5 px-1 font-medium"><span className={`size-2 rounded-full ${column.color}`} />{column.name}</h3>
          {cards.filter((card) => card.at === at).map((card) => (
            <motion.div key={card.title} layoutId={card.title} className="mb-2 rounded-lg border bg-background">
              <div draggable onDragStart={(e) => e.dataTransfer.setData('text', card.title)} className="cursor-grab p-2.5">
                <p>{card.title}</p>
                <div className="mt-2 flex justify-between text-muted-foreground">
                  <button aria-label={`Mundurkan ${card.title}`} disabled={at === 0} onClick={() => move(card.title, at - 1)} className="disabled:opacity-25"><ArrowLeft className="size-4" /></button>
                  <button aria-label={`Majukan ${card.title}`} disabled={at === 2} onClick={() => move(card.title, at + 1)} className="disabled:opacity-25"><ArrowRight className="size-4" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </section>
      ))}
    </div>
  )
}

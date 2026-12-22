import { useState } from 'react'
import { Check, X } from 'lucide-react'

const parts = [
  'Kami ',
  { del: 'ingin memberitahukan bahwa', ins: 'memberi tahu:' },
  ' kedai tutup pada hari Senin ',
  { del: 'dikarenakan adanya', ins: 'karena' },
  ' perbaikan lantai.',
]

export default function DiffReview() {
  const [choice, setChoice] = useState<Record<number, 'ins' | 'del'>>({})
  const button = 'inline-grid size-6 place-items-center rounded-md align-middle'
  return (
    <div className="w-full max-w-sm">
      <p className="text-lg leading-10">
        {parts.map((part, i) => {
          if (typeof part === 'string') return <span key={i}>{part}</span>
          if (choice[i]) return <span key={i}>{part[choice[i]]}</span>
          return (
            <span key={i}>
              <del className="rounded bg-chart-4/25 px-1 decoration-chart-4 decoration-2">{part.del}</del>{' '}
              <ins className="rounded bg-chart-2/25 px-1 decoration-chart-2 decoration-2 underline-offset-4">{part.ins}</ins>{' '}
              <button aria-label={`Terima: ${part.ins}`} onClick={() => setChoice({ ...choice, [i]: 'ins' })} className={`${button} bg-[#0f766e] text-white`}><Check className="size-3.5" /></button>{' '}
              <button aria-label={`Tolak: ${part.ins}`} onClick={() => setChoice({ ...choice, [i]: 'del' })} className={`${button} bg-muted`}><X className="size-3.5" /></button>
            </span>
          )
        })}
      </p>
      <button onClick={() => setChoice({})} className="mt-4 text-sm text-link">Tampilkan lagi semua perubahan</button>
    </div>
  )
}

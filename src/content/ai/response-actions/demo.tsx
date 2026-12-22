import { useState } from 'react'
import { ChevronLeft, ChevronRight, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react'

const answers = ['Pakai satu warna aksen untuk tombol utama saja.', 'Batasi warna aksen pada hal yang bisa diklik.', 'Satu aksen cukup. Sisanya biarkan netral.']

export default function ResponseActions() {
  const [count, setCount] = useState(1)
  const [at, setAt] = useState(0)
  const [vote, setVote] = useState(0)
  const button = 'grid size-9 place-items-center rounded-lg hover:bg-muted disabled:opacity-30 [&_svg]:size-4'
  const move = (to: number) => { setAt(to); setVote(0) }
  return (
    <div className="w-full max-w-sm">
      <p className="min-h-16 text-lg leading-8">{answers[at]}</p>
      <div className="mt-2 flex items-center text-sm">
        <button aria-label="Bagus" aria-pressed={vote === 1} onClick={() => setVote(vote === 1 ? 0 : 1)} className={button}><ThumbsUp className={vote === 1 ? 'fill-chart-2 text-chart-2' : ''} /></button>
        <button aria-label="Kurang tepat" aria-pressed={vote === -1} onClick={() => setVote(vote === -1 ? 0 : -1)} className={button}><ThumbsDown className={vote === -1 ? 'fill-chart-4 text-chart-4' : ''} /></button>
        <button aria-label="Buat ulang" disabled={count === answers.length} onClick={() => { setCount(count + 1); move(count) }} className={button}><RefreshCw /></button>
        {count > 1 && <span className="ml-auto flex items-center tabular-nums"><button aria-label="Versi sebelumnya" disabled={!at} onClick={() => move(at - 1)} className={button}><ChevronLeft /></button>{at + 1}/{count}<button aria-label="Versi berikutnya" disabled={at === count - 1} onClick={() => move(at + 1)} className={button}><ChevronRight /></button></span>}
      </div>
    </div>
  )
}

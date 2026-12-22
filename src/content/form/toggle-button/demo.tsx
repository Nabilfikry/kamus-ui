import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'motion/react'

export default function LikeButton({ scale = 1.35 }) {
  const [liked, setLiked] = useState(false)
  return (
    <button aria-pressed={liked} aria-label="Suka" onClick={() => setLiked(!liked)} className="flex h-12 items-center gap-2.5 rounded-full border border-input px-5 font-medium tabular-nums hover:bg-muted">
      <motion.span key={String(liked)} initial={{ scale: liked ? scale : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>
        <Heart className={liked ? 'fill-chart-4 text-chart-4' : ''} />
      </motion.span>
      {128 + Number(liked)}
    </button>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Hentakan', min: 1, max: 2, step: 0.05, default: 1.35 },
} satisfies Controls

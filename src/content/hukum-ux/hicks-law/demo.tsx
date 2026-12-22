import type { Controls } from '@/lib/controls'
import { useRef, useState } from 'react'

const words = ['Susu', 'Gula', 'Kopi', 'Teh', 'Madu', 'Jahe', 'Lemon', 'Mint', 'Kelapa', 'Cokelat', 'Vanila', 'Karamel']

export default function HicksLaw({ choices = 6 }) {
  const [target, setTarget] = useState<string | null>(null)
  const [time, setTime] = useState<number | null>(null)
  const start = useRef(0)
  const visible = words.slice(0, choices)

  return (
    <div className="flex h-60 w-full max-w-xs flex-col items-center text-center">
      <p className="text-xl font-semibold tracking-tight" aria-live="polite">
        {target ? `Pilih “${target}”` : time ? `${(time / 1000).toFixed(2)} detik` : 'Siap?'}
      </p>
      {target ? (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {visible.map((word) => (
            <button
              key={word}
              onClick={(e) => {
                if (word !== target) return
                setTime(e.timeStamp - start.current)
                setTarget(null)
              }}
              className="h-9 rounded-full bg-muted px-3.5 text-sm hover:bg-accent"
            >
              {word}
            </button>
          ))}
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted-foreground">Temukan satu kata dari {choices} pilihan secepatnya.</p>
          <button
            onClick={(e) => {
              start.current = e.timeStamp
              setTarget(visible[Math.floor(Math.random() * visible.length)])
            }}
            className="mt-5 h-9 rounded-full bg-[#0f766e] px-4 text-sm font-medium text-white"
          >
            {time ? 'Coba lagi' : 'Mulai'}
          </button>
        </>
      )}
    </div>
  )
}

export const controls = {
  choices: { type: 'range', label: 'Jumlah pilihan', min: 2, max: 12, step: 1, default: 6 },
} satisfies Controls

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const total = 20
const format = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`

export default function VideoPlayer() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(4)
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setTime((t) => (t + 0.1) % total), 100)
    return () => clearInterval(id)
  }, [playing])
  return (
    <div className="relative aspect-video w-full max-w-md overflow-hidden rounded-2xl bg-[#1e1b4b] text-white">
      <span className="absolute size-24 rounded-full bg-chart-3" style={{ left: `${10 + time * 3}%`, top: `${55 - Math.sin((time / total) * Math.PI) * 45}%` }} />
      <span className="absolute inset-x-0 bottom-0 h-1/3 bg-chart-5" />
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-xl bg-black/65 px-3 py-2 text-xs tabular-nums">
        <button aria-label={playing ? 'Jeda' : 'Putar'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}
        </button>
        <span>{format(time)}</span>
        <input type="range" aria-label="Posisi video" min={0} max={total - 0.1} step={0.1} value={time} onChange={(e) => setTime(Number(e.target.value))} className="min-w-0 flex-1 accent-chart-3" />
        <span>{format(total)}</span>
      </div>
    </div>
  )
}

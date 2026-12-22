import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'

export default function DohertyThreshold({ delay = 1000, feedback = true }) {
  const [status, setStatus] = useState<'idle' | 'busy' | 'done'>('idle')
  useEffect(() => {
    if (status !== 'busy') return
    const id = setTimeout(() => setStatus('done'), delay)
    return () => clearTimeout(id)
  }, [status, delay])
  const showBusy = status === 'busy' && feedback
  return (
    <div className="text-center">
      <button
        onClick={() => setStatus('busy')}
        className="inline-flex h-11 w-44 items-center justify-center gap-2 rounded-full bg-[#6d28d9] font-medium text-white"
      >
        {showBusy && <LoaderCircle className="size-4 animate-spin" />}
        {showBusy ? 'Menyimpan…' : status === 'done' ? 'Tersimpan' : 'Simpan'}
      </button>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {delay < 400 ? 'Di bawah ambang, terasa seketika' : 'Di atas ambang, butuh umpan balik'}
      </p>
    </div>
  )
}

export const controls = {
  delay: { type: 'range', label: 'Jeda sistem', min: 0, max: 3000, step: 100, default: 1000, unit: ' ms' },
  feedback: { type: 'toggle', label: 'Umpan balik langsung', default: true },
} satisfies Controls

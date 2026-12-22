import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'

const keys = ['Ctrl', 'Shift', 'K']
const colors: Record<string, string> = { Ctrl: 'bg-chart-1/25 border-chart-1', Shift: 'bg-chart-5/25 border-chart-5', K: 'bg-chart-4/25 border-chart-4' }

export default function KeyboardKeys({ depth = 4 }) {
  const [down, setDown] = useState<string[]>([])
  useEffect(() => {
    const sync = (e: KeyboardEvent) =>
      setDown([e.ctrlKey && 'Ctrl', e.shiftKey && 'Shift', e.type === 'keydown' && e.key.toLowerCase() === 'k' && 'K'].filter((key) => key !== false))
    window.addEventListener('keydown', sync)
    window.addEventListener('keyup', sync)
    return () => {
      window.removeEventListener('keydown', sync)
      window.removeEventListener('keyup', sync)
    }
  }, [])
  return (
    <p className="flex items-center gap-2">
      {keys.map((key) => (
        <kbd
          key={key}
          style={{ borderBottomWidth: down.includes(key) ? 1 : depth, marginTop: down.includes(key) ? depth - 1 : 0 }}
          className={`grid h-12 min-w-12 place-items-center rounded-lg border px-3 font-mono text-sm ${down.includes(key) ? colors[key] : 'border-input bg-card'}`}
        >
          {key}
        </kbd>
      ))}
    </p>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Ketebalan', min: 1, max: 8, step: 1, default: 4, unit: ' px' },
} satisfies Controls

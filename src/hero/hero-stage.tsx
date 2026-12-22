import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui'
import { playSound } from '@/lib/player'
import { findTopic } from '@/lib/registry'
import { soundEnabled, useTheme } from '@/lib/storage'
import type { createStage } from './scene'

const sound = (id: string) => soundEnabled() && void playSound(id, 0.35).catch(() => {})

/**
 * Komponen UI 3D dari huruf ASCII yang bisa didorong dan dilempar.
 * Hanya hiasan: semua topiknya juga ada di pencarian dan daftar kategori.
 */
export function HeroStage({ paused, onPausedChange }: { paused: boolean; onPausedChange: (paused: boolean) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const label = useRef<HTMLDivElement>(null)
  const stage = useRef<ReturnType<typeof createStage>>(null)
  const [ready, setReady] = useState(false)
  const [slug, setSlug] = useState<string | null>(null)
  // Nama terakhir tetap ditulis selama labelnya memudar.
  const [name, setName] = useState('')
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const { theme } = useTheme()
  const navigate = useNavigate()
  const latest = useRef({ theme, navigate })
  latest.current = { theme, navigate }

  useEffect(() => {
    let gone = false
    // Judul dan pencarian tampil dulu; Three.js menyusul saat browser senggang.
    const start = async () => {
      const [{ createStage }] = await Promise.all([import('./scene'), document.fonts.load('600 16px "Geist Mono Variable"')])
      if (gone || !canvas.current) return
      try {
        stage.current = createStage(canvas.current, latest.current.theme, still, {
          onPoint: (next) => {
            setSlug(next)
            if (next) setName(findTopic(next)!.title)
          },
          onMove: (x, y) => {
            const el = label.current
            if (!el) return
            const half = el.offsetWidth / 2 + 12, box = el.parentElement!
            el.style.transform = `translate(${Math.max(half, Math.min(box.clientWidth - half, x))}px, ${Math.min(box.clientHeight - 40, y)}px) translateX(-50%)`
          },
          onOpen: (s) => latest.current.navigate(`/docs/${s}`),
          onGrab: () => sound('ambil'),
          onThrow: () => sound('lempar'),
        })
        setReady(true)
      } catch {
        // Tanpa WebGL, beranda tetap utuh tanpa hiasan ini.
      }
    }
    const idle = 'requestIdleCallback' in window ? requestIdleCallback(() => void start(), { timeout: 1200 }) : setTimeout(start, 200)
    return () => {
      gone = true
      if ('cancelIdleCallback' in window) cancelIdleCallback(idle as number)
      else clearTimeout(idle)
      stage.current?.dispose()
      stage.current = null
    }
  }, [still])

  useEffect(() => stage.current?.setTheme(theme), [theme])

  useEffect(() => {
    if (!ready) return
    let visible = true
    const update = () => stage.current?.setRunning(visible && !paused && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(canvas.current!)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [ready, paused])

  return (
    <div className="absolute inset-0 overflow-hidden">
      <canvas ref={canvas} aria-hidden className={`size-full touch-pan-y transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`} />
      <div
        ref={label}
        aria-hidden
        className={`pointer-events-none absolute top-0 left-0 rounded-full bg-foreground px-3 py-1 text-sm font-medium whitespace-nowrap text-background transition-opacity duration-200 ${slug ? 'opacity-100' : 'opacity-0'}`}
      >
        {name}
      </div>
      {ready && !still && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onPausedChange(!paused)}
          aria-label={paused ? 'Jalankan animasi' : 'Jeda animasi'}
          title={paused ? 'Jalankan animasi' : 'Jeda animasi'}
          className="absolute bottom-3 left-2 z-10 sm:left-4"
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      )}
    </div>
  )
}

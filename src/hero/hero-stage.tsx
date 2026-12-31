'use client'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui'
import { playSound } from '@/lib/player'
import { useLang, useT } from '@/lib/i18n'
import { localPath } from '@/lib/lang'
import { findTopic, topicTitle } from '@/lib/registry'
import { soundEnabled, useTheme } from '@/lib/storage'
import type { createStage } from './scene'

const sound = (id: string) => soundEnabled() && void playSound(id, 0.35).catch(() => {})

/** Cadangan tanpa WebGL: tiga bola dari huruf yang sama, dihitung sekali. */
const art = Array.from({ length: 18 }, (_, y) =>
  Array.from({ length: 40 }, (_, x) => {
    for (const [cx, cy, r] of [[11, 6, 6], [28, 7, 7], [19, 13, 5]]) {
      const dx = (x - cx) / 1.7, dy = y - cy, d = Math.hypot(dx, dy) / r
      if (d < 1) return ' .:-=+*oaZ#8%@'[Math.max(1, Math.round(13 * Math.max(0, Math.sqrt(1 - d * d) - (dx + dy) / (3 * r))))] ?? '@'
    }
    return ' '
  }).join(''),
).join('\n')

function Fallback() {
  return (
    <pre aria-hidden className="absolute inset-x-0 bottom-6 mx-auto w-fit font-mono text-[0.625rem] leading-[1.1] text-link lg:right-[8%] lg:bottom-1/4 lg:left-auto lg:text-sm">
      {art}
    </pre>
  )
}

/**
 * Komponen UI 3D dari huruf ASCII yang bisa didorong dan dilempar.
 * Hanya hiasan: semua topiknya juga ada di pencarian dan daftar kategori.
 */
export function HeroStage({ paused, onPausedChange }: { paused: boolean; onPausedChange: (paused: boolean) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const label = useRef<HTMLDivElement>(null)
  const stage = useRef<ReturnType<typeof createStage>>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [slug, setSlug] = useState<string | null>(null)
  // Nama terakhir tetap ditulis selama labelnya memudar.
  const [name, setName] = useState('')
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const { theme } = useTheme()
  const router = useRouter()
  const lang = useLang()
  const t = useT()
  const latest = useRef({ theme, router })
  latest.current = { theme, router }

  useEffect(() => {
    let gone = false
    // Judul dan pencarian tampil dulu; Three.js menyusul saat browser senggang.
    const start = async () => {
      try {
        const { createStage, monoFont } = await import('./scene')
        // Font yang gagal dimuat tidak boleh menggagalkan 3D; atlas hurufnya memakai monospace.
        await document.fonts.load(`600 16px ${monoFont()}`).catch(() => {})
        if (gone || !canvas.current) return
        stage.current = createStage(canvas.current, latest.current.theme, still, {
          onPoint: (next) => {
            setSlug(next)
            if (next) setName(topicTitle(findTopic(next)!, lang))
          },
          onMove: (x, y) => {
            const el = label.current
            if (!el) return
            const half = el.offsetWidth / 2 + 12, box = el.parentElement!
            el.style.transform = `translate(${Math.max(half, Math.min(box.clientWidth - half, x))}px, ${Math.min(box.clientHeight - 40, y)}px) translateX(-50%)`
          },
          onOpen: (s) => latest.current.router.push(localPath(lang, `/docs/${s}`)),
          onGrab: () => sound('ambil'),
          onThrow: () => sound('lempar'),
        })
        setReady(true)
      } catch (error) {
        console.warn('Hiasan 3D tidak bisa dijalankan', error)
        if (!gone) setFailed(true)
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
  }, [still, lang])

  useEffect(() => stage.current?.setTheme(theme), [theme])

  // HP bisa mencabut konteks WebGL saat memori menipis; tampilkan cadangan selama itu.
  useEffect(() => {
    const el = canvas.current!
    const lost = (e: Event) => {
      e.preventDefault()
      setFailed(true)
    }
    const restored = () => setFailed(false)
    el.addEventListener('webglcontextlost', lost)
    el.addEventListener('webglcontextrestored', restored)
    return () => {
      el.removeEventListener('webglcontextlost', lost)
      el.removeEventListener('webglcontextrestored', restored)
    }
  }, [])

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
      {failed && <Fallback />}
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
          aria-label={paused ? t('Jalankan animasi', 'Play animation') : t('Jeda animasi', 'Pause animation')}
          title={paused ? t('Jalankan animasi', 'Play animation') : t('Jeda animasi', 'Pause animation')}
          className="absolute bottom-3 left-2 z-10 sm:left-4"
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      )}
    </div>
  )
}

'use client'
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { Monitor, Smartphone, Square, Tablet } from 'lucide-react'
import { cn } from '@/lib/cn'
import { defaultsOf, type Values } from '@/lib/controls'
import { useLang, useT } from '@/lib/i18n'
import { localPath } from '@/lib/lang'
import { loadDemo } from '@/lib/load-demo'
import { topicTitle } from '@/lib/registry'
import type { Topic } from '@/lib/topic'
import { useDemoSound } from '@/lib/player'
import { useLoaded } from '@/lib/use-loaded'
import { useMounted } from '@/lib/use-mounted'

export function useDemo(topic: Topic) {
  const lang = useLang()
  return useLoaded(`demo:${lang}:${topic.slug}`, () => loadDemo(topic, lang))
}

class DemoBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  render() {
    return this.state.failed ? (
      <DemoFailed />
    ) : (
      this.props.children
    )
  }
}

function DemoFailed() {
  const t = useT()
  return <p className="p-5 text-sm text-muted-foreground">{t('Demo gagal dimuat. Coba muat ulang halaman.', 'The demo failed to load. Try reloading the page.')}</p>
}

function DemoContent({ topic, values }: { topic: Topic; values?: Values }) {
  const { default: Demo, controls } = useDemo(topic)
  return <Demo {...(values ?? defaultsOf(controls))} />
}

export function DemoStage({ topic, values, className }: { topic: Topic; values?: Values; className?: string }) {
  const sound = useDemoSound(topic)
  // Demo memakai ukuran layar, kanvas, dan angka acak, jadi hanya digambar di browser.
  const mounted = useMounted()
  return (
    <div
      data-stage
      {...sound}
      className={cn(
        'relative isolate overflow-hidden',
        topic.full ? '*:size-full' : 'grid grid-cols-[minmax(0,1fr)] place-items-center p-5',
        className,
      )}
    >
      <DemoBoundary>
        <Suspense fallback={<span className="size-5! animate-pulse rounded-full bg-muted" />}>
          {mounted && <DemoContent topic={topic} values={values} />}
        </Suspense>
      </DemoBoundary>
    </div>
  )
}

/** Demo hanya hidup ketika dekat dengan layar, supaya galeri tetap ringan. */
export function LazyDemo({ topic, className }: { topic: Topic; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { margin: '200px 0px' })
  return (
    <div ref={ref} className={className}>
      {near && <DemoStage topic={topic} className="size-full" />}
    </div>
  )
}

const devices = [
  { id: 'pas', label: { id: 'Pas dengan ruang', en: 'Fit to space' }, Icon: Square, width: 0, height: 0 },
  { id: 'hp', label: { id: 'HP', en: 'Phone' }, Icon: Smartphone, width: 375, height: 667 },
  { id: 'tablet', label: { id: 'Tablet', en: 'Tablet' }, Icon: Tablet, width: 768, height: 640 },
  { id: 'desktop', label: { id: 'Desktop', en: 'Desktop' }, Icon: Monitor, width: 1280, height: 720 },
] as const
export type DeviceId = (typeof devices)[number]['id']

export const defaultDevice = (topic: Topic): DeviceId =>
  topic.category === 'mobile' ? 'hp' : topic.full && (topic.category === 'bagian' || topic.category === 'navbar') ? 'desktop' : 'pas'

export function DevicePicker({ value, onChange }: { value: DeviceId; onChange: (id: DeviceId) => void }) {
  const t = useT()
  const lang = useLang()
  return (
    <div role="group" aria-label={t('Ukuran perangkat', 'Device size')} className="flex rounded-full bg-muted p-0.5">
      {devices.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          title={label[lang]}
          aria-label={label[lang]}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn('grid size-8 place-items-center rounded-full', value === id ? 'bg-background text-link' : 'text-muted-foreground')}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  )
}

export function DevicePreview({ topic, device, values, className }: { topic: Topic; device: DeviceId; values?: Values; className?: string }) {
  if (device === 'pas') return <DemoStage topic={topic} values={values} className={cn(className, topic.full && 'h-112')} />
  return <DeviceFrame topic={topic} device={device} values={values} />
}

/** Demo berjalan di iframe agar media query mengikuti lebar perangkat, lalu diperkecil bila ruangnya sempit. */
function DeviceFrame({ topic, device, values }: { topic: Topic; device: DeviceId; values?: Values }) {
  const { width, height, label } = devices.find((d) => d.id === device)!
  const t = useT()
  const lang = useLang()
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [space, setSpace] = useState(0)
  const latest = useRef(values)
  latest.current = values

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace(entry.contentRect.width))
    setSpace(box.current!.clientWidth)
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  const send = () => frame.current?.contentWindow?.postMessage({ type: 'values', values: latest.current }, location.origin)
  useEffect(send, [values])
  useEffect(() => {
    const onReady = (e: MessageEvent) => {
      if (e.origin === location.origin && e.source === frame.current?.contentWindow && e.data?.type === 'ready') send()
    }
    window.addEventListener('message', onReady)
    return () => window.removeEventListener('message', onReady)
  }, [])

  const scale = Math.min(1, space / width)
  return (
    <div className="bg-muted p-3">
      <div ref={box} className="overflow-hidden" style={{ height: space ? height * scale : height / 2 }}>
        {space > 0 && (
          <iframe
            ref={frame}
            src={localPath(lang, `/pratinjau/${topic.slug}`)}
            title={t(`${topic.title} di layar ${label.id}`, `${topicTitle(topic, lang)} on a ${label.en.toLowerCase()} screen`)}
            className="origin-top-left rounded-lg bg-background"
            style={{ width, height, transform: `translateX(${(space - width * scale) / 2}px) scale(${scale})` }}
          />
        )}
      </div>
    </div>
  )
}

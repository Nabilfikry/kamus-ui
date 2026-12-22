import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { DemoStage } from '@/components/demo'
import type { Values } from '@/lib/controls'
import { findTopic } from '@/lib/registry'
import { useTheme } from '@/lib/storage'

/** Halaman polos berisi satu demo, dipakai di dalam iframe perangkat. */
export function Preview() {
  const topic = findTopic(useParams().slug)
  const [values, setValues] = useState<Values>()
  const { theme } = useTheme()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === location.origin && e.source === window.parent && e.data?.type === 'values') setValues(e.data.values)
    }
    window.addEventListener('message', onMessage)
    window.parent.postMessage({ type: 'ready' }, location.origin)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  if (!topic?.hasDemo) return <p className="p-6">Demo tidak ditemukan.</p>
  return (
    <main>
      <title>{`Pratinjau ${topic.title}`}</title>
      <meta name="robots" content="noindex" />
      <DemoStage topic={topic} values={values} className="h-dvh" />
    </main>
  )
}

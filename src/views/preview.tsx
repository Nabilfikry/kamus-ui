'use client'
import { useEffect, useState } from 'react'
import { DemoStage } from '@/components/demo'
import type { Values } from '@/lib/controls'
import { findTopic } from '@/lib/registry'
import { useTheme } from '@/lib/storage'

/** Halaman polos berisi satu demo, dipakai di dalam iframe perangkat. */
export function Preview({ slug }: { slug: string }) {
  const topic = findTopic(slug)!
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

  return (
    <main>
      <DemoStage topic={topic} values={values} className="h-dvh" />
    </main>
  )
}

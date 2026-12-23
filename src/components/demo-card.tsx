'use client'
import { lazy, Suspense, useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { buttonClass } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { packagesOf } from '@/lib/controls'
import { useT } from '@/lib/i18n'
import type { PromptDetail } from '@/lib/prompt'
import type { Topic } from '@/lib/topic'
import { CodeBlock, CopyButton } from './code-block'
import { defaultDevice, DevicePicker, DevicePreview, useDemo, type DeviceId } from './demo'
import { Link } from './link'
import { PromptPanel } from './prompt-panel'
import { Button, Chip } from './ui'

const SoundPanel = lazy(async () => ({ default: (await import('./sound-list')).SoundPanel }))

type Props = { topic: Topic; detail: PromptDetail; code: string }

/** Demo sebuah topik beserta kode, prompt, dan suaranya. Kodenya sudah tertulis di HTML. */
export function DemoCard({ topic, detail, code }: Props) {
  const t = useT()
  const [run, setRun] = useState(0)
  const [device, setDevice] = useState<DeviceId>(() => defaultDevice(topic))
  const [tab, setTab] = useState<'code' | 'prompt' | 'sound'>('code')
  return (
    <section aria-label="Demo" className="mt-8 overflow-hidden rounded-2xl border bg-card">
      <DevicePreview key={`${device}-${run}`} topic={topic} device={device} className="min-h-88 bg-background" />
      <div className="flex flex-wrap items-center gap-2 border-y px-3 py-2">
        <Button variant="ghost" size="sm" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> {t('Ulangi', 'Replay')}
        </Button>
        {topic.hasControls && (
          <Link to={`/playground/${topic.slug}`} className={buttonClass('primary', 'sm')}>
            <SlidersHorizontal /> {t('Ubah di playground', 'Edit in playground')}
          </Link>
        )}
        <div className="ml-auto">
          <DevicePicker value={device} onChange={setDevice} />
        </div>
      </div>
      <div role="group" aria-label={t('Isi panel', 'Panel content')} className="flex gap-1.5 border-b px-3 py-2">
        <Chip active={tab === 'code'} onClick={() => setTab('code')}>
          {t('Kode', 'Code')}
        </Chip>
        <Chip active={tab === 'prompt'} onClick={() => setTab('prompt')}>
          {t('Prompt AI', 'AI prompt')}
        </Chip>
        <Chip active={tab === 'sound'} onClick={() => setTab('sound')}>
          {t('Suara', 'Sound')}
        </Chip>
      </div>
      <Suspense fallback={<div className="h-48" />}>
        {tab === 'code' ? <Code code={code} /> : tab === 'prompt' ? <Prompt topic={topic} detail={detail} code={code} /> : <SoundPanel topic={topic} />}
      </Suspense>
    </section>
  )
}

function Prompt({ topic, detail, code }: Props) {
  return <PromptPanel detail={detail} controls={useDemo(topic).controls} code={code} />
}

function Code({ code }: { code: string }) {
  const t = useT()
  const [expanded, setExpanded] = useState(false)
  const packages = packagesOf(code)
  return (
    <div className="relative">
      <div className={cn('relative', !expanded && 'max-h-36 overflow-hidden')} inert={!expanded}>
        {packages.length > 0 && (
          <p className="border-b px-4 py-2.5 font-mono text-[0.8125rem]">
            <span className="text-muted-foreground select-none">$ </span>npm i {packages.join(' ')}
          </p>
        )}
        <CodeBlock code={code} className={expanded ? 'max-h-[32rem]' : 'overflow-hidden'} />
      </div>
      {expanded ? (
        <div className="flex gap-2 border-t p-3">
          <CopyButton text={code} />
          <Button variant="ghost" size="sm" onClick={() => setExpanded(false)}>
            {t('Tutup kode', 'Hide code')}
          </Button>
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-card/75">
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => setExpanded(true)}>
              {t('Lihat kode', 'View code')}
            </Button>
            <CopyButton text={code} />
          </div>
        </div>
      )}
    </div>
  )
}

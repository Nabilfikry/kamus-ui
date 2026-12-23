'use client'
import { useEffect, useRef, useState } from 'react'
import { Download, Play } from 'lucide-react'
import { useInView } from 'motion/react'
import { cn } from '@/lib/cn'
import { useLang, useT } from '@/lib/i18n'
import { playSound } from '@/lib/player'
import { findSound, installPrompt, lengthOf, natural, render, soundCode, soundPrompt, toWav, tune, type Sound, type SoundGroup, type Tuning } from '@/lib/sounds'
import type { Topic } from '@/lib/topic'
import { soundEvents, suggestedSounds } from '@/lib/topic-sounds'
import { topicTitle } from '@/lib/registry'
import { CopyButton } from './code-block'
import { Button } from './ui'

const colors: Record<SoundGroup, string> = {
  Sentuhan: 'text-chart-1', Sakelar: 'text-chart-2', Gerakan: 'text-chart-3', Navigasi: 'text-chart-5',
  Ketikan: 'text-chart-6', Status: 'text-chart-4', Nilai: 'text-chart-2', Suasana: 'text-chart-5',
}

/** Gelombang suara yang sebenarnya, dirangkum menjadi 40 batang. */
function Waveform({ sound, tuning }: { sound: Sound; tuning: Tuning }) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { margin: '200px', once: true })
  const [bars, setBars] = useState<number[]>([])
  useEffect(() => {
    if (!near) return
    let stale = false
    void render(sound, tuning).then((buffer) => {
      if (stale) return
      const data = buffer.getChannelData(0)
      const size = data.length / 40
      setBars(Array.from({ length: 40 }, (_, i) => data.subarray(Math.floor(i * size), Math.floor((i + 1) * size)).reduce((max, v) => Math.max(max, Math.abs(v)), 0)))
    })
    return () => {
      stale = true
    }
  }, [near, sound, tuning])
  return (
    <div ref={ref} aria-hidden className={cn('flex h-9 w-28 shrink-0 items-center gap-px', colors[sound.group])}>
      {bars.map((v, i) => (
        <span key={i} className="flex-1 rounded-full bg-current" style={{ height: `${Math.max(5, v * 120)}%` }} />
      ))}
    </div>
  )
}

async function download(sound: Sound, tuning: Tuning) {
  const buffer = await render(sound, tuning)
  const url = URL.createObjectURL(toWav(buffer.getChannelData(0), buffer.sampleRate))
  const link = Object.assign(document.createElement('a'), { href: url, download: `kamus-ui-${sound.id}.wav` })
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function SoundRow({ sound, label, tuning = natural }: { sound: Sound; label?: string; tuning?: Tuning }) {
  const t = useT()
  const lang = useLang()
  const name = sound.name[lang]
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3.5">
      <Button variant="secondary" size="icon" aria-label={t(`Putar ${name}`, `Play ${name}`)} onClick={() => void playSound(sound, 0.7, tuning)}>
        <Play className="fill-current" />
      </Button>
      <Waveform sound={sound} tuning={tuning} />
      <div className="min-w-44 flex-1">
        <p className="font-medium">{label ? `${label}: ${name}` : name}</p>
        <p className="text-sm text-muted-foreground">
          {sound.use[lang]}, <span className="tabular-nums">{Math.round(lengthOf(tune(sound.layers, tuning)) * 1000)} ms</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Button variant="secondary" size="sm" onClick={() => void download(sound, tuning)} aria-label={t(`Unduh ${name}`, `Download ${name}`)}>
          <Download /> WAV
        </Button>
        <CopyButton text={soundPrompt(sound, tuning)} label="Prompt" />
        <CopyButton text={soundCode(sound, tuning, lang)} label={t('Kode', 'Code')} />
      </div>
    </li>
  )
}

/** Suara yang dipakai demo sebuah topik. */
export function SoundPanel({ topic }: { topic: Topic }) {
  const t = useT()
  const lang = useLang()
  const items = suggestedSounds(topic).flatMap(({ event, id }) => {
    const sound = findSound(id)
    return sound ? [{ event: soundEvents[event][lang], sound }] : []
  })
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 text-sm">
        <p className="text-muted-foreground">{t('Suara yang dipakai demo ini.', 'Sounds used in this demo.')}</p>
        <CopyButton text={installPrompt(items, topicTitle(topic, lang), lang)} label={t('Prompt pasang suara', 'Sound setup prompt')} />
      </div>
      <ul className="divide-y px-4">
        {items.map(({ event, sound }) => (
          <SoundRow key={event} sound={sound} label={event} />
        ))}
      </ul>
    </div>
  )
}

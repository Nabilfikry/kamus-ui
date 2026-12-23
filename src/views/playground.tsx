'use client'
import { Suspense, useEffect, useId, useState, type CSSProperties } from 'react'
import { BookOpen, RotateCcw, Undo2 } from 'lucide-react'
import { Switch } from 'radix-ui'
import { useRouter, useSearchParams } from 'next/navigation'
import { CodeBlock, CopyButton } from '@/components/code-block'
import { defaultDevice, DevicePicker, DevicePreview, useDemo } from '@/components/demo'
import { Link } from '@/components/link'
import { PromptPanel } from '@/components/prompt-panel'
import { TopicNav } from '@/components/topic-nav'
import { Button, Chip, Select } from '@/components/ui'
import { buttonClass } from '@/lib/button-class'
import { defaultsOf, packagesOf, readValues, toSnippet, type Control, type Value } from '@/lib/controls'
import { useLang, useT } from '@/lib/i18n'
import { localPath } from '@/lib/lang'
import type { PromptDetail } from '@/lib/prompt'
import { topicsByCategory, topicTitle } from '@/lib/registry'
import type { Topic } from '@/lib/topic'
import { replaceQuery } from '@/lib/use-filters'
import { useMounted } from '@/lib/use-mounted'

interface Props { topic: Topic; source: string; detail: PromptDetail }

export function Playground(props: Props) {
  const { topic } = props
  const t = useT()
  const lang = useLang()
  const router = useRouter()
  const mounted = useMounted()
  return (
    <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] overflow-y-auto py-8 pr-2 lg:block">
        <TopicNav base="/playground" />
      </aside>
      <div className="min-w-0 pt-6 pb-20 lg:pt-8">
        <Select
          aria-label={t('Pilih topik', 'Choose a topic')}
          value={topic.slug}
          onChange={(e) => router.push(localPath(lang, `/playground/${e.target.value}`))}
          className="mb-5 h-11 w-full lg:hidden"
        >
          {topicsByCategory.map((c) => (
            <optgroup key={c.id} label={c.label[lang]}>
              {c.topics
                .filter((other) => other.hasControls)
                .map((other) => (
                  <option key={other.slug} value={other.slug}>
                    {topicTitle(other, lang)}
                  </option>
                ))}
            </optgroup>
          ))}
        </Select>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">{topicTitle(topic, lang)}</h1>
          <Link to={`/docs/${topic.slug}`} className={buttonClass('secondary', 'sm')}>
            <BookOpen /> {t('Dokumentasi', 'Docs')}
          </Link>
        </div>
        {/* Kontrolnya berasal dari modul demo dan alamat, jadi hanya ada di browser. */}
        <Suspense fallback={<div className="h-dvh" />}>
          {mounted ? <Workbench key={topic.slug} {...props} /> : <div className="h-dvh" />}
        </Suspense>
      </div>
    </div>
  )
}

function Workbench({ topic, source, detail }: Props) {
  const t = useT()
  const { controls = {} } = useDemo(topic)
  const params = useSearchParams()
  const [values, setValues] = useState(() => readValues(controls, params))
  const [run, setRun] = useState(0)
  const [device, setDevice] = useState(() => defaultDevice(topic))
  const [tab, setTab] = useState<'kode' | 'prompt'>('kode')
  const code = toSnippet(source, values)
  const packages = packagesOf(code)

  // Nilai disimpan di URL supaya racikannya bisa dibagikan. Ditunda agar slider tetap mulus.
  const query = new URLSearchParams(
    Object.entries(values)
      .filter(([name, value]) => value !== controls[name].default)
      .map(([name, value]) => [name, String(value)]),
  ).toString()
  useEffect(() => {
    if (query === location.search.slice(1)) return
    const id = setTimeout(() => replaceQuery(query), 250)
    return () => clearTimeout(id)
  }, [query])

  return (
    <>
      <div className="mt-3 w-fit">
        <DevicePicker value={device} onChange={setDevice} />
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border bg-card md:grid md:grid-cols-[minmax(0,1fr)_17rem]">
        <DevicePreview key={`${device}-${run}`} topic={topic} device={device} values={values} className="min-h-88 bg-background md:min-h-112" />
        <section aria-label={t('Properti', 'Properties')} className="flex flex-col border-t md:border-t-0 md:border-l">
          <div className="flex-1 space-y-5 p-5">
            {Object.entries(controls).map(([name, control]) => (
              <Field
                key={name}
                control={control}
                value={values[name]}
                onChange={(value) => setValues((v) => ({ ...v, [name]: value }))}
              />
            ))}
          </div>
          <div className="flex gap-2 border-t p-3">
            <Button size="sm" onClick={() => setRun((r) => r + 1)}>
              <RotateCcw /> {t('Ulangi', 'Replay')}
            </Button>
            <Button size="sm" variant="ghost" disabled={!query} onClick={() => setValues(defaultsOf(controls))}>
              <Undo2 /> {t('Nilai awal', 'Reset')}
            </Button>
          </div>
        </section>
      </div>
      <section aria-label={t('Kode dan prompt', 'Code and prompt')} className="mt-4 overflow-hidden rounded-2xl border bg-card">
        <div role="group" aria-label={t('Isi panel', 'Panel content')} className="flex gap-1.5 border-b px-3 py-2">
          <Chip active={tab === 'kode'} onClick={() => setTab('kode')}>
            {t('Kode', 'Code')}
          </Chip>
          <Chip active={tab === 'prompt'} onClick={() => setTab('prompt')}>
            {t('Prompt AI', 'AI prompt')}
          </Chip>
        </div>
        {tab === 'prompt' ? (
          <PromptPanel detail={detail} controls={controls} values={values} code={code} />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b py-2 pr-2 pl-4">
              <p className="font-mono text-[0.8125rem] text-muted-foreground">
                {packages.length > 0 ? `npm i ${packages.join(' ')}` : t('Tanpa paket tambahan', 'No extra packages')}
              </p>
              <CopyButton text={code} />
            </div>
            <CodeBlock code={code} className="max-h-[36rem]" />
          </>
        )}
      </section>
    </>
  )
}

function Field({ control, value, onChange }: { control: Control; value: Value; onChange: (value: Value) => void }) {
  const id = useId()
  const label = (
    <label htmlFor={id} className="text-sm font-medium">
      {control.label}
    </label>
  )
  if (control.type === 'range')
    return (
      <div>
        <div className="mb-2 flex justify-between">
          {label}
          <output htmlFor={id} className="font-mono text-xs leading-5 text-muted-foreground tabular-nums">
            {String(value)}
            {control.unit}
          </output>
        </div>
        <input
          id={id}
          type="range"
          min={control.min}
          max={control.max}
          step={control.step}
          value={value as number}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ '--fill': `${(((value as number) - control.min) / (control.max - control.min)) * 100}%` } as CSSProperties}
          className="slider block w-full cursor-pointer"
        />
      </div>
    )
  if (control.type === 'select')
    return (
      <div>
        <div className="mb-2">{label}</div>
        <Select
          id={id}
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full"
        >
          {control.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      </div>
    )
  if (control.type === 'color')
    return (
      <div className="flex items-center justify-between">
        {label}
        <input
          id={id}
          type="color"
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-12 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
        />
      </div>
    )
  return (
    <div className="flex items-center justify-between">
      {label}
      <Switch.Root
        id={id}
        checked={value as boolean}
        onCheckedChange={onChange}
        className="h-6 w-10 rounded-full bg-input p-0.5 transition-colors data-[state=checked]:bg-primary"
      >
        <Switch.Thumb className="block size-5 rounded-full bg-white transition-transform data-[state=checked]:translate-x-4" />
      </Switch.Root>
    </div>
  )
}

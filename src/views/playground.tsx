'use client'
import { Suspense, useEffect, useId, useState } from 'react'
import { BookOpen, Code2, RotateCcw, Sparkles, Undo2 } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CodeBlock, CopyButton } from '@/components/code-block'
import { defaultDevice, DevicePicker, DevicePreview, useDemo } from '@/components/demo'
import { Link } from '@/components/link'
import { PromptPanel } from '@/components/prompt-panel'
import { Button, Picker } from '@/components/ui'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
      <div className="min-w-0 pt-6 pb-20 lg:pt-8">
        <Picker
          aria-label={t('Pilih topik', 'Choose a topic')}
          value={topic.slug}
          onChange={(v) => router.push(localPath(lang, `/playground/${v}`))}
          options={topicsByCategory
            .map((c) => ({ label: c.label[lang], options: c.topics.filter((other) => other.hasControls).map((other) => ({ value: other.slug, label: topicTitle(other, lang) })) }))
            .filter((g) => g.options.length > 0)}
          className="mb-5 h-11! w-full lg:hidden"
        />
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
      <Card className="mt-3 block gap-0 overflow-hidden py-0 md:grid md:grid-cols-[minmax(0,1fr)_17rem]">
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
      </Card>
      <section aria-label={t('Kode dan prompt', 'Code and prompt')} className="mt-4 overflow-hidden rounded-2xl border bg-card">
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="border-b px-3 py-2">
          <TabsList aria-label={t('Isi panel', 'Panel content')}>
            <TabsTrigger value="kode">
              <Code2 /> {t('Kode', 'Code')}
            </TabsTrigger>
            <TabsTrigger value="prompt">
              <Sparkles /> {t('Prompt AI', 'AI prompt')}
            </TabsTrigger>
          </TabsList>
        </Tabs>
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
        <Slider
          id={id}
          aria-label={control.label}
          min={control.min}
          max={control.max}
          step={control.step}
          value={[value as number]}
          onValueChange={([next]) => onChange(next)}
          className="py-1.5"
        />
      </div>
    )
  if (control.type === 'select')
    return (
      <div>
        <div className="mb-2">{label}</div>
        <Picker id={id} value={value as string} onChange={onChange} options={control.options.map((o) => ({ value: o, label: o }))} className="w-full" />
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
      <Switch id={id} checked={value as boolean} onCheckedChange={onChange} />
    </div>
  )
}

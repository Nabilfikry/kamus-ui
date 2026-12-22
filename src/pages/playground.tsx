import { Suspense, useEffect, useId, useState, type CSSProperties } from 'react'
import { BookOpen, RotateCcw, Undo2 } from 'lucide-react'
import { Switch } from 'radix-ui'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { CodeBlock, CopyButton } from '@/components/code-block'
import { defaultDevice, DevicePicker, DevicePreview, useDemo, useSource } from '@/components/demo'
import { PromptPanel } from '@/components/prompt-panel'
import { TopicNav } from '@/components/topic-nav'
import { Button, buttonClass, Chip, Select } from '@/components/ui'
import { defaultsOf, packagesOf, readValues, toSnippet, type Control, type Value } from '@/lib/controls'
import { loadDoc, playgroundTopics, topicsByCategory } from '@/lib/registry'
import { site } from '@/lib/site'
import type { Topic } from '@/lib/topic'
import { useLoaded } from '@/lib/use-loaded'
import { NotFound } from './not-found'

export function Playground() {
  const { slug } = useParams()
  const navigate = useNavigate()
  if (!slug) return <Navigate to={`/playground/${playgroundTopics[0].slug}`} replace />
  const topic = playgroundTopics.find((t) => t.slug === slug)
  if (!topic) return <NotFound />

  return (
    <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
      <title>{`Playground ${topic.title} · ${site.name}`}</title>
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] overflow-y-auto py-8 pr-2 lg:block">
        <TopicNav base="/playground" include={(t) => t.hasControls} />
      </aside>
      <div className="min-w-0 pt-6 pb-20 lg:pt-8">
        <Select
          aria-label="Pilih topik"
          value={topic.slug}
          onChange={(e) => navigate(`/playground/${e.target.value}`)}
          className="mb-5 h-11 w-full lg:hidden"
        >
          {topicsByCategory.map((c) => (
            <optgroup key={c.id} label={c.label}>
              {c.topics
                .filter((t) => t.hasControls)
                .map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.title}
                  </option>
                ))}
            </optgroup>
          ))}
        </Select>
        <Suspense fallback={<div className="h-96" />}>
          <Workbench key={topic.slug} topic={topic} />
        </Suspense>
      </div>
    </div>
  )
}

function Workbench({ topic }: { topic: Topic }) {
  const { controls = {} } = useDemo(topic)
  const source = useSource(topic)
  const { frontmatter } = useLoaded(`doc:${topic.slug}`, () => loadDoc(topic))
  const [params, setParams] = useSearchParams()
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
    if (query === params.toString()) return
    const id = setTimeout(() => setParams(query, { replace: true, preventScrollReset: true }), 250)
    return () => clearTimeout(id)
  }, [query, params, setParams])

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{topic.title}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <DevicePicker value={device} onChange={setDevice} />
          <Link to={`/docs/${topic.slug}`} className={buttonClass('secondary', 'sm')}>
            <BookOpen /> Dokumentasi
          </Link>
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border bg-card md:grid md:grid-cols-[minmax(0,1fr)_17rem]">
        <DevicePreview key={`${device}-${run}`} topic={topic} device={device} values={values} className="min-h-88 bg-background md:min-h-112" />
        <section aria-label="Properti" className="flex flex-col border-t md:border-t-0 md:border-l">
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
              <RotateCcw /> Ulangi
            </Button>
            <Button size="sm" variant="ghost" disabled={!query} onClick={() => setValues(defaultsOf(controls))}>
              <Undo2 /> Nilai awal
            </Button>
          </div>
        </section>
      </div>
      <section aria-label="Kode dan prompt" className="mt-4 overflow-hidden rounded-2xl border bg-card">
        <div role="group" aria-label="Isi panel" className="flex gap-1.5 border-b px-3 py-2">
          <Chip active={tab === 'kode'} onClick={() => setTab('kode')}>
            Kode
          </Chip>
          <Chip active={tab === 'prompt'} onClick={() => setTab('prompt')}>
            Prompt AI
          </Chip>
        </div>
        {tab === 'prompt' ? (
          <PromptPanel detail={frontmatter} controls={controls} values={values} code={code} />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b py-2 pr-2 pl-4">
              <p className="font-mono text-[0.8125rem] text-muted-foreground">
                {packages.length > 0 ? `npm i ${packages.join(' ')}` : 'Tanpa paket tambahan'}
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

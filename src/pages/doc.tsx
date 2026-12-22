import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { Link, useParams } from 'react-router'
import links from 'virtual:content/links'
import { CodeBlock, CopyButton } from '@/components/code-block'
import { defaultDevice, DevicePicker, DevicePreview, useDemo, useSource, type DeviceId } from '@/components/demo'
import { DocsShell } from '@/components/docs-shell'
import { PromptPanel } from '@/components/prompt-panel'
import { BookmarkButton, Button, buttonClass, Chip } from '@/components/ui'
import { cn } from '@/lib/cn'
import { packagesOf, toSnippet } from '@/lib/controls'
import { categoryLabel, findTopic, loadDoc, relatedTopics, topicsByCategory } from '@/lib/registry'
import { site } from '@/lib/site'
import type { Topic, TopicDetail } from '@/lib/topic'
import { useLoaded } from '@/lib/use-loaded'
import { NotFound } from './not-found'

const SoundPanel = lazy(async () => ({ default: (await import('@/components/sound-list')).SoundPanel }))

const ordered = topicsByCategory.flatMap((c) => c.topics)

export function DocPage() {
  const topic = findTopic(useParams().slug)
  if (!topic) return <NotFound />
  return (
    <DocsShell>
      <Suspense fallback={<div className="h-dvh" />}>
        <Doc key={topic.slug} topic={topic} />
      </Suspense>
    </DocsShell>
  )
}

function Doc({ topic }: { topic: Topic }) {
  const { default: Body, frontmatter: detail } = useLoaded(`doc:${topic.slug}`, () => loadDoc(topic))
  const { aliases = [], a11y = [], libraries = [], refs = [] } = detail
  const external = links[topic.slug] ?? []
  const index = ordered.indexOf(topic)
  const previous = ordered[index - 1]
  const next = ordered[index + 1]
  const sections = [
    { id: 'cara-kerja', label: 'Cara kerja' },
    { id: 'pemakaian', label: 'Kapan dipakai' },
    a11y.length > 0 && { id: 'aksesibilitas', label: 'Aksesibilitas' },
    libraries.length > 0 && { id: 'library', label: 'Library' },
    external.length > 0 && { id: 'versi-lain', label: 'Di library lain' },
    !topic.hasDemo && { id: 'prompt', label: 'Prompt AI' },
    { id: 'terkait', label: 'Topik terkait' },
    refs.length > 0 && { id: 'referensi', label: 'Referensi' },
  ].filter((s) => s !== false)

  return (
    <>
      <title>{`${topic.title} · ${site.name}`}</title>
      <meta name="description" content={detail.summary} />
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-12">
        <article className="mx-auto w-full max-w-3xl min-w-0 py-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link to={`/galeri?kategori=${topic.category}`} className="text-sm text-link hover:underline">
                {categoryLabel(topic.category)}
              </Link>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">{topic.title}</h1>
            </div>
            <div className="flex">
              <BookmarkButton id={topic.slug} name={topic.title} />
              {previous && (
                <Link to={`/docs/${previous.slug}`} className={buttonClass('ghost', 'icon')} aria-label={`Sebelumnya: ${previous.title}`}>
                  <ArrowLeft />
                </Link>
              )}
              {next && (
                <Link to={`/docs/${next.slug}`} className={buttonClass('ghost', 'icon')} aria-label={`Berikutnya: ${next.title}`}>
                  <ArrowRight />
                </Link>
              )}
            </div>
          </div>
          <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-pretty text-muted-foreground">{detail.summary}</p>
          {aliases.length > 0 && (
            <p className="mt-3 text-sm">
              <span className="text-muted-foreground">Disebut juga </span>
              {aliases.join(', ')}
            </p>
          )}

          {topic.hasDemo && <DemoCard topic={topic} detail={detail} />}

          <div className="prose-doc">
            <h2 id="cara-kerja">Cara kerja</h2>
            <Body />

            <h2 id="pemakaian">Kapan dipakai</h2>
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <Points title="Cocok untuk" items={detail.use} icon={<Check className="text-link" />} />
              <Points title="Hindari ketika" items={detail.avoid} icon={<X className="text-muted-foreground" />} />
            </div>

            {a11y.length > 0 && (
              <>
                <h2 id="aksesibilitas">Aksesibilitas</h2>
                <ul>
                  {a11y.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {libraries.length > 0 && (
              <>
                <h2 id="library">Library</h2>
                <p>{libraries.join(', ')}</p>
              </>
            )}
            {external.length > 0 && (
              <>
                <h2 id="versi-lain">Lihat di library lain</h2>
                <div className="flex flex-wrap gap-2">
                  {external.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className={cn(buttonClass('secondary', 'sm'), 'h-auto! min-h-8 max-w-full py-1 text-left whitespace-normal!')}>
                      {link.library}: {link.label} <ExternalLink />
                    </a>
                  ))}
                </div>
              </>
            )}
            {!topic.hasDemo && (
              <>
                <h2 id="prompt">Prompt AI</h2>
                <div className="overflow-hidden rounded-2xl border bg-card">
                  <PromptPanel detail={detail} />
                </div>
              </>
            )}
            <h2 id="terkait">Topik terkait</h2>
            <div className="flex flex-wrap gap-2">
              {relatedTopics(topic, detail.related).map((t) => (
                <Link key={t.slug} to={`/docs/${t.slug}`} className={buttonClass('secondary', 'sm')}>
                  {t.title}
                </Link>
              ))}
            </div>
            {refs.length > 0 && (
              <>
                <h2 id="referensi">Referensi</h2>
                <ul>
                  {refs.map((ref) => (
                    <li key={ref.url}>
                      <a href={ref.url} target="_blank" rel="noreferrer" className="text-link underline underline-offset-4">
                        {ref.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </article>
        <TableOfContents sections={sections} />
      </div>
    </>
  )
}

function Points({ title, items, icon }: { title: string; items: string[]; icon: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-medium">{title}</h3>
      <div role="list" className="space-y-2">
        {items.map((item) => (
          <div role="listitem" key={item} className="flex gap-2.5 text-sm leading-6 [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0">
            {icon}
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function DemoCard({ topic, detail }: { topic: Topic; detail: TopicDetail }) {
  const [run, setRun] = useState(0)
  const [device, setDevice] = useState<DeviceId>(() => defaultDevice(topic))
  return (
    <section aria-label="Demo" className="mt-8 overflow-hidden rounded-2xl border bg-card">
      <DevicePreview key={`${device}-${run}`} topic={topic} device={device} className="min-h-88 bg-background" />
      <div className="flex flex-wrap items-center gap-2 border-y px-3 py-2">
        <Button variant="ghost" size="sm" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Ulangi
        </Button>
        {topic.hasControls && (
          <Link to={`/playground/${topic.slug}`} className={buttonClass('primary', 'sm')}>
            <SlidersHorizontal /> Ubah di playground
          </Link>
        )}
        <div className="ml-auto">
          <DevicePicker value={device} onChange={setDevice} />
        </div>
      </div>
      <Suspense fallback={<div className="h-48" />}>
        <DemoCode topic={topic} detail={detail} />
      </Suspense>
    </section>
  )
}

function DemoCode({ topic, detail }: { topic: Topic; detail: TopicDetail }) {
  const { controls } = useDemo(topic)
  const code = toSnippet(useSource(topic))
  const packages = packagesOf(code)
  const [tab, setTab] = useState<'kode' | 'prompt' | 'suara'>('kode')
  const [expanded, setExpanded] = useState(false)
  return (
    <>
      <div role="group" aria-label="Isi panel" className="flex gap-1.5 border-b px-3 py-2">
        <Chip active={tab === 'kode'} onClick={() => setTab('kode')}>
          Kode
        </Chip>
        <Chip active={tab === 'prompt'} onClick={() => setTab('prompt')}>
          Prompt AI
        </Chip>
        <Chip active={tab === 'suara'} onClick={() => setTab('suara')}>
          Suara
        </Chip>
      </div>
      {tab === 'suara' ? <Suspense fallback={<div className="h-48" />}><SoundPanel topic={topic} /></Suspense> : tab === 'prompt' ? <PromptPanel detail={detail} controls={controls} code={code} /> : (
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
              Tutup kode
            </Button>
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-card/75">
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => setExpanded(true)}>
                Lihat kode
              </Button>
              <CopyButton text={code} />
            </div>
          </div>
        )}
      </div>
      )}
    </>
  )
}

function TableOfContents({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0].id)
  const ids = sections.map((s) => s.id).join()
  useEffect(() => {
    const update = () => {
      const passed = ids.split(',').filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160)
      setActive(passed.at(-1) ?? ids.split(',')[0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [ids])
  return (
    <aside className="sticky top-14 hidden h-fit py-10 xl:block">
      <p className="mb-2 text-xs text-muted-foreground">Di halaman ini</p>
      <ul className="space-y-0.5 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={cn('block py-1 transition-colors hover:text-foreground', active === s.id ? 'text-link' : 'text-muted-foreground')}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

'use client'
import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { useOpenSearch } from '@/components/layout'
import { Link } from '@/components/link'
import { TopicCard } from '@/components/topic-card'
import DotGrid from '@/content/latar/interactive-dot-grid/demo'
import counts from '@/generated/counts.json'
import { HeroStage } from '@/hero/hero-stage'
import { buttonClass } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { useLang, useT } from '@/lib/i18n'
import { categoriesByGroup, findTopic, playgroundTopics, topics } from '@/lib/registry'
import { useMounted } from '@/lib/use-mounted'

const examples = {
  id: ['tombol berubah jadi dialog', 'kartu efek kaca', 'teks berjalan', 'menu seperti macOS'],
  en: ['button that turns into a dialog', 'frosted glass card', 'scrolling text', 'menu like macOS'],
}
/** Topik pilihan dan lebarnya di kisi enam kolom. */
const featured: [slug: string, span: string][] = [
  ['carousel-3d', 'lg:col-span-4'],
  ['shape-morphing', 'lg:col-span-2'],
  ['floating-dock', 'lg:col-span-2'],
  ['split-flap', 'lg:col-span-2'],
  ['tilt-card', 'lg:col-span-2'],
  ['sankey-diagram', 'lg:col-span-2'],
  ['aurora', 'lg:col-span-4'],
]
const pages = [
  { to: '/tren', title: { id: 'Tren desain', en: 'Design trends' }, text: { id: 'Gaya visual yang sedang naik, mapan, dan mereda, lengkap dengan contohnya.', en: 'Visual styles that are rising, established, or fading, with examples.' } },
  { to: '/istilah', title: { id: 'Istilah', en: 'Glossary' }, count: counts.terms, text: { id: 'Arti singkat istilah CSS, JavaScript, performa, riset UX, dan lainnya.', en: 'Short meanings of terms in CSS, JavaScript, performance, UX research, and more.' } },
  { to: '/sumber', title: { id: 'Sumber', en: 'Resources' }, count: counts.sources, text: { id: 'Tautan ke library komponen, efek, inspirasi, ikon, font, dan alat bantu.', en: 'Links to component libraries, effects, inspiration, icons, fonts, and tools.' } },
  { to: '/prompt', title: { id: 'Prompt AI', en: 'AI prompts' }, text: { id: 'Template prompt untuk membuat, meninjau, dan memperbaiki antarmuka.', en: 'Prompt templates for building, reviewing, and fixing interfaces.' } },
  { to: '/suara', title: { id: 'Efek suara', en: 'Sound effects' }, text: { id: 'Suara untuk klik, geser, dan notifikasi. Dengarkan, unduh, atau salin prompt-nya.', en: 'Sounds for clicks, drags, and notifications. Listen, download, or copy the prompt.' } },
]

export function Home() {
  const t = useT()
  const lang = useLang()
  const mounted = useMounted()
  const number = new Intl.NumberFormat(lang)
  const openSearch = useOpenSearch()
  const [paused, setPaused] = useState(false)
  return (
    <>
      <div className="fixed inset-0 -z-10">
        {mounted && <DotGrid paused={paused} />}
      </div>
      <section className="relative isolate overflow-hidden border-b lg:h-[clamp(36rem,calc(100svh-3.5rem),58rem)]">
        {mounted && <HeroStage paused={paused} onPausedChange={setPaused} />}
        {/* Hanya teks dan tombol yang menerima klik, sisanya diteruskan ke benda 3D. */}
        <div className="pointer-events-none relative mx-auto flex h-full max-w-[90rem] flex-col px-5 pt-9 pb-[calc(min(104vw,28rem)+1.75rem)] sm:px-6 sm:pt-16 lg:justify-center lg:py-0">
          <div className="max-w-[35rem] *:pointer-events-auto">
            <h1 className="w-fit text-[clamp(2.375rem,12.4vw,4.25rem)] leading-[0.98] lg:text-[clamp(3.25rem,5.2vw,4.75rem)] lg:leading-[1.02] font-semibold tracking-[-0.045em]">
              {t('Tahu bentuknya,', 'Know the look,')} <br />
              {t('lupa namanya?', 'forgot the name?')}
            </h1>
            <p className="mt-4 max-w-md text-base leading-[1.6] text-pretty text-muted-foreground sm:mt-5 sm:text-lg sm:leading-8">
              {t(
                'Cari komponen, animasi, chart, dan istilah frontend lewat ciri-cirinya. Coba langsung, lalu salin kode atau prompt AI-nya.',
                'Find components, animations, charts, and frontend terms by describing them. Try them live, then copy the code or AI prompt.',
              )}
            </p>
            <button
              type="button"
              onClick={() => openSearch()}
              className="mt-6 flex h-14 w-full max-w-md items-center gap-3 rounded-2xl border border-input/70 bg-card px-5 text-left text-muted-foreground transition-colors hover:border-ring hover:text-foreground"
            >
              <Search className="size-5 text-link" />
              <span className="flex-1">{t('Nama atau ciri-cirinya…', 'Name it or describe it…')}</span>
              <kbd className="hidden rounded-md border bg-background px-1.5 py-0.5 font-mono text-xs sm:block">Ctrl K</kbd>
            </button>
            <p className="mt-4 hidden max-w-md flex-wrap gap-x-4 gap-y-1 text-sm sm:flex">
              {examples[lang].map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => openSearch(example)}
                  className="py-1 text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  {example}
                </button>
              ))}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[90rem] px-5 pb-20 sm:px-6 sm:pb-24">
        <section className="pt-16 sm:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <h2 className="max-w-xl text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl sm:leading-[1.05]">
              {topics.filter((topic) => topic.hasDemo).length} {t('contoh yang bisa langsung dicoba', 'examples you can try right here')}
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link to="/galeri" className={buttonClass()}>
                {t('Buka galeri', 'Open gallery')}
              </Link>
              <Link to="/playground" className={buttonClass('secondary')}>
                {t(`Coba ${playgroundTopics.length} playground`, `Try ${playgroundTopics.length} playgrounds`)}
              </Link>
            </div>
          </div>
          {/* Di HP kartunya digeser ke samping supaya halaman tidak terlalu panjang. */}
          <div className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:grid-cols-6">
            {featured.map(([slug, span], i) => (
              <TopicCard key={slug} topic={findTopic(slug)!} className={cn('w-[84%] shrink-0 snap-start sm:w-auto', span, i === 0 && 'sm:max-lg:col-span-2')} />
            ))}
          </div>
        </section>

        <section className="pt-20 sm:pt-32">
          <h2 className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl">{t('Jelajahi per kategori', 'Browse by category')}</h2>
          <div className="mt-7 sm:mt-10">
            {categoriesByGroup.map((group) => (
              <div key={group.id} className="grid gap-x-8 gap-y-2 border-t py-5 sm:gap-y-3 sm:py-6 lg:grid-cols-[14rem_1fr]">
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{group.label[lang]}</h3>
                <ul className="-mx-3 grid grid-cols-2 gap-x-1 sm:gap-x-4 xl:grid-cols-3">
                  {group.categories.map((category) => (
                    <li key={category.id}>
                      <Link to={`/kategori/${category.id}`} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-card">
                        <span className="flex items-baseline justify-between gap-2 text-[0.9375rem] leading-6 font-medium sm:text-base">
                          {category.label[lang]}
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">{category.topics.length}</span>
                        </span>
                        <span className="mt-0.5 hidden text-sm text-muted-foreground sm:block">{category.description[lang]}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-label={t('Bagian lain', 'Other sections')} className="pt-16 sm:pt-28">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t py-5 sm:gap-x-8 transition-colors last:border-b hover:text-link sm:grid-cols-[1fr_minmax(0,26rem)_auto] sm:py-8"
            >
              <h2 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.035em] whitespace-nowrap sm:text-5xl">
                {page.title[lang]}
                {page.count && <span className="ml-3 align-top font-mono text-sm font-normal tracking-normal text-muted-foreground">{number.format(page.count)}</span>}
              </h2>
              <p className="col-span-2 row-start-2 text-[0.9375rem] leading-6 text-muted-foreground sm:col-span-1 sm:row-start-auto sm:text-base">{page.text[lang]}</p>
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1.5 sm:size-6" />
            </Link>
          ))}
        </section>
      </div>
    </>
  )
}

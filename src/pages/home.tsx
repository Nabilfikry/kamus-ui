import { ArrowRight, Search } from 'lucide-react'
import { Link } from 'react-router'
import counts from 'virtual:content/counts'
import { useOpenSearch } from '@/components/layout'
import { TopicCard } from '@/components/topic-card'
import { buttonClass } from '@/components/ui'
import { HeroStage } from '@/hero/hero-stage'
import { cn } from '@/lib/cn'
import { categoriesByGroup, findTopic, playgroundTopics, topics } from '@/lib/registry'
import { site } from '@/lib/site'

const examples = ['tombol berubah jadi dialog', 'kartu efek kaca', 'teks berjalan', 'menu seperti macOS']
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
const number = new Intl.NumberFormat('id-ID')
const pages = [
  { to: '/istilah', title: 'Istilah', count: counts.terms, text: 'Arti singkat istilah CSS, JavaScript, performa, riset UX, dan lainnya.' },
  { to: '/sumber', title: 'Sumber', count: counts.sources, text: 'Tautan ke library komponen, efek, inspirasi, ikon, font, dan alat bantu.' },
  { to: '/prompt', title: 'Prompt AI', text: 'Template prompt untuk membuat, meninjau, dan memperbaiki antarmuka.' },
  { to: '/suara', title: 'Efek suara', text: 'Suara untuk klik, geser, dan notifikasi. Dengarkan, unduh, atau salin prompt-nya.' },
]

export function Home() {
  const openSearch = useOpenSearch()
  return (
    <>
      <title>{`${site.name}: referensi UI/UX`}</title>
      <section className="relative isolate h-[max(44rem,calc(100svh-3.5rem))] overflow-hidden border-b lg:h-[clamp(36rem,calc(100svh-3.5rem),58rem)]">
        <HeroStage />
        {/* Hanya teks dan tombol yang menerima klik, sisanya diteruskan ke benda 3D. */}
        <div className="pointer-events-none relative mx-auto flex h-full max-w-[90rem] flex-col px-4 pt-12 sm:px-6 sm:pt-16 lg:justify-center lg:pt-0">
          <div className="max-w-[35rem] *:pointer-events-auto">
            <h1 className="w-fit text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
              Tahu bentuknya, <br />
              lupa namanya?
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
              Cari komponen, animasi, chart, dan istilah frontend lewat ciri-cirinya. Coba langsung, lalu salin kode atau prompt AI-nya.
            </p>
            <button
              type="button"
              onClick={() => openSearch()}
              className="mt-8 flex h-14 w-full max-w-md items-center gap-3 rounded-2xl border border-input/70 bg-card px-5 text-left text-muted-foreground transition-colors hover:border-ring hover:text-foreground"
            >
              <Search className="size-5 text-link" />
              <span className="flex-1">Nama atau ciri-cirinya…</span>
              <kbd className="hidden rounded-md border bg-background px-1.5 py-0.5 font-mono text-xs sm:block">Ctrl K</kbd>
            </button>
            <p className="mt-4 hidden max-w-md flex-wrap gap-x-4 gap-y-1 text-sm sm:flex">
              {examples.map((example) => (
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

      <div className="mx-auto max-w-[90rem] px-4 pb-24 sm:px-6">
        <section className="pt-20 sm:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl sm:leading-[1.05]">
              {topics.filter((t) => t.hasDemo).length} contoh yang bisa langsung dicoba
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link to="/galeri" className={buttonClass()}>
                Buka galeri
              </Link>
              <Link to="/playground" className={buttonClass('secondary')}>
                Coba {playgroundTopics.length} playground
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {featured.map(([slug, span], i) => (
              <TopicCard key={slug} topic={findTopic(slug)!} className={cn(span, i === 0 && 'sm:max-lg:col-span-2')} />
            ))}
          </div>
        </section>

        <section className="pt-24 sm:pt-32">
          <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Jelajahi per kategori</h2>
          <div className="mt-10">
            {categoriesByGroup.map((group) => (
              <div key={group.id} className="grid gap-x-8 gap-y-3 border-t py-6 lg:grid-cols-[14rem_1fr]">
                <h3 className="text-xl font-semibold tracking-tight">{group.label}</h3>
                <ul className="-mx-3 grid gap-x-4 sm:grid-cols-2 xl:grid-cols-3">
                  {group.categories.map((category) => (
                    <li key={category.id}>
                      <Link to={`/galeri?kategori=${category.id}`} className="block rounded-xl px-3 py-3 transition-colors hover:bg-card">
                        <span className="flex items-baseline justify-between gap-3 font-medium">
                          {category.label}
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">{category.topics.length}</span>
                        </span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">{category.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Bagian lain" className="pt-20 sm:pt-28">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group grid items-center gap-x-8 gap-y-1 border-t py-6 transition-colors last:border-b hover:text-link sm:grid-cols-[1fr_minmax(0,26rem)_auto] sm:py-8"
            >
              <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
                {page.title}
                {page.count && <span className="ml-3 align-top font-mono text-sm font-normal tracking-normal text-muted-foreground">{number.format(page.count)}</span>}
              </h2>
              <p className="text-muted-foreground">{page.text}</p>
              <ArrowRight className="hidden size-6 transition-transform duration-300 group-hover:translate-x-1.5 sm:block" />
            </Link>
          ))}
        </section>
      </div>
    </>
  )
}

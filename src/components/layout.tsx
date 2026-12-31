'use client'
import { createContext, lazy, Suspense, useContext, useEffect, useState, type ReactNode } from 'react'
import { Menu, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { usePathname, useSearchParams } from 'next/navigation'
import { buttonClass } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { useLang, useT } from '@/lib/i18n'
import { indonesianPath, localPath, type Lang } from '@/lib/lang'
import { site } from '@/lib/site'
import { useSoundSetting, useTheme } from '@/lib/storage'
import { notifyFilters } from '@/lib/use-filters'
import { Link, NavLink } from './link'
import { GitHubMark, LogoMark } from './logo'
import { Button } from './ui'

const loadPalette = () => import('./search-palette')
const SearchPalette = lazy(loadPalette)
/** Dipanggil saat kursor mendekati kolom pencarian supaya hasilnya siap begitu dibuka. */
const preload = (lang: Lang) => void Promise.all([loadPalette(), import('@/lib/search').then((m) => m.preloadSearch(lang))]).catch(() => {})
const TopicNav = lazy(async () => ({ default: (await import('./topic-nav')).TopicNav }))

const SearchContext = createContext<(query?: string) => void>(() => {})
/** Membuka pencarian global, bisa langsung dengan kata kunci. */
export const useOpenSearch = () => useContext(SearchContext)

const nav = [
  { to: '/docs', label: { id: 'Dokumentasi', en: 'Docs' } },
  { to: '/galeri', label: { id: 'Galeri', en: 'Gallery' } },
  { to: '/tren', label: { id: 'Tren', en: 'Trends' } },
  { to: '/playground', label: { id: 'Playground', en: 'Playground' } },
  { to: '/istilah', label: { id: 'Istilah', en: 'Glossary' } },
  { to: '/sumber', label: { id: 'Sumber', en: 'Resources' } },
  { to: '/prompt', label: { id: 'Prompt', en: 'Prompts' } },
  { to: '/suara', label: { id: 'Suara', en: 'Sounds' } },
]

function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex shrink-0 items-center gap-2 rounded-md text-sm font-semibold tracking-tight', className)}>
      <LogoMark className="size-6.5" />
      {site.name}
    </Link>
  )
}

function Footer() {
  const t = useT()
  const lang = useLang()
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-5 px-5 py-8 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Logo />
        <nav aria-label={t('Kaki halaman', 'Footer')} className="flex flex-wrap gap-x-5 text-muted-foreground">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="py-2 transition-colors hover:text-foreground sm:py-1">
              {n.label[lang]}
            </Link>
          ))}
        </nav>
        <p className="text-muted-foreground">
          Made by <span className="font-medium text-foreground">navysaas</span>
        </p>
      </div>
    </footer>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const t = useT()
  const lang = useLang()
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label={t('Buka menu', 'Open menu')}>
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/65" />
        <Dialog.Content
          aria-describedby={undefined}
          data-scroll
          className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto overscroll-contain border-r bg-background p-4 outline-none"
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Logo />
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label={t('Tutup menu', 'Close menu')}>
                <X />
              </Button>
            </Dialog.Close>
          </div>
          <nav aria-label={t('Halaman', 'Pages')} className="mb-6 grid gap-1">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className={(isActive) => cn('rounded-lg px-2.5 py-2 font-medium', isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')}>
                {n.label[lang]}
              </NavLink>
            ))}
          </nav>
          <Suspense fallback={null}>
            <TopicNav />
          </Suspense>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/** Memberi tahu saringan bahwa Next.js baru saja mengubah alamat. Dipisah karena useSearchParams menunda pembuatan HTML. */
function WatchQuery() {
  const params = useSearchParams()
  useEffect(notifyFilters, [params])
  return null
}

function LanguageSwitch() {
  const lang = useLang()
  const other = lang === 'id' ? 'en' : 'id'
  // Tiap bahasa punya layout akar sendiri, jadi perpindahannya memuat ulang halaman.
  const href = localPath(other, indonesianPath(usePathname()))
  const label = other === 'en' ? 'Read in English' : 'Baca dalam bahasa Indonesia'
  return (
    <a href={href} hrefLang={other} lang={other} aria-label={label} title={label} className={cn(buttonClass('ghost', 'icon'), 'text-[0.8125rem] uppercase')}>
      {other}
    </a>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const t = useT()
  const lang = useLang()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [paletteUsed, setPaletteUsed] = useState(false)
  const { theme, toggle } = useTheme()
  const sound = useSoundSetting()

  const openSearch = (initial = '') => {
    setQuery(initial)
    setPaletteUsed(true)
    setOpen(true)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey)) return
      e.preventDefault()
      setQuery('')
      setPaletteUsed(true)
      setOpen((o) => !o)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <SearchContext value={openSearch}>
      <a
        href="#konten"
        className="fixed top-2 left-2 z-60 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground focus:translate-y-0"
      >
        {t('Lewati ke konten', 'Skip to content')}
      </a>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-3 px-4 sm:px-6">
          <MobileMenu />
          {/* Di HP tempatnya dipakai tautan GitHub; logo tetap ada di menu dan kaki halaman. */}
          <Logo className="max-sm:hidden" />
          <nav aria-label={t('Utama', 'Main')} className="hidden items-center lg:flex xl:ml-3 xl:gap-1">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={(isActive) =>
                  cn(
                    'rounded-full px-2 py-1.5 text-sm xl:px-3 font-medium transition-colors',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                {n.label[lang]}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openSearch()}
              onPointerEnter={() => preload(lang)}
              aria-label={t('Cari topik, istilah, dan sumber', 'Search topics, terms, and resources')}
              aria-keyshortcuts="Control+K Meta+K"
              className="flex h-9 items-center gap-2 rounded-full bg-muted px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:w-52 lg:w-9 lg:justify-center lg:px-0 xl:w-52 xl:justify-start xl:px-3"
            >
              <Search className="size-4" />
              <span className="hidden flex-1 text-left sm:block lg:hidden xl:block">{t('Cari…', 'Search…')}</span>
              <kbd className="hidden font-mono text-xs sm:block lg:hidden xl:block">Ctrl K</kbd>
            </button>
            <a href={site.repo} target="_blank" rel="noreferrer" aria-label={t('Kode sumber di GitHub', 'Source code on GitHub')} title="GitHub" className={buttonClass('ghost', 'icon')}>
              <GitHubMark />
            </a>
            <LanguageSwitch />
            <Button variant="ghost" size="icon" onClick={sound.toggle} aria-label={t('Efek suara demo', 'Demo sound effects')} aria-pressed={sound.on} title={sound.on ? t('Suara menyala', 'Sound on') : t('Suara mati', 'Sound off')}>
              {sound.on ? <Volume2 /> : <VolumeX />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              aria-label={theme === 'dark' ? t('Ganti ke mode terang', 'Switch to light mode') : t('Ganti ke mode gelap', 'Switch to dark mode')}
            >
              {theme === 'dark' ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>
      </header>
      <main id="konten" tabIndex={-1} className="min-h-[calc(100dvh-3.5rem)] outline-none">
        {children}
      </main>
      <Footer />
      {paletteUsed && (
        <Suspense fallback={null}>
          <SearchPalette open={open} query={query} onQueryChange={setQuery} onOpenChange={setOpen} />
        </Suspense>
      )}
      <Suspense fallback={null}>
        <WatchQuery />
      </Suspense>
    </SearchContext>
  )
}

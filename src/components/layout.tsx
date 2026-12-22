import { createContext, lazy, Suspense, useContext, useEffect, useState } from 'react'
import { Menu, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { cn } from '@/lib/cn'
import { site } from '@/lib/site'
import { useSoundSetting, useTheme } from '@/lib/storage'
import { GitHubMark, LogoMark } from './logo'
import { Button, buttonClass } from './ui'

const loadPalette = () => import('./search-palette')
const SearchPalette = lazy(loadPalette)
const TopicNav = lazy(async () => ({ default: (await import('./topic-nav')).TopicNav }))

const SearchContext = createContext<(query?: string) => void>(() => {})
/** Membuka pencarian global, bisa langsung dengan kata kunci. */
export const useOpenSearch = () => useContext(SearchContext)

const nav = [
  { to: '/docs', label: 'Dokumentasi' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/playground', label: 'Playground' },
  { to: '/istilah', label: 'Istilah' },
  { to: '/sumber', label: 'Sumber' },
  { to: '/prompt', label: 'Prompt' },
  { to: '/suara', label: 'Suara' },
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
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-5 px-5 py-8 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Logo />
        <nav aria-label="Kaki halaman" className="flex flex-wrap gap-x-5 text-muted-foreground">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="py-2 transition-colors hover:text-foreground sm:py-1">
              {n.label}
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
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Buka menu">
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/65" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto overscroll-contain border-r bg-background p-4 outline-none"
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Logo />
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Tutup menu">
                <X />
              </Button>
            </Dialog.Close>
          </div>
          <nav aria-label="Halaman" className="mb-6 grid gap-1">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-2.5 py-2 font-medium hover:bg-muted">
                {n.label}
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

export function Layout() {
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
        Lewati ke konten
      </a>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-3 px-4 sm:px-6">
          <MobileMenu />
          {/* Di HP tempatnya dipakai tautan GitHub; logo tetap ada di menu dan kaki halaman. */}
          <Logo className="max-sm:hidden" />
          <nav aria-label="Utama" className="ml-3 hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:text-foreground',
                    isActive ? 'bg-muted text-foreground' : 'text-muted-foreground',
                  )
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openSearch()}
              onPointerEnter={loadPalette}
              aria-label="Cari topik, istilah, dan sumber"
              aria-keyshortcuts="Control+K Meta+K"
              className="flex h-9 items-center gap-2 rounded-full bg-muted px-3 text-sm text-muted-foreground transition-colors hover:text-foreground sm:w-52 lg:w-36 xl:w-52"
            >
              <Search className="size-4" />
              <span className="hidden flex-1 text-left sm:block">Cari…</span>
              <kbd className="hidden font-mono text-xs sm:block">Ctrl K</kbd>
            </button>
            <a href={site.repo} target="_blank" rel="noreferrer" aria-label="Kode sumber di GitHub" title="GitHub" className={buttonClass('ghost', 'icon')}>
              <GitHubMark />
            </a>
            <Button variant="ghost" size="icon" onClick={sound.toggle} aria-label="Efek suara demo" aria-pressed={sound.on} title={sound.on ? 'Suara menyala' : 'Suara mati'}>
              {sound.on ? <Volume2 /> : <VolumeX />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            >
              {theme === 'dark' ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>
      </header>
      <main id="konten" tabIndex={-1} className="min-h-[calc(100dvh-3.5rem)] outline-none">
        <Outlet />
      </main>
      <Footer />
      {paletteUsed && (
        <Suspense fallback={null}>
          <SearchPalette open={open} query={query} onQueryChange={setQuery} onOpenChange={setOpen} />
        </Suspense>
      )}
      {/* Kunci halaman pertama selalu "default", jadi pakai pathname agar posisi gulir tidak tertukar. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </SearchContext>
  )
}

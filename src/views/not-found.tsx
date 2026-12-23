'use client'
import { useSyncExternalStore } from 'react'
import { Layout, useOpenSearch } from '@/components/layout'
import { Link } from '@/components/link'
import { Button } from '@/components/ui'
import { buttonClass } from '@/lib/button-class'
import { LangProvider, useT } from '@/lib/i18n'

function NotFound() {
  const t = useT()
  const openSearch = useOpenSearch()
  return (
    <div className="mx-auto max-w-lg px-4 py-28 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{t('Halaman ini tidak ada', 'This page does not exist')}</h1>
      <p className="mt-3 text-muted-foreground">{t('Topiknya mungkin sudah pindah atau namanya berbeda. Coba cari dulu.', 'The topic may have moved or have another name. Try searching first.')}</p>
      <div className="mt-6 flex justify-center gap-2">
        <Button onClick={() => openSearch()}>{t('Cari topik', 'Search topics')}</Button>
        <Link to="/docs" className={buttonClass('secondary')}>
          {t('Lihat semua topik', 'See all topics')}
        </Link>
      </div>
    </div>
  )
}

export function RouteError() {
  const t = useT()
  return (
    <div className="mx-auto max-w-lg px-4 py-28 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{t('Halaman gagal dimuat', 'The page failed to load')}</h1>
      <p className="mt-3 text-muted-foreground">{t('Periksa koneksi internet, lalu muat ulang.', 'Check your connection, then reload.')}</p>
      <Button className="mt-6" onClick={() => location.reload()}>
        {t('Muat ulang', 'Reload')}
      </Button>
    </div>
  )
}

/** Halaman 404 dibuat sekali untuk seluruh situs, jadi bahasanya ditentukan di browser dari alamatnya. */
export function NotFoundAnyLang() {
  const english = useSyncExternalStore(() => () => {}, () => /^\/en(\/|$)/.test(location.pathname), () => false)
  return (
    <LangProvider lang={english ? 'en' : 'id'}>
      <Layout>
        <NotFound />
      </Layout>
    </LangProvider>
  )
}

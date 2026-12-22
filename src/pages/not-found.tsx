import { Link } from 'react-router'
import { useOpenSearch } from '@/components/layout'
import { Button, buttonClass } from '@/components/ui'
import { site } from '@/lib/site'

export function NotFound() {
  const openSearch = useOpenSearch()
  return (
    <div className="mx-auto max-w-lg px-4 py-28 text-center">
      <title>{`Tidak ditemukan · ${site.name}`}</title>
      <h1 className="text-3xl font-semibold tracking-tight">Halaman ini tidak ada</h1>
      <p className="mt-3 text-muted-foreground">Topiknya mungkin sudah pindah atau namanya berbeda. Coba cari dulu.</p>
      <div className="mt-6 flex justify-center gap-2">
        <Button onClick={() => openSearch()}>Cari topik</Button>
        <Link to="/docs" className={buttonClass('secondary')}>
          Lihat semua topik
        </Link>
      </div>
    </div>
  )
}

export function RouteError() {
  return (
    <div className="mx-auto max-w-lg px-4 py-28 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Halaman gagal dimuat</h1>
      <p className="mt-3 text-muted-foreground">Periksa koneksi internet, lalu muat ulang.</p>
      <Button className="mt-6" onClick={() => location.reload()}>
        Muat ulang
      </Button>
    </div>
  )
}

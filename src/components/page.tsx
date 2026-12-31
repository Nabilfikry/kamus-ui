import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Kerangka halaman daftar. Lebar dan tepi kirinya sama di semua halaman,
 * jadi judul tidak bergeser saat berpindah menu. `narrow` hanya membatasi panjang baris isinya.
 */
export function Page({ title, description, narrow, children }: { title: string; description: ReactNode; narrow?: boolean; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-24 sm:px-6">
      <div className={cn(narrow && 'max-w-5xl')}>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  )
}

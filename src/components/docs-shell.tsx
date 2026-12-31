import type { ReactNode } from 'react'
import { TopicNav } from './topic-nav'

/** Dipakai di layout, bukan di halaman: sidebar tetap terpasang saat berpindah topik, jadi posisi gulirnya tidak hilang. */
export function DocsShell({ base = '/docs', children }: { base?: '/docs' | '/playground'; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8 xl:gap-10">
      <aside data-scroll className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-r py-6 pr-4 lg:block">
        <TopicNav base={base} />
      </aside>
      {children}
    </div>
  )
}

import type { ReactNode } from 'react'
import { TopicNav } from './topic-nav'

export function DocsShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] overflow-y-auto py-8 lg:block">
        <TopicNav />
      </aside>
      {children}
    </div>
  )
}

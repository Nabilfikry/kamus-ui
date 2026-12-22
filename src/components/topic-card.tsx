import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router'
import { categoryLabel } from '@/lib/registry'
import { cn } from '@/lib/cn'
import type { Topic } from '@/lib/topic'
import { LazyDemo } from './demo'
import { BookmarkButton, buttonClass } from './ui'

export function TopicCard({ topic, summary, className }: { topic: Topic; summary?: string; className?: string }) {
  return (
    <article className={cn('flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-input', className)}>
      {topic.hasDemo ? (
        <LazyDemo topic={topic} className="h-76 border-b bg-background" />
      ) : (
        <div className="flex h-76 flex-col justify-end gap-3 border-b bg-background p-5">
          <p className="text-3xl font-semibold tracking-tight">{topic.title}</p>
          <p className="text-sm text-muted-foreground">{summary}</p>
        </div>
      )}
      <div className="flex items-center gap-1 py-2.5 pr-2 pl-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium">
            <Link to={`/docs/${topic.slug}`} className="hover:text-link">
              {topic.title}
            </Link>
          </h3>
          <p className="truncate text-xs text-muted-foreground">{categoryLabel(topic.category)}</p>
        </div>
        <BookmarkButton id={topic.slug} name={topic.title} />
        {topic.hasControls && (
          <Link
            to={`/playground/${topic.slug}`}
            className={buttonClass('ghost', 'icon')}
            aria-label={`Buka ${topic.title} di playground`}
            title="Buka di playground"
          >
            <SlidersHorizontal />
          </Link>
        )}
        <Link
          to={`/docs/${topic.slug}`}
          className={buttonClass('ghost', 'icon')}
          aria-label={`Baca dokumentasi ${topic.title}`}
          title="Baca dokumentasi"
        >
          <ArrowUpRight />
        </Link>
      </div>
    </article>
  )
}

'use client'
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { buttonClass } from '@/lib/button-class'
import { useLang, useT } from '@/lib/i18n'
import { categoryLabel, topicTitle } from '@/lib/registry'
import { cn } from '@/lib/cn'
import type { Topic } from '@/lib/topic'
import { LazyDemo } from './demo'
import { Link } from './link'
import { BookmarkButton } from './ui'
import { Card } from './ui/card'

export function TopicCard({ topic, summary, note, className }: { topic: Topic; summary?: string; note?: string; className?: string }) {
  const t = useT()
  const lang = useLang()
  const title = topicTitle(topic, lang)
  return (
    <Card role="article" className={cn('min-w-0 gap-0 overflow-hidden py-0 transition-colors hover:border-input', className)}>
      {topic.hasDemo ? (
        <LazyDemo topic={topic} className="h-76 border-b bg-background" />
      ) : (
        <div className="flex h-76 flex-col justify-end gap-3 border-b bg-background p-5">
          <p className="text-3xl font-semibold tracking-tight">{title}</p>
          <p className="text-sm text-muted-foreground">{summary}</p>
        </div>
      )}
      <div className="flex items-center gap-1 py-2.5 pr-2 pl-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium">
            <Link to={`/docs/${topic.slug}`} className="hover:text-link">
              {title}
            </Link>
          </h3>
          {note ? <p className="line-clamp-2 min-h-[2.6em] text-xs leading-[1.3] text-pretty text-muted-foreground">{note}</p> : <p className="truncate text-xs text-muted-foreground">{categoryLabel(topic.category, lang)}</p>}
        </div>
        <BookmarkButton id={topic.slug} name={title} />
        {topic.hasControls && (
          <Link
            to={`/playground/${topic.slug}`}
            className={buttonClass('ghost', 'icon')}
            aria-label={t(`Buka ${title} di playground`, `Open ${title} in the playground`)}
            title={t('Buka di playground', 'Open in playground')}
          >
            <SlidersHorizontal />
          </Link>
        )}
        <Link
          to={`/docs/${topic.slug}`}
          className={buttonClass('ghost', 'icon')}
          aria-label={t(`Baca dokumentasi ${title}`, `Read the ${title} docs`)}
          title={t('Baca dokumentasi', 'Read docs')}
        >
          <ArrowUpRight />
        </Link>
      </div>
    </Card>
  )
}

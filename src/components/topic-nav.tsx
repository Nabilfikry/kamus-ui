'use client'
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useParams } from 'next/navigation'
import { cn } from '@/lib/cn'
import { useLang, useT } from '@/lib/i18n'
import { categoriesByGroup, findTopic, topicTitle } from '@/lib/registry'
import { NavLink } from './link'

type Props = { base?: '/docs' | '/playground' }

export function TopicNav({ base = '/docs' }: Props) {
  const t = useT()
  const lang = useLang()
  const [filter, setFilter] = useState('')
  const current = findTopic(useParams<{ slug?: string }>().slug)
  const q = filter.trim().toLowerCase()

  return (
    <nav aria-label={t('Topik', 'Topics')}>
      <input
        type="search"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder={t('Saring topik…', 'Filter topics…')}
        aria-label={t('Saring topik di menu', 'Filter topics in the menu')}
        className="mb-5 h-9 w-full rounded-full border border-input bg-transparent px-3.5 text-base placeholder:text-muted-foreground lg:text-sm"
      />
      <div className="space-y-5">
        {categoriesByGroup.map((group) => {
          const visible = group.categories
            .map((c) => ({ ...c, topics: c.topics.filter((topic) => (base === '/docs' || topic.hasControls) && topicTitle(topic, lang).toLowerCase().includes(q)) }))
            .filter((c) => c.topics.length > 0)
          return (
            visible.length > 0 && (
              <div key={group.id}>
                <p className="mb-1 px-2.5 text-xs text-muted-foreground">{group.label[lang]}</p>
                {visible.map((category) => (
                  // Kunci berisi status agar kategori terbuka sendiri saat disaring atau berpindah topik.
                  <details
                    key={`${category.id}-${q !== ''}-${current?.category === category.id}`}
                    open={q !== '' || current?.category === category.id}
                    className="group/cat"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-muted [&::-webkit-details-marker]:hidden">
                      <span className="flex-1">{category.label[lang]}</span>
                      <span className="text-xs text-muted-foreground tabular-nums">{category.topics.length}</span>
                      <ChevronRight className="size-3.5 text-muted-foreground transition-transform group-open/cat:rotate-90" />
                    </summary>
                    <ul className="mt-0.5 mb-2 ml-3.5 border-l pl-1.5">
                      {category.topics.map((topic) => (
                        <li key={topic.slug}>
                          <NavLink
                            to={`${base}/${topic.slug}`}
                            className={(isActive) =>
                              cn(
                                'block rounded-lg px-2.5 py-1 text-sm transition-colors',
                                isActive ? 'bg-accent font-medium text-link' : 'text-muted-foreground hover:text-foreground',
                              )
                            }
                          >
                            {topicTitle(topic, lang)}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            )
          )
        })}
      </div>
    </nav>
  )
}

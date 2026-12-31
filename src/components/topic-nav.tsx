'use client'
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Search } from 'lucide-react'
import { useParams } from 'next/navigation'
import { cn } from '@/lib/cn'
import { useLang, useT } from '@/lib/i18n'
import { categoriesByGroup, findTopic, topicTitle } from '@/lib/registry'
import { CategoryIcon } from './category-icon'
import { NavLink } from './link'
import { Badge } from './ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible'
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group'

type Props = { base?: '/docs' | '/playground' }

export function TopicNav({ base = '/docs' }: Props) {
  const t = useT()
  const lang = useLang()
  const [filter, setFilter] = useState('')
  const current = findTopic(useParams<{ slug?: string }>().slug)
  const q = filter.trim().toLowerCase()
  const nav = useRef<HTMLElement>(null)
  // Kategori yang sudah dibuka dibiarkan terbuka, supaya daftar di bawahnya tidak melompat saat berpindah topik.
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set(current ? [current.category] : []))
  const toggle = (id: string, open: boolean) =>
    setOpened((set) => {
      if (set.has(id) === open) return set
      const next = new Set(set)
      if (open) next.add(id)
      else next.delete(id)
      return next
    })
  useEffect(() => {
    if (current) toggle(current.category, true)
  }, [current])
  // Saat pertama dipasang (buka tautan langsung atau menu HP), topik yang aktif digulirkan ke tengah.
  useEffect(() => {
    const box = nav.current?.closest<HTMLElement>('[data-scroll]')
    const link = nav.current?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!box || !link) return
    const offset = link.getBoundingClientRect().top - box.getBoundingClientRect().top
    if (offset > box.clientHeight - link.offsetHeight) box.scrollTop += offset - box.clientHeight / 2
  }, [])

  return (
    <nav ref={nav} aria-label={t('Topik', 'Topics')}>
      <InputGroup className="mb-5">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('Saring topik…', 'Filter topics…')} aria-label={t('Saring topik di menu', 'Filter topics in the menu')} />
      </InputGroup>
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
                  <Collapsible key={category.id} open={q !== '' || opened.has(category.id)} onOpenChange={(open) => q === '' && toggle(category.id, open)} className="group/cat">
                    <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium hover:bg-muted">
                      <CategoryIcon id={category.id} className="size-4 shrink-0 text-muted-foreground" />
                      <span className="flex-1">{category.label[lang]}</span>
                      <Badge variant="secondary" className="tabular-nums">{category.topics.length}</Badge>
                      <ChevronRight className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]/cat:rotate-90" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="mt-0.5 mb-2 ml-4 border-l pl-2">
                        {category.topics.map((topic) => (
                          <li key={topic.slug}>
                            <NavLink
                              to={`${base}/${topic.slug}`}
                              className={(isActive) =>
                                cn('block rounded-md px-2 py-1.5 text-sm transition-colors', isActive ? 'bg-accent font-medium text-link' : 'text-muted-foreground hover:bg-muted hover:text-foreground')
                              }
                            >
                              {topicTitle(topic, lang)}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </div>
            )
          )
        })}
      </div>
    </nav>
  )
}

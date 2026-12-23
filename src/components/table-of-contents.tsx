'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { useT } from '@/lib/i18n'

export function TableOfContents({ sections }: { sections: { id: string; label: string }[] }) {
  const t = useT()
  const [active, setActive] = useState(sections[0].id)
  const ids = sections.map((s) => s.id).join()
  useEffect(() => {
    const update = () => {
      const passed = ids.split(',').filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160)
      setActive(passed.at(-1) ?? ids.split(',')[0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [ids])
  return (
    <aside className="sticky top-14 hidden h-fit py-10 xl:block">
      <p className="mb-2 text-xs text-muted-foreground">{t('Di halaman ini', 'On this page')}</p>
      <ul className="space-y-0.5 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={cn('block py-1 transition-colors hover:text-foreground', active === s.id ? 'text-link' : 'text-muted-foreground')}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { buttonClass } from '@/components/ui'
import { searchTopics, terms } from '@/lib/search'
import { site } from '@/lib/site'
import { fields, type Term } from '@/lib/topic'
import { NotFound } from './not-found'

const mentions = (text: string, name: string) =>
  name.length > 2 && new RegExp(`(^|[^\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'iu').test(text)

export function TermPage() {
  const { slug } = useParams()
  const term = terms.find((t) => t.slug === slug)
  return term ? <TermView term={term} /> : <NotFound />
}

function TermView({ term }: { term: Term }) {
  const related = useMemo(() => {
    const linked = terms.filter((t) => t !== term && (mentions(term.definition, t.name) || mentions(t.definition, term.name)))
    const siblings = terms.filter((t) => t.field === term.field)
    const at = siblings.indexOf(term)
    const near = siblings.slice(Math.max(0, at - 3), at + 4).filter((t) => t !== term && !linked.includes(t))
    return [...linked.slice(0, 8), ...near].slice(0, 10)
  }, [term])
  const names = [term.name, ...term.aliases].map((n) => n.toLowerCase())
  const topics = useMemo(
    () => (term.homonym ? [] : searchTopics(term.name)).filter((t) => [t.title, ...t.aliases].some((n) => names.includes(n.toLowerCase()))).slice(0, 3),
    [term],
  )
  const replacement = terms.find((t) => t.name === term.replacedBy)

  return (
    <article className="mx-auto max-w-2xl px-4 pt-12 pb-24 sm:px-6">
      <title>{`${term.name} · ${site.name}`}</title>
      <meta name="description" content={term.definition} />
      <Link to={`/istilah?bidang=${term.field}`} className="text-sm text-link hover:underline">
        {fields.find((f) => f.id === term.field)!.label}
      </Link>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{term.name}</h1>
      {term.aliases.length > 0 && (
        <p className="mt-2 text-sm">
          <span className="text-muted-foreground">Disebut juga </span>
          {term.aliases.join(', ')}
        </p>
      )}
      <p className="mt-6 text-lg leading-relaxed text-pretty">{term.definition}</p>
      {term.replacedBy && (
        <p className="mt-5 rounded-xl border bg-card p-4 text-sm">
          Istilah ini sudah jarang dipakai. Gunakan{' '}
          {replacement ? (
            <Link to={`/istilah/${replacement.slug}`} className="text-link underline underline-offset-4">
              {replacement.name}
            </Link>
          ) : (
            term.replacedBy
          )}
          .
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        {topics.map((t) => (
          <Link key={t.slug} to={`/docs/${t.slug}`} className={buttonClass('primary', 'sm')}>
            Lihat contoh {t.title}
          </Link>
        ))}
        {term.url && (
          <a href={term.url} target="_blank" rel="noreferrer" className={buttonClass('secondary', 'sm')}>
            Baca di {new URL(term.url).hostname.replace('www.', '')}
          </a>
        )}
      </div>
      <h2 className="mt-12 mb-3 text-lg font-semibold tracking-tight">Istilah terkait</h2>
      <div className="flex flex-wrap gap-2">
        {related.map((t) => (
          <Link key={t.slug} to={`/istilah/${t.slug}`} className={buttonClass('secondary', 'sm')}>
            {t.name}
          </Link>
        ))}
      </div>
    </article>
  )
}

import type { Metadata } from 'next'
import { Link } from '@/components/link'
import { buttonClass } from '@/lib/button-class'
import { content } from '@/lib/content'
import { translate, type Lang } from '@/lib/lang'
import { topics, topicTitle } from '@/lib/registry'
import { absolute, breadcrumbs, JsonLd, pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'
import { fields, type Term } from '@/lib/topic'

type Props = { params: Promise<{ slug: string }> }

const patterns = new Map<Term, RegExp | null>()
/** Apakah sebuah definisi menyebut istilah ini sebagai kata utuh. */
function mentions(text: string, term: Term) {
  if (!patterns.has(term))
    patterns.set(term, term.name.length > 2 ? new RegExp(`(^|[^\\p{L}])${term.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'iu') : null)
  return patterns.get(term)?.test(text) ?? false
}

function relatedTerms(term: Term, terms: Term[]) {
  const linked = terms.filter((t) => t !== term && (mentions(term.definition, t) || mentions(t.definition, term)))
  const siblings = terms.filter((t) => t.field === term.field)
  const at = siblings.indexOf(term)
  const near = siblings.slice(Math.max(0, at - 3), at + 4).filter((t) => t !== term && !linked.includes(t))
  return [...linked.slice(0, 8), ...near].slice(0, 10)
}

export const termRoute = (lang: Lang) => ({
  generateStaticParams: () => content(lang).terms.map(({ slug }) => ({ slug })),
  async generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const { name, aliases, definition } = content(lang).terms.find((t) => t.slug === slug)!
    const t = translate(lang)
    return pageMeta(lang, `/istilah/${slug}`, {
      title: t(`Apa itu ${name}? Arti dan penjelasan`, `What is ${name}? Meaning and definition`),
      description: `${name}: ${definition}${aliases.length ? ` ${t('Disebut juga', 'Also called')} ${aliases.join(', ')}.` : ''}`,
      type: 'article',
    })
  },
  Page: async ({ params }: Props) => <TermView lang={lang} slug={(await params).slug} />,
})

function TermView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = translate(lang)
  const { terms, details } = content(lang)
  const term = terms.find((other) => other.slug === slug)!
  const names = [term.name, ...term.aliases].map((n) => n.toLowerCase())
  const examples = term.homonym
    ? []
    : topics.filter((topic) => [topicTitle(topic, lang), ...(details.get(topic.slug)!.aliases ?? [])].some((n) => names.includes(n.toLowerCase()))).slice(0, 3)
  const replacement = terms.find((other) => other.name === term.replacedBy)
  const field = fields.find((f) => f.id === term.field)!

  return (
    <article className="mx-auto max-w-2xl px-4 pt-12 pb-24 sm:px-6">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'DefinedTerm',
              name: term.name,
              alternateName: term.aliases.length ? term.aliases : undefined,
              description: term.definition,
              inLanguage: lang,
              url: absolute(lang, `/istilah/${slug}`),
              sameAs: term.url,
              inDefinedTermSet: { '@type': 'DefinedTermSet', name: t('Istilah Kamus UI', 'Kamus UI glossary'), url: absolute(lang, '/istilah') },
            },
            breadcrumbs(lang, [[site.name, '/'], [t('Istilah', 'Glossary'), '/istilah'], [term.name, `/istilah/${slug}`]]),
          ],
        }}
      />
      <Link to={`/istilah?bidang=${term.field}`} className="text-sm text-link hover:underline">
        {field.label[lang]}
      </Link>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{term.name}</h1>
      {term.aliases.length > 0 && (
        <p className="mt-2 text-sm">
          <span className="text-muted-foreground">{t('Disebut juga', 'Also called')} </span>
          {term.aliases.join(', ')}
        </p>
      )}
      <p className="mt-6 text-lg leading-relaxed text-pretty">{term.definition}</p>
      {term.replacedBy && (
        <p className="mt-5 rounded-xl border bg-card p-4 text-sm">
          {t('Istilah ini sudah jarang dipakai. Gunakan', 'This term is rarely used today. Use')}{' '}
          {replacement ? (
            <Link to={`/istilah/${replacement.slug}`} className="text-link underline underline-offset-4">
              {replacement.name}
            </Link>
          ) : (
            term.replacedBy
          )}
          {t('.', ' instead.')}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        {examples.map((topic) => (
          <Link key={topic.slug} to={`/docs/${topic.slug}`} className={buttonClass('primary', 'sm')}>
            {t('Lihat contoh', 'See an example of')} {topicTitle(topic, lang)}
          </Link>
        ))}
        {term.url && (
          <a href={term.url} target="_blank" rel="noreferrer" className={buttonClass('secondary', 'sm')}>
            {t('Baca di', 'Read on')} {new URL(term.url).hostname.replace('www.', '')}
          </a>
        )}
      </div>
      <h2 className="mt-12 mb-3 text-lg font-semibold tracking-tight">{t('Istilah terkait', 'Related terms')}</h2>
      <ul className="border-b">
        {relatedTerms(term, terms).map((other) => (
          <li key={other.slug} className="border-t">
            <Link to={`/istilah/${other.slug}`} prefetch={false} className="group grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr]">
              <span className="font-medium group-hover:text-link">{other.name}</span>
              <span className="text-sm leading-6 text-muted-foreground">{other.definition}</span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}

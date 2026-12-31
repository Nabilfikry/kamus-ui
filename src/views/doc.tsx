import { Fragment, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, X } from 'lucide-react'
import type { Metadata } from 'next'
import { CategoryIcon } from '@/components/category-icon'
import { DemoCard } from '@/components/demo-card'
import { Link } from '@/components/link'
import { PromptPanel } from '@/components/prompt-panel'
import { TableOfContents } from '@/components/table-of-contents'
import { BookmarkButton } from '@/components/ui'
import { Badge } from '@/components/ui/badge'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { buttonClass } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { content, demoSource } from '@/lib/content'
import { toSnippet } from '@/lib/controls'
import { absolute, breadcrumbs, JsonLd, pageMeta } from '@/lib/seo'
import { translate, type Lang } from '@/lib/lang'
import { categoryLabel, findTopic, relatedTopics, topics, topicsByCategory, topicTitle } from '@/lib/registry'
import { site } from '@/lib/site'

const ordered = topicsByCategory.flatMap((c) => c.topics)
type Props = { params: Promise<{ slug: string }> }

export const docRoute = (lang: Lang) => ({
  generateStaticParams: () => topics.map(({ slug }) => ({ slug })),
  async generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const topic = findTopic(slug)!
    const t = translate(lang)
    const { summary, use, aliases = [] } = content(lang).details.get(slug)!
    const title = topicTitle(topic, lang)
    return pageMeta(lang, `/docs/${slug}`, {
      title: topic.hasDemo ? t(`${title}: arti, contoh, dan kode React`, `${title}: meaning, examples, and React code`) : t(`${title}: arti dan kapan dipakai`, `${title}: meaning and when to use it`),
      description: `${summary} ${t('Cocok untuk', 'Good for')} ${use[0].charAt(0).toLowerCase()}${use[0].slice(1).replace(/\.$/, '')}.${aliases.length ? ` ${t('Disebut juga', 'Also called')} ${aliases.slice(0, 3).join(', ')}.` : ''}`,
      type: 'article',
    })
  },
  Page: async ({ params }: Props) => <Doc lang={lang} slug={(await params).slug} />,
})

/** Potongan `kode` di dalam paragraf. */
const inline = (text: string) => text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>))

function Doc({ lang, slug }: { lang: Lang; slug: string }) {
  const t = translate(lang)
  const topic = findTopic(slug)!
  const title = topicTitle(topic, lang)
  const { details, links } = content(lang)
  const detail = details.get(slug)!
  const { aliases = [], a11y = [], libraries = [], refs = [], summary, use, avoid } = detail
  const promptDetail = { title, summary, aliases, use, avoid, a11y }
  const code = toSnippet(demoSource(lang, topic))
  const external = links[slug] ?? []
  const index = ordered.indexOf(topic)
  const previous = ordered[index - 1]
  const next = ordered[index + 1]
  const sections = [
    { id: 'cara-kerja', label: t('Cara kerja', 'How it works') },
    { id: 'pemakaian', label: t('Kapan dipakai', 'When to use it') },
    a11y.length > 0 && { id: 'aksesibilitas', label: t('Aksesibilitas', 'Accessibility') },
    libraries.length > 0 && { id: 'library', label: t('Library', 'Libraries') },
    external.length > 0 && { id: 'versi-lain', label: t('Di library lain', 'In other libraries') },
    !topic.hasDemo && { id: 'prompt', label: t('Prompt AI', 'AI prompt') },
    { id: 'terkait', label: t('Topik terkait', 'Related topics') },
    refs.length > 0 && { id: 'referensi', label: t('Referensi', 'References') },
  ].filter((s) => s !== false)

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'TechArticle',
              headline: title,
              description: summary,
              alternativeHeadline: aliases.join(', ') || undefined,
              inLanguage: lang,
              url: absolute(lang, `/docs/${slug}`),
              articleSection: categoryLabel(topic.category, lang),
              isPartOf: { '@type': 'WebSite', name: site.name, url: absolute(lang, '/') },
              publisher: { '@type': 'Organization', name: 'navysaas' },
            },
            breadcrumbs(lang, [
              [site.name, '/'],
              [categoryLabel(topic.category, lang), `/kategori/${topic.category}`],
              [title, `/docs/${slug}`],
            ]),
          ],
        }}
      />
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-10">
        <article className="mx-auto w-full max-w-4xl min-w-0 py-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/docs">{t('Dokumentasi', 'Docs')}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={`/kategori/${topic.category}`}>
                    <CategoryIcon id={topic.category} className="mr-1.5 inline size-3.5 align-[-2px]" />
                    {categoryLabel(topic.category, lang)}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="mt-4 flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            <div className="flex gap-1">
              <BookmarkButton id={slug} name={title} />
              {previous && (
                <Link to={`/docs/${previous.slug}`} className={buttonClass('outline', 'icon')} aria-label={`${t('Sebelumnya', 'Previous')}: ${topicTitle(previous, lang)}`}>
                  <ArrowLeft />
                </Link>
              )}
              {next && (
                <Link to={`/docs/${next.slug}`} className={buttonClass('outline', 'icon')} aria-label={`${t('Berikutnya', 'Next')}: ${topicTitle(next, lang)}`}>
                  <ArrowRight />
                </Link>
              )}
            </div>
          </div>
          <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-pretty text-muted-foreground">{summary}</p>
          {aliases.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-sm">
              <span className="mr-1 text-muted-foreground">{t('Disebut juga', 'Also called')}</span>
              {aliases.map((alias) => (
                <Badge key={alias} variant="secondary">
                  {alias}
                </Badge>
              ))}
            </div>
          )}
          <Separator className="mt-6" />

          {topic.hasDemo && <DemoCard key={slug} topic={topic} detail={promptDetail} code={code} />}

          <div className="prose-doc">
            <h2 id="cara-kerja">{t('Cara kerja', 'How it works')}</h2>
            {detail.body.map((text) => (
              <p key={text}>{inline(text)}</p>
            ))}

            <h2 id="pemakaian">{t('Kapan dipakai', 'When to use it')}</h2>
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <Points title={t('Cocok untuk', 'Good for')} items={use} icon={<Check className="text-link" />} />
              <Points title={t('Hindari ketika', 'Avoid when')} items={avoid} icon={<X className="text-muted-foreground" />} />
            </div>

            {a11y.length > 0 && (
              <>
                <h2 id="aksesibilitas">{t('Aksesibilitas', 'Accessibility')}</h2>
                <ul>
                  {a11y.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {libraries.length > 0 && (
              <>
                <h2 id="library">{t('Library', 'Libraries')}</h2>
                <p>{libraries.join(', ')}</p>
              </>
            )}
            {external.length > 0 && (
              <>
                <h2 id="versi-lain">{t('Lihat di library lain', 'See it in other libraries')}</h2>
                <div className="flex flex-wrap gap-2">
                  {external.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className={cn(buttonClass('secondary', 'sm'), 'h-auto! min-h-8 max-w-full py-1 text-left whitespace-normal!')}>
                      {link.library}: {link.label} <ExternalLink />
                    </a>
                  ))}
                </div>
              </>
            )}
            {!topic.hasDemo && (
              <>
                <h2 id="prompt">{t('Prompt AI', 'AI prompt')}</h2>
                <div className="overflow-hidden rounded-2xl border bg-card">
                  <PromptPanel detail={promptDetail} />
                </div>
              </>
            )}
            <h2 id="terkait">{t('Topik terkait', 'Related topics')}</h2>
            <div className="flex flex-wrap gap-2">
              {relatedTopics(topic, detail.related).map((related) => (
                <Link key={related.slug} to={`/docs/${related.slug}`} className={buttonClass('secondary', 'sm')}>
                  {topicTitle(related, lang)}
                </Link>
              ))}
            </div>
            {refs.length > 0 && (
              <>
                <h2 id="referensi">{t('Referensi', 'References')}</h2>
                <ul>
                  {refs.map((ref) => (
                    <li key={ref.url}>
                      <a href={ref.url} target="_blank" rel="noreferrer" className="text-link underline underline-offset-4">
                        {ref.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <nav aria-label={t('Topik sebelumnya dan berikutnya', 'Previous and next topic')} className="mt-12 grid gap-3 sm:grid-cols-2">
            {[previous, next].map(
              (other, i) =>
                other && (
                  <Link key={other.slug} to={`/docs/${other.slug}`} className={cn('rounded-xl border bg-card p-4 transition-colors hover:border-input', i === 1 && 'text-right sm:col-start-2')}>
                    <span className={cn('flex items-center gap-1.5 text-xs text-muted-foreground', i === 1 && 'justify-end')}>
                      {i === 0 && <ArrowLeft className="size-3.5" />}
                      {i === 0 ? t('Sebelumnya', 'Previous') : t('Berikutnya', 'Next')}
                      {i === 1 && <ArrowRight className="size-3.5" />}
                    </span>
                    <span className="mt-1 block font-medium">{topicTitle(other, lang)}</span>
                  </Link>
                ),
            )}
          </nav>
        </article>
        <TableOfContents sections={sections} />
      </div>
    </>
  )
}

function Points({ title, items, icon }: { title: string; items: string[]; icon: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-medium">{title}</h3>
      <div role="list" className="space-y-2">
        {items.map((item) => (
          <div role="listitem" key={item} className="flex gap-2.5 text-sm leading-6 [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0">
            {icon}
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

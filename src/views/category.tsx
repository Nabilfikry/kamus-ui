import type { Metadata } from 'next'
import { Page } from '@/components/page'
import { Link } from '@/components/link'
import { TopicCard } from '@/components/topic-card'
import { buttonClass } from '@/lib/button-class'
import { content } from '@/lib/content'
import { translate, type Lang } from '@/lib/lang'
import { topicsByCategory, topicTitle } from '@/lib/registry'
import { absolute, breadcrumbs, JsonLd, pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }
const find = async (lang: Lang, { params }: Props) => {
  const { slug } = await params
  return topicsByCategory.find((c) => (lang === 'en' ? c.slug : c.id) === slug)!
}

export const categoryRoute = (lang: Lang) => ({
  generateStaticParams: () => topicsByCategory.map((c) => ({ slug: lang === 'en' ? c.slug : c.id })),
  async generateMetadata(props: Props): Promise<Metadata> {
    const { id, label, description, topics } = await find(lang, props)
    const t = translate(lang)
    const names = topics.slice(0, 4).map((topic) => topicTitle(topic, lang)).join(', ')
    return pageMeta(lang, `/kategori/${id}`, {
      title: t(`${label.id}: ${topics.length} jenis dan contohnya`, `${label.en}: ${topics.length} types with examples`),
      description: `${description[lang]} ${t(`Lihat ${topics.length} contoh, termasuk ${names}.`, `See ${topics.length} examples, including ${names}.`)}`,
    })
  },
  Page: async (props: Props) => {
    const { id, label, description, topics } = await find(lang, props)
    const t = translate(lang)
    const { details } = content(lang)
    return (
      <Page title={label[lang]} description={<>{description[lang]} {topics.length} {t('topik.', 'topics.')}</>}>
        <JsonLd
          data={{
            '@graph': [
              {
                '@type': 'CollectionPage',
                name: label[lang],
                description: description[lang],
                inLanguage: lang,
                mainEntity: {
                  '@type': 'ItemList',
                  numberOfItems: topics.length,
                  itemListElement: topics.map((topic, i) => ({ '@type': 'ListItem', position: i + 1, name: topicTitle(topic, lang), url: absolute(lang, `/docs/${topic.slug}`) })),
                },
              },
              breadcrumbs(lang, [[site.name, '/'], [label[lang], `/kategori/${id}`]]),
            ],
          }}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const { summary } = details.get(topic.slug)!
            return <TopicCard key={topic.slug} topic={topic} summary={summary} note={summary} />
          })}
        </div>
        <nav aria-label={t('Kategori lain', 'Other categories')} className="mt-16">
          <h2 className="mb-3 text-lg font-semibold tracking-tight">{t('Kategori lain', 'Other categories')}</h2>
          <div className="flex flex-wrap gap-2">
            {topicsByCategory
              .filter((c) => c.id !== id)
              .map((c) => (
                <Link key={c.id} to={`/kategori/${c.id}`} className={buttonClass('secondary', 'sm')}>
                  {c.label[lang]}
                </Link>
              ))}
          </div>
        </nav>
      </Page>
    )
  },
})

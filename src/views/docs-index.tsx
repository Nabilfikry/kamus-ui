import { DocsShell } from '@/components/docs-shell'
import { Link } from '@/components/link'
import { content } from '@/lib/content'
import { translate, type Lang } from '@/lib/lang'
import { topics, topicsByCategory, topicTitle } from '@/lib/registry'
import { pageMeta } from '@/lib/seo'

export const docsIndexRoute = (lang: Lang) => ({
  metadata: pageMeta(lang, '/docs', {
    title: translate(lang)('Dokumentasi komponen, animasi, dan pola UI', 'Docs for UI components, animations, and patterns'),
    description: translate(lang)(
      `Daftar ${topics.length} komponen, animasi, chart, gaya visual, dan prinsip UX beserta artinya. Tiap topik punya contoh, kode, dan kapan memakainya.`,
      `A list of ${topics.length} components, animations, charts, visual styles, and UX principles with their meaning. Each topic has examples, code, and when to use it.`,
    ),
  }),
  Page: () => <DocsIndex lang={lang} />,
})

function DocsIndex({ lang }: { lang: Lang }) {
  const t = translate(lang)
  const { details } = content(lang)
  return (
    <DocsShell>
      <div className="max-w-3xl py-10">
        <h1 className="text-3xl font-semibold tracking-tight">{t('Dokumentasi', 'Docs')}</h1>
        <p className="mt-2 text-muted-foreground">
          {t(
            'Semua topik beserta definisi singkatnya. Buka salah satu untuk melihat demo, kode, dan kapan memakainya.',
            'Every topic with a short definition. Open one to see its demo, code, and when to use it.',
          )}
        </p>
        {topicsByCategory.map((category) => (
          <section key={category.id} className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">
              <Link to={`/kategori/${category.id}`} className="hover:text-link">
                {category.label[lang]}
              </Link>
            </h2>
            <ul className="mt-3">
              {category.topics.map((topic) => (
                <li key={topic.slug} className="border-t">
                  <Link to={`/docs/${topic.slug}`} prefetch={false} className="group grid gap-x-6 py-3 sm:grid-cols-[12rem_1fr]">
                    <span className="font-medium group-hover:text-link">{topicTitle(topic, lang)}</span>
                    <span className="text-sm leading-6 text-muted-foreground">{details.get(topic.slug)!.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsShell>
  )
}

import { Link } from 'react-router'
import texts from 'virtual:content/texts'
import { DocsShell } from '@/components/docs-shell'
import { topicsByCategory } from '@/lib/registry'
import { site } from '@/lib/site'

const summaries = new Map(texts.map((t) => [t.slug, t.summary]))

export function DocsIndex() {
  return (
    <DocsShell>
      <title>{`Dokumentasi · ${site.name}`}</title>
      <div className="max-w-3xl py-10">
        <h1 className="text-3xl font-semibold tracking-tight">Dokumentasi</h1>
        <p className="mt-2 text-muted-foreground">
          Semua topik beserta definisi singkatnya. Buka salah satu untuk melihat demo, kode, dan kapan memakainya.
        </p>
        {topicsByCategory.map((category) => (
          <section key={category.id} className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">{category.label}</h2>
            <ul className="mt-3">
              {category.topics.map((topic) => (
                <li key={topic.slug} className="border-t">
                  <Link to={`/docs/${topic.slug}`} className="group grid gap-x-6 py-3 sm:grid-cols-[12rem_1fr]">
                    <span className="font-medium group-hover:text-link">{topic.title}</span>
                    <span className="text-sm leading-6 text-muted-foreground">{summaries.get(topic.slug)}</span>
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

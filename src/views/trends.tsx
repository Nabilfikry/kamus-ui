import type { Metadata } from 'next'
import { ExternalLink } from 'lucide-react'
import { Link } from '@/components/link'
import { Page } from '@/components/page'
import { buttonClass } from '@/lib/button-class'
import { content } from '@/lib/content'
import { translate, type Lang } from '@/lib/lang'
import { findTopic, topicTitle } from '@/lib/registry'
import { pageMeta } from '@/lib/seo'
import { trendStatuses } from '@/lib/topic'

export const trendsRoute = (lang: Lang) => {
  const t = translate(lang)
  return {
    metadata: pageMeta(lang, '/tren', {
      title: t('Tren gaya desain UI: yang naik, mapan, dan mereda', 'UI design style trends: rising, established, and fading'),
      description: t('Daftar tren gaya visual UI dan web beserta contoh yang bisa dicoba. Diperbarui saat tren baru muncul.', 'UI and web visual style trends with live examples. Updated as new trends appear.'),
    }) satisfies Metadata,
    Page: () => <Trends lang={lang} />,
  }
}

function Trends({ lang }: { lang: Lang }) {
  const t = translate(lang)
  const { trends, trendsUpdated } = content(lang)
  const date = trendsUpdated && new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(trendsUpdated))
  return (
    <Page
      narrow
      title={t('Tren desain', 'Design trends')}
      description={
        <>
          {t('Gaya visual yang sedang naik, sudah mapan, dan mulai mereda. Ini rangkuman pilihan, bukan ramalan pasti.', 'Visual styles that are rising, established, or fading. A curated summary, not a certain forecast.')}
          {date && ` ${t('Diperbarui', 'Updated')} ${date}.`}
        </>
      }
    >
      {trendStatuses.map((status) => {
        const list = trends.filter((trend) => trend.status === status.id)
        if (!list.length) return null
        return (
          <section key={status.id} className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{status.label[lang]}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {list.map((trend) => (
                <li key={trend.name} className="rounded-2xl border bg-card p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-medium">{lang === 'en' ? (trend.nameEn ?? trend.name) : trend.name}</h3>
                    {trend.since && <span className="text-xs text-muted-foreground">{t('sejak', 'since')} {trend.since}</span>}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{lang === 'en' ? trend.summaryEn : trend.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {trend.topics?.map((slug) => (
                      <Link key={slug} to={`/docs/${slug}`} className={buttonClass('secondary', 'sm')}>
                        {topicTitle(findTopic(slug)!, lang)}
                      </Link>
                    ))}
                    {trend.ref && (
                      <a href={trend.ref} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-link">
                        {t('Rujukan', 'Source')} <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </Page>
  )
}

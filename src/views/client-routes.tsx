import type { Metadata } from 'next'
import { content, demoSource } from '@/lib/content'
import { translate, type Lang } from '@/lib/lang'
import { findTopic, playgroundTopics, topics, topicTitle } from '@/lib/registry'
import { absolute, JsonLd, pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'
import { Gallery } from './gallery'
import { Glossary } from './glossary'
import { Home } from './home'
import { Playground } from './playground'
import { Preview } from './preview'
import { Prompts } from './prompts'
import { Sounds } from './sounds'
import { Sources } from './sources'

type Props = { params: Promise<{ slug: string }> }

export const homeRoute = (lang: Lang) => {
  const t = translate(lang)
  const description = t(
    `Lupa nama komponen, animasi, atau chart? Cari lewat ciri-cirinya. ${topics.length} topik UI/UX dan frontend dengan contoh, kode React, dan prompt AI.`,
    `Forgot the name of a component, animation, or chart? Describe it and find it. ${topics.length} UI/UX and frontend topics with examples, React code, and AI prompts.`,
  )
  return {
    metadata: pageMeta(lang, '/', { bare: true, title: t('Kamus UI: kamus komponen, animasi, dan istilah UI/UX', 'Kamus UI: dictionary of UI components, animations, and terms'), description }),
    Page: () => (
      <>
        <JsonLd data={{ '@type': 'WebSite', name: site.name, url: absolute(lang, '/'), description, inLanguage: lang, publisher: { '@type': 'Organization', name: 'navysaas' }, sameAs: site.repo }} />
        <Home />
      </>
    ),
  }
}

export const galleryRoute = (lang: Lang) => {
  const t = translate(lang)
  return {
    metadata: pageMeta(lang, '/galeri', {
      title: t('Galeri contoh UI yang bergerak', 'Gallery of live UI examples'),
      description: t('Cari komponen dan animasi lewat ciri-cirinya: kapan terjadi, pada apa, dan seperti apa. Semua contoh berjalan langsung di halaman.', 'Find components and animations by their traits: when they happen, on what, and what they do. Every example runs right on the page.'),
    }),
    Page: () => <Gallery />,
  }
}

export const glossaryRoute = (lang: Lang) => {
  const t = translate(lang)
  const { terms } = content(lang)
  return {
    metadata: pageMeta(lang, '/istilah', {
      title: t('Istilah frontend dan UI/UX dari A sampai Z', 'Frontend and UI/UX glossary from A to Z'),
      description: t(`Arti ${terms.length} istilah CSS, JavaScript, React, performa, riset UX, tipografi, dan design system. Dijelaskan singkat dalam bahasa Indonesia.`, `The meaning of ${terms.length} terms in CSS, JavaScript, React, performance, UX research, typography, and design systems. Short, plain explanations.`),
    }),
    Page: () => <Glossary />,
  }
}

export const sourcesRoute = (lang: Lang) => {
  const t = translate(lang)
  const count = content(lang).sources.length
  return {
    metadata: pageMeta(lang, '/sumber', {
      title: t(`${count} sumber UI: library, ikon, font, dan inspirasi`, `${count} UI resources: libraries, icons, fonts, and inspiration`),
      description: t('Kumpulan library komponen, animasi, ikon, font, inspirasi desain, dan registry shadcn/ui. Bisa disaring menurut framework dan harga.', 'A collection of component libraries, animation tools, icons, fonts, design inspiration, and shadcn/ui registries. Filter by framework and price.'),
    }),
    Page: () => <Sources />,
  }
}

export const promptsRoute = (lang: Lang) => {
  const t = translate(lang)
  return {
    metadata: pageMeta(lang, '/prompt', {
      title: t('Template prompt AI untuk UI dan frontend', 'AI prompt templates for UI and frontend'),
      description: t('Prompt siap salin untuk membuat landing page, dashboard, dan komponen, audit aksesibilitas, kritik desain, dan perbaikan performa.', 'Ready-to-copy prompts for landing pages, dashboards, components, accessibility audits, design critiques, and performance fixes.'),
    }),
    Page: () => <Prompts />,
  }
}

export const soundsRoute = (lang: Lang) => {
  const t = translate(lang)
  return {
    metadata: pageMeta(lang, '/suara', {
      title: t('Efek suara UI gratis: klik, geser, notifikasi', 'Free UI sound effects: click, swipe, notification'),
      description: t('Efek suara untuk interaksi antarmuka. Putar, unduh sebagai WAV, atau salin prompt dan kode Web Audio-nya.', 'Sound effects for interface interactions. Play them, download as WAV, or copy the prompt and Web Audio code.'),
    }),
    Page: () => <Sounds />,
  }
}

export const playgroundRoute = (lang: Lang) => ({
  generateStaticParams: () => playgroundTopics.map(({ slug }) => ({ slug })),
  async generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const title = topicTitle(findTopic(slug)!, lang)
    // Isinya sama dengan halaman topik, jadi halaman topiklah yang diajukan ke mesin pencari.
    return pageMeta(lang, `/playground/${slug}`, {
      canonical: `/docs/${slug}`,
      title: `Playground ${title}`,
      description: translate(lang)(`Ubah nilai ${title}, lihat hasilnya langsung, lalu salin kodenya.`, `Change the settings of ${title}, see the result live, then copy the code.`),
    })
  },
  Page: async ({ params }: Props) => {
    const { slug } = await params
    const topic = findTopic(slug)!
    const { summary, aliases, use, avoid, a11y } = content(lang).details.get(slug)!
    return <Playground topic={topic} source={demoSource(lang, topic)} detail={{ title: topicTitle(topic, lang), summary, aliases, use, avoid, a11y }} />
  },
})

export const previewRoute = {
  generateStaticParams: () => topics.filter((t) => t.hasDemo).map(({ slug }) => ({ slug })),
  Page: async ({ params }: Props) => <Preview slug={(await params).slug} />,
}

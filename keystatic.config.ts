/**
 * Panel admin konten di /keystatic. Berkas yang ditulisnya sama dengan yang dibaca `src/lib/read-content.ts`,
 * jadi isi tetap bisa diubah langsung di editor. Kolom baru di konten harus ditambahkan juga di sini.
 */
import { collection, config, fields, singleton } from '@keystatic/core'
import { allTags, categories, fields as termFields, sourceKinds, trendStatuses } from './src/lib/topic'

const required = { validation: { isRequired: true } }
const text = (label: string) => fields.text({ label })
const long = (label: string) => fields.text({ label, multiline: true })
const list = (label: string) => fields.array(fields.text({ label }), { label, itemLabel: (p) => p.value })
const paragraphs = 'Cara kerja (pisahkan paragraf dengan baris kosong)'

const topicSchema = {
  title: fields.slug({ name: { label: 'Judul' } }),
  summary: fields.text({ label: 'Ringkasan', ...required }),
  aliases: list('Nama lain'),
  keywords: list('Kata kunci pencarian'),
  tags: fields.multiselect({ label: 'Label ciri', options: allTags.map((t) => ({ label: t, value: t })) }),
  use: list('Cocok untuk'),
  avoid: list('Hindari ketika'),
  a11y: list('Aksesibilitas'),
  libraries: list('Library'),
  related: list('Topik terkait (slug)'),
  refs: fields.array(fields.object({ label: text('Judul'), url: fields.url({ label: 'Alamat' }) }), { label: 'Referensi', itemLabel: (p) => p.fields.label.value }),
  full: fields.checkbox({ label: 'Demo mengisi seluruh area' }),
  en: fields.object(
    {
      title: text('Title (kosongkan bila sama)'),
      summary: fields.text({ label: 'Summary', ...required }),
      aliases: list('Aliases'),
      keywords: list('Keywords'),
      use: list('Good for (jumlah harus sama)'),
      avoid: list('Avoid when (jumlah harus sama)'),
      a11y: list('Accessibility (jumlah harus sama)'),
      body: long('How it works'),
    },
    { label: 'English' },
  ),
  body: fields.mdx({ label: paragraphs, extension: 'mdx' }),
}

const topics = Object.fromEntries(
  categories.map((c) => [
    c.id,
    collection({ label: c.label.id, slugField: 'title', path: `src/content/${c.id}/*/`, format: { contentField: 'body' }, columns: ['title'], schema: topicSchema }),
  ]),
)

const terms = Object.fromEntries(
  termFields.map((f) => [
    `istilah-${f.id}`,
    singleton({
      label: `Istilah: ${f.label.id}`,
      path: `src/content/istilah/${f.id}`,
      format: { data: 'yaml' },
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: 'Istilah', ...required }),
            aliases: list('Nama lain'),
            definition: fields.text({ label: 'Arti', multiline: true, validation: { length: { min: 1, max: 259 } } }),
            url: fields.url({ label: 'Rujukan' }),
            homonym: fields.checkbox({ label: 'Punya arti lain di bidang berbeda' }),
            replacedBy: text('Sudah digantikan oleh'),
            en: fields.object({ definition: fields.text({ label: 'Definition', multiline: true, ...required }), aliases: list('Aliases'), replacedBy: text('Replaced by') }, { label: 'English' }),
          }),
          { label: 'Istilah', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
  ]),
)

const sources = Object.fromEntries(
  sourceKinds.map((k) => [
    `sumber-${k.id}`,
    singleton({
      label: `Sumber: ${k.label.id}`,
      path: `src/content/sumber/${k.id}`,
      format: { data: 'yaml' },
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: 'Nama', ...required }),
            url: fields.url({ label: 'Alamat (https)', ...required }),
            stack: list('Framework'),
            description: fields.text({ label: 'Keterangan', ...required }),
            descriptionEn: fields.text({ label: 'Description', ...required }),
            access: fields.multiselect({ label: 'Akses', options: ['open-source', 'gratis', 'berbayar'].map((v) => ({ label: v, value: v })) }),
          }),
          { label: 'Sumber', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
  ]),
)

const trends = singleton({
  label: 'Tren desain',
  path: 'src/content/tren',
  format: { data: 'yaml' },
  schema: {
    updated: fields.date({ label: 'Terakhir diperbarui', defaultValue: { kind: 'today' } }),
    items: fields.array(
      fields.object({
        name: fields.text({ label: 'Nama tren', ...required }),
        nameEn: text('Name'),
        status: fields.select({ label: 'Status', options: trendStatuses.map((s) => ({ label: s.label.id, value: s.id })), defaultValue: 'naik' }),
        since: text('Sejak (tahun)'),
        summary: fields.text({ label: 'Penjelasan', multiline: true, ...required }),
        summaryEn: fields.text({ label: 'Summary', multiline: true, ...required }),
        topics: list('Slug topik terkait'),
        ref: fields.url({ label: 'Rujukan' }),
      }),
      { label: 'Tren', itemLabel: (p) => p.fields.name.value },
    ),
  },
})

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Kamus UI' },
    navigation: {
      Tren: ['tren'],
      Topik: Object.keys(topics),
      Istilah: Object.keys(terms),
      Sumber: Object.keys(sources),
    },
  },
  collections: topics,
  singletons: { tren: trends, ...terms, ...sources },
})

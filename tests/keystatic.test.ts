import { createReader } from '@keystatic/core/reader'
import { describe, expect, it } from 'vitest'
import { topics } from '@/lib/registry'
import config from '../keystatic.config'

const reader = createReader(process.cwd(), config)

// Panel admin menolak berkas yang tidak sesuai skemanya, jadi semua isi harus terbaca.
describe('panel admin', () => {
  it('membaca semua topik', { timeout: 60_000 }, async () => {
    const all = await Promise.all(Object.values(reader.collections).map((c: any) => c.all({ resolveLinkedFiles: true })))
    expect(all.flat()).toHaveLength(topics.length)
  })
  it.each(Object.keys(config.singletons!))('membaca %s', async (name) => {
    expect(await (reader.singletons as any)[name].readOrThrow()).toBeTruthy()
  })
})

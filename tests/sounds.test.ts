import { transformWithOxc } from 'vite'
import { describe, expect, test } from 'vitest'
import topics from 'virtual:content/topics'
import { findSound, lengthOf, soundCode, soundPrompt, sounds, toWav, tune } from '@/lib/sounds'
import { soundsOf, suggestedSounds } from '@/lib/topic-sounds'

describe('efek suara', () => {
  test('setiap resep pendek, unik, dan berada di rentang yang terdengar', () => {
    expect(new Set(sounds.map((s) => s.id)).size).toBe(sounds.length)
    for (const sound of sounds) {
      expect(lengthOf(sound.layers), sound.id).toBeLessThanOrEqual(0.8)
      for (const { from, to = from, length, attack = 0.003 } of sound.layers) {
        expect(Math.min(from, to), sound.id).toBeGreaterThanOrEqual(40)
        expect(Math.max(from, to), sound.id).toBeLessThan(12000)
        expect(attack, sound.id).toBeLessThan(length)
      }
    }
  })

  test('semua topik memakai suara yang ada', () => {
    for (const topic of topics) {
      for (const id of Object.values(soundsOf(topic))) expect(findSound(id), `${topic.slug}: ${id}`).toBeDefined()
      expect(suggestedSounds(topic).length, topic.slug).toBeGreaterThan(0)
    }
  })

  test('nada dan panjang bisa diubah', () => {
    const [layer] = tune([{ wave: 'sine', from: 400, to: 800, at: 0.1, length: 0.2 }], { pitch: 2, stretch: 0.5 })
    expect(layer).toMatchObject({ from: 800, to: 1600, at: 0.05, length: 0.1 })
  })

  test('WAV punya kepala file dan panjang yang benar', async () => {
    const blob = toWav(new Float32Array([0, 1, -1]), 44100)
    const bytes = new DataView(await blob.arrayBuffer())
    expect(blob.size).toBe(50)
    expect(String.fromCharCode(...new Uint8Array(await blob.slice(0, 4).arrayBuffer()))).toBe('RIFF')
    expect(bytes.getUint32(24, true)).toBe(44100)
    expect([bytes.getInt16(44, true), bytes.getInt16(46, true), bytes.getInt16(48, true)]).toEqual([0, 32767, -32767])
  })

  test('kode yang disalin sah dan prompt menyebut durasinya', async () => {
    for (const sound of sounds) {
      const { code } = await transformWithOxc(soundCode(sound), 'suara.ts')
      expect(code, sound.id).toContain('scheduleLayers(context')
      expect(soundPrompt(sound)).toMatch(/about \d\.\d\d seconds/)
    }
  })
})

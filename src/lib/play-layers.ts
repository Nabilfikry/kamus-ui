/** Satu lapisan suara: nada atau desis yang bergerak dari satu frekuensi ke frekuensi lain. */
export type Layer = {
  wave: 'sine' | 'triangle' | 'square' | 'sawtooth' | 'noise'
  /** Frekuensi awal dalam Hz. Untuk noise, ini frekuensi tengah filternya. */
  from: number
  to?: number
  /** Mulai pada detik ke berapa. */
  at?: number
  /** Lamanya dalam detik. */
  length: number
  gain?: number
  /** Lama naik ke volume penuh, dalam detik. */
  attack?: number
  /** Ketajaman filter noise. Makin besar makin bernada. */
  q?: number
}

/** Menjadwalkan semua lapisan ke sebuah AudioContext memakai Web Audio API. */
export function scheduleLayers(ctx: BaseAudioContext, layers: Layer[], output: AudioNode = ctx.destination) {
  for (const { wave, from, to = from, at = 0, length, gain = 0.5, attack = 0.003, q = 1 } of layers) {
    const start = ctx.currentTime + at
    const end = start + length
    const volume = ctx.createGain()
    volume.gain.setValueAtTime(0.0001, start)
    volume.gain.exponentialRampToValueAtTime(gain, start + attack)
    volume.gain.exponentialRampToValueAtTime(gain * 0.04, end - length * 0.08)
    volume.gain.linearRampToValueAtTime(0, end)
    volume.connect(output)

    if (wave === 'noise') {
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate)
      const samples = buffer.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      const source = ctx.createBufferSource()
      const filter = ctx.createBiquadFilter()
      source.buffer = buffer
      filter.type = 'bandpass'
      filter.Q.value = q
      filter.frequency.setValueAtTime(from, start)
      filter.frequency.exponentialRampToValueAtTime(to, end)
      source.connect(filter).connect(volume)
      source.start(start)
    } else {
      const source = ctx.createOscillator()
      source.type = wave
      source.frequency.setValueAtTime(from, start)
      source.frequency.exponentialRampToValueAtTime(to, end)
      source.connect(volume)
      source.start(start)
      source.stop(end)
    }
  }
}

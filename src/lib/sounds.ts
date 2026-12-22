import source from './play-layers.ts?raw'
import { scheduleLayers, type Layer } from './play-layers'

export const soundGroups = ['Sentuhan', 'Sakelar', 'Gerakan', 'Navigasi', 'Ketikan', 'Status', 'Nilai', 'Suasana'] as const
export type SoundGroup = (typeof soundGroups)[number]
export type Sound = {
  id: string
  name: string
  group: SoundGroup
  /** Interaksi yang cocok memakai suara ini. */
  use: string
  /** Gambaran suara dalam bahasa Inggris, karena generator audio paling paham bahasa itu. */
  prompt: string
  layers: Layer[]
}

type Wave = Layer['wave']
type Rest = Partial<Omit<Layer, 'wave' | 'from' | 'to' | 'length'>>
const l = (wave: Wave, from: number, to: number, length: number, rest: Rest = {}): Layer => ({ wave, from, to, length, ...rest })
const s = (id: string, name: string, group: SoundGroup, use: string, prompt: string, ...layers: Layer[]): Sound => ({ id, name, group, use, prompt, layers })
/** Deretan nada dengan jarak waktu tetap. */
const notes = (wave: Wave, list: number[], gap: number, length: number, gain = 0.4) => list.map((hz, i) => l(wave, hz, hz, length, { at: i * gap, gain }))

export const sounds: Sound[] = [
  s('klik-lembut', 'Klik lembut', 'Sentuhan', 'Tombol biasa', 'soft short UI button click, rounded, warm, minimal', l('sine', 620, 320, 0.06), l('noise', 2400, 1800, 0.018, { gain: 0.16 })),
  s('klik-mekanis', 'Klik mekanis', 'Sentuhan', 'Tombol penting atau bergaya fisik', 'crisp mechanical switch click with a tiny metallic tail', l('noise', 3600, 2600, 0.016, { gain: 0.6, q: 2 }), l('square', 210, 120, 0.03, { gain: 0.16 }), l('noise', 5200, 4200, 0.014, { at: 0.045, gain: 0.3, q: 3 })),
  s('ketuk-kayu', 'Ketuk kayu', 'Sentuhan', 'Kartu, ubin, dan mainan', 'single hollow wooden knock, dry, close microphone', l('sine', 420, 300, 0.09), l('triangle', 860, 700, 0.04, { gain: 0.24 }), l('noise', 1200, 900, 0.012, { gain: 0.3 })),
  s('pop', 'Pop', 'Sentuhan', 'Lencana, reaksi, dan benda yang muncul', 'cute short bubble pop, bright and playful', l('sine', 380, 980, 0.07)),
  s('gelembung', 'Gelembung', 'Sentuhan', 'Menu cair dan pesan baru', 'small water bubble rising, soft and round', l('sine', 260, 760, 0.12, { gain: 0.45 }), l('sine', 420, 1150, 0.09, { at: 0.07, gain: 0.22 })),
  s('sentuh', 'Sentuh', 'Sentuhan', 'Hover di atas tombol atau menu', 'barely audible soft tick for hover state', l('sine', 1250, 1050, 0.028, { gain: 0.2 })),
  s('ambil', 'Ambil', 'Sentuhan', 'Mulai menyeret benda', 'quick light pick-up sound, slightly rising', l('sine', 280, 470, 0.06, { gain: 0.4 }), l('noise', 1600, 2600, 0.03, { gain: 0.12 })),
  s('letakkan', 'Letakkan', 'Sentuhan', 'Melepas benda ke tempatnya', 'soft low thud of placing a small object on felt', l('sine', 230, 95, 0.11, { gain: 0.6 }), l('noise', 700, 350, 0.035, { gain: 0.2 })),
  s('tahan', 'Tahan', 'Sentuhan', 'Tekan lama', 'rising tension hum while holding a button, short', l('triangle', 170, 420, 0.42, { gain: 0.28, attack: 0.08 })),

  s('nyala', 'Nyala', 'Sakelar', 'Sakelar diaktifkan', 'toggle switch on, two quick rising soft tones', l('sine', 520, 520, 0.05), l('sine', 780, 780, 0.08, { at: 0.05 })),
  s('mati', 'Mati', 'Sakelar', 'Sakelar dimatikan', 'toggle switch off, two quick falling soft tones', l('sine', 620, 620, 0.05), l('sine', 410, 410, 0.08, { at: 0.05 })),
  s('centang', 'Centang', 'Sakelar', 'Checkbox dipilih', 'light pen-like tick, satisfying check mark', l('noise', 2800, 4200, 0.03, { gain: 0.22 }), l('sine', 880, 1180, 0.07, { at: 0.022, gain: 0.4 })),
  s('hapus-centang', 'Hapus centang', 'Sakelar', 'Checkbox dilepas', 'soft uncheck, short falling tick', l('sine', 900, 560, 0.06, { gain: 0.36 })),
  s('kunci', 'Kunci', 'Sakelar', 'Mengunci atau mengamankan', 'small padlock closing, metallic double click', l('noise', 2200, 1800, 0.02, { gain: 0.5, q: 4 }), l('noise', 3400, 2400, 0.03, { at: 0.075, gain: 0.7, q: 5 }), l('sine', 180, 120, 0.06, { at: 0.075, gain: 0.35 })),
  s('buka-kunci', 'Buka kunci', 'Sakelar', 'Membuka fitur atau akses', 'small padlock opening followed by a bright note', l('noise', 3200, 3800, 0.025, { gain: 0.5, q: 5 }), l('sine', 660, 990, 0.14, { at: 0.06, gain: 0.35 })),

  s('desir', 'Desir', 'Gerakan', 'Kartu atau panel bergeser cepat', 'quick airy swoosh, light, left to right', l('noise', 700, 3200, 0.16, { gain: 0.55, attack: 0.05, q: 0.8 })),
  s('desir-panjang', 'Desir panjang', 'Gerakan', 'Pergantian halaman dan layar penuh', 'long smooth cinematic whoosh, airy, no impact', l('noise', 300, 2400, 0.5, { gain: 0.6, attack: 0.2, q: 0.7 }), l('sine', 90, 170, 0.45, { gain: 0.18, attack: 0.18 })),
  s('lempar', 'Lempar', 'Gerakan', 'Kartu digeser untuk dibuang', 'fast card throw, sharp whip-like air', l('noise', 1400, 5200, 0.11, { gain: 0.6, attack: 0.02, q: 1.4 })),
  s('kertas', 'Kertas', 'Gerakan', 'Membalik halaman atau kartu', 'single paper page turn, crisp and close', l('noise', 2600, 5200, 0.09, { gain: 0.4, attack: 0.03 }), l('noise', 4200, 1900, 0.13, { at: 0.07, gain: 0.5, attack: 0.02 })),
  s('pegas', 'Pegas', 'Gerakan', 'Animasi membal', 'small elastic spring boing, playful, short', l('sine', 240, 520, 0.07, { gain: 0.45 }), l('sine', 520, 300, 0.08, { at: 0.07, gain: 0.35 }), l('sine', 300, 410, 0.09, { at: 0.15, gain: 0.22 })),
  s('magnet', 'Magnet', 'Gerakan', 'Benda menempel ke posisi', 'magnetic snap, tight and satisfying', l('sine', 340, 900, 0.035, { gain: 0.3 }), l('noise', 2600, 1400, 0.022, { at: 0.034, gain: 0.7, q: 2 }), l('sine', 190, 130, 0.06, { at: 0.034, gain: 0.45 })),
  s('karet', 'Karet', 'Gerakan', 'Menarik melewati batas', 'rubber band stretch, soft and low', l('triangle', 150, 330, 0.2, { gain: 0.32, attack: 0.05 })),
  s('jatuh', 'Jatuh', 'Gerakan', 'Benda jatuh dan mendarat', 'object falling then landing with a soft thump', l('sine', 820, 210, 0.2, { gain: 0.24 }), l('sine', 140, 60, 0.16, { at: 0.2, gain: 0.7 }), l('noise', 500, 240, 0.05, { at: 0.2, gain: 0.3 })),

  s('buka', 'Buka', 'Navigasi', 'Menu, dialog, dan accordion dibuka', 'panel opening, gentle rising air with a soft note', l('sine', 330, 560, 0.11, { gain: 0.38 }), l('noise', 800, 2200, 0.1, { gain: 0.2, attack: 0.03 })),
  s('tutup', 'Tutup', 'Navigasi', 'Menu, dialog, dan accordion ditutup', 'panel closing, gentle falling air with a soft note', l('sine', 540, 300, 0.1, { gain: 0.36 }), l('noise', 2000, 700, 0.09, { gain: 0.18, attack: 0.02 })),
  s('pindah', 'Pindah', 'Navigasi', 'Berganti tab atau pilihan', 'small neutral selection tick, slightly tonal', l('triangle', 720, 760, 0.045, { gain: 0.4 }), l('noise', 3000, 2600, 0.01, { gain: 0.14 })),
  s('kembali', 'Kembali', 'Navigasi', 'Kembali ke layar sebelumnya', 'short backwards swipe with a falling tone', l('noise', 2600, 800, 0.12, { gain: 0.34, attack: 0.02 }), l('sine', 600, 420, 0.09, { gain: 0.26 })),
  s('gulir', 'Gulir', 'Navigasi', 'Tanda setiap bagian saat menggulir', 'very quiet scroll wheel detent tick', l('noise', 2100, 1700, 0.012, { gain: 0.4, q: 2 }), l('sine', 480, 420, 0.02, { gain: 0.16 })),

  s('ketik', 'Ketik', 'Ketikan', 'Mengetik huruf', 'single soft keyboard key press, muted, laptop', l('noise', 1900, 1300, 0.02, { gain: 0.5, q: 1.2 }), l('sine', 240, 170, 0.025, { gain: 0.26 })),
  s('hapus', 'Hapus huruf', 'Ketikan', 'Menekan Backspace', 'soft backspace key press, slightly lower', l('noise', 1200, 800, 0.028, { gain: 0.5, q: 1.2 }), l('sine', 190, 120, 0.035, { gain: 0.3 })),
  s('enter', 'Enter', 'Ketikan', 'Mengirim dengan tombol Enter', 'enter key press, deeper, two-stage', l('noise', 1500, 900, 0.03, { gain: 0.55 }), l('sine', 210, 130, 0.05, { gain: 0.4 }), l('noise', 2300, 1700, 0.014, { at: 0.06, gain: 0.28 })),
  s('kirim', 'Kirim pesan', 'Ketikan', 'Pesan terkirim', 'message sent, quick upward swoosh with a light tone', l('noise', 900, 3800, 0.14, { gain: 0.34, attack: 0.04 }), l('sine', 440, 920, 0.13, { gain: 0.34, attack: 0.02 })),
  s('terima', 'Pesan masuk', 'Ketikan', 'Pesan baru diterima', 'friendly incoming message, two soft marimba notes', l('sine', 587, 587, 0.16), l('triangle', 1174, 1174, 0.08, { gain: 0.12 }), l('sine', 784, 784, 0.22, { at: 0.1 })),

  s('berhasil', 'Berhasil', 'Status', 'Tindakan selesai tanpa masalah', 'success chime, three quick ascending bell notes, major chord', ...notes('sine', [523, 659, 784], 0.075, 0.28), ...notes('triangle', [1046, 1318, 1568], 0.075, 0.12, 0.09)),
  s('gagal', 'Gagal', 'Status', 'Tindakan ditolak atau error', 'gentle error, two low falling tones, not harsh', l('triangle', 260, 240, 0.12, { gain: 0.5 }), l('triangle', 185, 165, 0.2, { at: 0.11, gain: 0.5 })),
  s('peringatan', 'Peringatan', 'Status', 'Perlu perhatian sebelum lanjut', 'attention alert, two equal mid tones, calm but clear', l('triangle', 494, 494, 0.12, { gain: 0.45 }), l('triangle', 494, 494, 0.18, { at: 0.16, gain: 0.45 })),
  s('notifikasi', 'Notifikasi', 'Status', 'Pemberitahuan muncul', 'modern notification, glassy two-note bell, airy', ...notes('sine', [880, 1175], 0.09, 0.38, 0.36), l('sine', 2350, 2350, 0.2, { at: 0.09, gain: 0.06 })),
  s('meriah', 'Perayaan', 'Status', 'Pencapaian besar dan confetti', 'celebration, sparkling ascending arpeggio with shimmer', ...notes('triangle', [523, 659, 784, 1046, 1318], 0.065, 0.34, 0.3), l('noise', 5200, 8200, 0.4, { at: 0.3, gain: 0.14, attack: 0.05 })),
  s('koin', 'Koin', 'Status', 'Poin, hadiah, dan pembayaran', 'retro coin pickup, two bright square notes', l('square', 988, 988, 0.06, { gain: 0.2 }), l('square', 1319, 1319, 0.26, { at: 0.06, gain: 0.2 })),
  s('memuat', 'Memuat', 'Status', 'Proses dimulai atau berjalan', 'subtle processing pulse, three soft even blips', ...notes('sine', [440, 440, 440], 0.13, 0.09, 0.26)),
  s('buang', 'Buang', 'Status', 'Menghapus file atau baris', 'crumpled paper dropped in a bin, short', l('noise', 3200, 1500, 0.07, { gain: 0.45 }), l('noise', 2400, 700, 0.12, { at: 0.06, gain: 0.5 }), l('sine', 150, 80, 0.1, { at: 0.14, gain: 0.35 })),

  s('tik', 'Tik nilai', 'Nilai', 'Setiap langkah slider atau roda', 'tiny precise tick, like a dial detent', l('sine', 1500, 1300, 0.014, { gain: 0.4 }), l('noise', 3800, 3200, 0.008, { gain: 0.24, q: 2 })),
  s('naik', 'Nilai naik', 'Nilai', 'Menambah jumlah', 'short plus blip, rising', l('sine', 560, 760, 0.055, { gain: 0.42 })),
  s('turun', 'Nilai turun', 'Nilai', 'Mengurangi jumlah', 'short minus blip, falling', l('sine', 620, 430, 0.055, { gain: 0.42 })),
  s('data', 'Titik data', 'Nilai', 'Menyentuh titik atau batang chart', 'soft glassy data point blip', l('sine', 1046, 1046, 0.07, { gain: 0.26 }), l('sine', 2093, 2093, 0.03, { gain: 0.07 })),

  s('kilau', 'Kilau', 'Suasana', 'Efek berkilau dan menyala', 'magical shimmer, fast high bell sparkles', ...notes('sine', [1568, 2093, 2637, 3136], 0.045, 0.2, 0.17)),
  s('tetes', 'Tetes air', 'Suasana', 'Riak dan efek cair', 'single water drop in a quiet room', l('sine', 900, 420, 0.035, { gain: 0.3 }), l('sine', 520, 1450, 0.075, { at: 0.035, gain: 0.42 })),
  s('gangguan', 'Gangguan', 'Suasana', 'Efek glitch', 'digital glitch burst, short, bit-crushed', ...[180, 940, 310, 1700, 240].map((hz, i) => l('square', hz, hz * 0.8, 0.028, { at: i * 0.032, gain: 0.15 })), l('noise', 3000, 900, 0.12, { gain: 0.2 })),
  s('laser', 'Laser', 'Suasana', 'Garis cahaya dan sinar', 'soft sci-fi beam sweep, smooth, not aggressive', l('sawtooth', 1400, 180, 0.2, { gain: 0.14 }), l('sine', 1400, 180, 0.2, { gain: 0.24 })),
  s('dengung', 'Dengung ruang', 'Suasana', 'Benda 3D berputar atau kamera bergerak', 'deep spacious low hum swell, cinematic, soft', l('sine', 70, 118, 0.55, { gain: 0.6, attack: 0.2 }), l('triangle', 141, 236, 0.5, { gain: 0.14, attack: 0.2 }), l('noise', 260, 900, 0.5, { gain: 0.2, attack: 0.22 })),
  s('kamera', 'Kamera', 'Suasana', 'Mengambil gambar atau tangkapan layar', 'camera shutter, two crisp mechanical clicks', l('noise', 3000, 2200, 0.025, { gain: 0.7 }), l('noise', 1800, 2800, 0.035, { at: 0.07, gain: 0.6 }), l('sine', 160, 110, 0.03, { at: 0.07, gain: 0.3 })),
  s('rekam', 'Mulai rekam', 'Suasana', 'Mikrofon atau perekam aktif', 'recording start, one clean warm beep', l('sine', 440, 440, 0.09, { gain: 0.4 }), l('sine', 660, 660, 0.16, { at: 0.09, gain: 0.4 })),
]

const byId = new Map(sounds.map((sound) => [sound.id, sound]))
export const findSound = (id: string) => byId.get(id)

export type Tuning = { pitch: number; stretch: number }
export const natural: Tuning = { pitch: 1, stretch: 1 }

const round = (n: number) => Math.round(n * 1000) / 1000
/** Mengubah nada dan panjang semua lapisan sekaligus. */
export const tune = (layers: Layer[], { pitch, stretch }: Tuning): Layer[] =>
  layers.map((layer) => ({
    ...layer,
    from: Math.round(layer.from * pitch),
    to: Math.round((layer.to ?? layer.from) * pitch),
    length: round(layer.length * stretch),
    ...(layer.at !== undefined && { at: round(layer.at * stretch) }),
    ...(layer.attack !== undefined && { attack: round(layer.attack * stretch) }),
  }))

export const lengthOf = (layers: Layer[]) => Math.max(...layers.map((layer) => (layer.at ?? 0) + layer.length))

const cache = new Map<string, Promise<AudioBuffer>>()
/** Merekam resep menjadi AudioBuffer dengan puncak yang seragam, dipakai untuk memutar dan mengunduh. */
export function render(sound: Sound, tuning = natural) {
  const key = `${sound.id}:${tuning.pitch}:${tuning.stretch}`
  let result = cache.get(key)
  if (!result) {
    const layers = tune(sound.layers, tuning)
    const ctx = new OfflineAudioContext(1, Math.ceil((lengthOf(layers) + 0.02) * 44100), 44100)
    scheduleLayers(ctx, layers)
    result = ctx.startRendering().then((buffer) => {
      const data = buffer.getChannelData(0)
      const peak = data.reduce((max, v) => Math.max(max, Math.abs(v)), 0)
      if (peak > 0.8) for (let i = 0; i < data.length; i++) data[i] *= 0.8 / peak
      return buffer
    })
    cache.set(key, result)
  }
  return result
}

/** Mengubah AudioBuffer satu kanal menjadi file WAV 16 bit. */
export function toWav(samples: Float32Array, rate: number) {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const text = (at: number, value: string) => [...value].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, 36 + samples.length * 2, true)
  text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  text(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((v, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true))
  return new Blob([view], { type: 'audio/wav' })
}

const camel = (id: string) => id.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

/** Kode mandiri: fungsi Web Audio yang sama dengan yang dipakai situs ini, ditambah resep suaranya. */
export const soundCode = (sound: Sound, tuning = natural) => `${source.trim()}

let context: AudioContext | undefined

/** ${sound.name}: ${sound.use}. Panggil dari dalam handler klik atau ketukan. */
export function ${camel(sound.id)}() {
  context ??= new AudioContext()
  void context.resume()
  scheduleLayers(context, [
${tune(sound.layers, tuning).map((layer) => `    ${JSON.stringify(layer).replace(/"(\w+)":/g, ' $1: ').replace(/"/g, "'").replace(/}$/, ' }').replace(/,(?= \w)/g, ',')},`).join('\n')}
  ])
}
`

/** Prompt untuk generator audio. */
export const soundPrompt = (sound: Sound, tuning = natural) =>
  `UI sound effect: ${sound.prompt}. Duration about ${lengthOf(tune(sound.layers, tuning)).toFixed(2)} seconds. Mono, dry, no reverb tail, no music, no voice, no background noise. Starts immediately and ends in silence.`

/** Prompt untuk asisten kode agar memasang suara pada sebuah komponen. */
export const installPrompt = (items: { event: string; sound: Sound }[], topic: string) => `Pasang efek suara pada komponen "${topic}" di proyek saya.

Suara menurut kejadian:
${items.map(({ event, sound }) => `- ${event}: ${sound.name}. ${sound.use}. Karakter: ${sound.prompt}.`).join('\n')}

Aturan:
- Pakai Web Audio API tanpa library dan tanpa file audio, kecuali saya memberi file sendiri.
- Buat AudioContext hanya setelah pengguna mengklik atau mengetuk pertama kali.
- Volume pelan, hover paling pelan, dan jangan putar suara hover lebih dari sekali per 80 milidetik.
- Sediakan tombol mematikan suara dan simpan pilihannya di localStorage.
- Suara hanya pelengkap. Status tetap terlihat dan terbaca oleh pembaca layar.
- Jangan putar suara untuk animasi yang berjalan sendiri.

Resep lapisan suara (frekuensi dalam Hz, waktu dalam detik):
${items.map(({ sound }) => `${sound.id}: ${JSON.stringify(sound.layers)}`).join('\n')}
`

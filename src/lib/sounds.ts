import source from '@/generated/play-layers.json'
import type { Lang, Text } from './lang'
import { scheduleLayers, type Layer } from './play-layers'

export const soundGroups = ['Sentuhan', 'Sakelar', 'Gerakan', 'Navigasi', 'Ketikan', 'Status', 'Nilai', 'Suasana'] as const
export type SoundGroup = (typeof soundGroups)[number]
export const soundGroupsEn: Record<SoundGroup, string> = {
  Sentuhan: 'Touch', Sakelar: 'Switches', Gerakan: 'Movement', Navigasi: 'Navigation', Ketikan: 'Typing', Status: 'Status', Nilai: 'Values', Suasana: 'Ambience',
}
export type Sound = {
  id: string
  name: Text
  group: SoundGroup
  /** Interaksi yang cocok memakai suara ini. */
  use: Text
  /** Gambaran suara dalam bahasa Inggris, karena generator audio paling paham bahasa itu. */
  prompt: string
  layers: Layer[]
}

type Wave = Layer['wave']
type Rest = Partial<Omit<Layer, 'wave' | 'from' | 'to' | 'length'>>
const l = (wave: Wave, from: number, to: number, length: number, rest: Rest = {}): Layer => ({ wave, from, to, length, ...rest })
type Pair = [id: string, en: string]
const both = ([id, en]: Pair): Text => ({ id, en })
const s = (id: string, name: Pair, group: SoundGroup, use: Pair, prompt: string, ...layers: Layer[]): Sound => ({ id, name: both(name), group, use: both(use), prompt, layers })
/** Deretan nada dengan jarak waktu tetap. */
const notes = (wave: Wave, list: number[], gap: number, length: number, gain = 0.4) => list.map((hz, i) => l(wave, hz, hz, length, { at: i * gap, gain }))

export const sounds: Sound[] = [
  s('klik-lembut', ['Klik lembut', 'Soft click'], 'Sentuhan', ['Tombol biasa', 'Ordinary buttons'], 'soft short UI button click, rounded, warm, minimal', l('sine', 620, 320, 0.06), l('noise', 2400, 1800, 0.018, { gain: 0.16 })),
  s('klik-mekanis', ['Klik mekanis', 'Mechanical click'], 'Sentuhan', ['Tombol penting atau bergaya fisik', 'Important or physical-looking buttons'], 'crisp mechanical switch click with a tiny metallic tail', l('noise', 3600, 2600, 0.016, { gain: 0.6, q: 2 }), l('square', 210, 120, 0.03, { gain: 0.16 }), l('noise', 5200, 4200, 0.014, { at: 0.045, gain: 0.3, q: 3 })),
  s('ketuk-kayu', ['Ketuk kayu', 'Wood knock'], 'Sentuhan', ['Kartu, ubin, dan mainan', 'Cards, tiles, and toys'], 'single hollow wooden knock, dry, close microphone', l('sine', 420, 300, 0.09), l('triangle', 860, 700, 0.04, { gain: 0.24 }), l('noise', 1200, 900, 0.012, { gain: 0.3 })),
  s('pop', ['Pop', 'Pop'], 'Sentuhan', ['Lencana, reaksi, dan benda yang muncul', 'Badges, reactions, and objects that appear'], 'cute short bubble pop, bright and playful', l('sine', 380, 980, 0.07)),
  s('gelembung', ['Gelembung', 'Bubble'], 'Sentuhan', ['Menu cair dan pesan baru', 'Liquid menus and new messages'], 'small water bubble rising, soft and round', l('sine', 260, 760, 0.12, { gain: 0.45 }), l('sine', 420, 1150, 0.09, { at: 0.07, gain: 0.22 })),
  s('sentuh', ['Sentuh', 'Touch'], 'Sentuhan', ['Hover di atas tombol atau menu', 'Hovering over a button or menu'], 'barely audible soft tick for hover state', l('sine', 1250, 1050, 0.028, { gain: 0.2 })),
  s('ambil', ['Ambil', 'Pick up'], 'Sentuhan', ['Mulai menyeret benda', 'Starting to drag an object'], 'quick light pick-up sound, slightly rising', l('sine', 280, 470, 0.06, { gain: 0.4 }), l('noise', 1600, 2600, 0.03, { gain: 0.12 })),
  s('letakkan', ['Letakkan', 'Put down'], 'Sentuhan', ['Melepas benda ke tempatnya', 'Dropping an object into place'], 'soft low thud of placing a small object on felt', l('sine', 230, 95, 0.11, { gain: 0.6 }), l('noise', 700, 350, 0.035, { gain: 0.2 })),
  s('tahan', ['Tahan', 'Hold'], 'Sentuhan', ['Tekan lama', 'Long press'], 'rising tension hum while holding a button, short', l('triangle', 170, 420, 0.42, { gain: 0.28, attack: 0.08 })),

  s('nyala', ['Nyala', 'On'], 'Sakelar', ['Sakelar diaktifkan', 'Switch turned on'], 'toggle switch on, two quick rising soft tones', l('sine', 520, 520, 0.05), l('sine', 780, 780, 0.08, { at: 0.05 })),
  s('mati', ['Mati', 'Off'], 'Sakelar', ['Sakelar dimatikan', 'Switch turned off'], 'toggle switch off, two quick falling soft tones', l('sine', 620, 620, 0.05), l('sine', 410, 410, 0.08, { at: 0.05 })),
  s('centang', ['Centang', 'Check'], 'Sakelar', ['Checkbox dipilih', 'Checkbox selected'], 'light pen-like tick, satisfying check mark', l('noise', 2800, 4200, 0.03, { gain: 0.22 }), l('sine', 880, 1180, 0.07, { at: 0.022, gain: 0.4 })),
  s('hapus-centang', ['Hapus centang', 'Uncheck'], 'Sakelar', ['Checkbox dilepas', 'Checkbox cleared'], 'soft uncheck, short falling tick', l('sine', 900, 560, 0.06, { gain: 0.36 })),
  s('kunci', ['Kunci', 'Lock'], 'Sakelar', ['Mengunci atau mengamankan', 'Locking or securing something'], 'small padlock closing, metallic double click', l('noise', 2200, 1800, 0.02, { gain: 0.5, q: 4 }), l('noise', 3400, 2400, 0.03, { at: 0.075, gain: 0.7, q: 5 }), l('sine', 180, 120, 0.06, { at: 0.075, gain: 0.35 })),
  s('buka-kunci', ['Buka kunci', 'Unlock'], 'Sakelar', ['Membuka fitur atau akses', 'Unlocking a feature or access'], 'small padlock opening followed by a bright note', l('noise', 3200, 3800, 0.025, { gain: 0.5, q: 5 }), l('sine', 660, 990, 0.14, { at: 0.06, gain: 0.35 })),

  s('desir', ['Desir', 'Swoosh'], 'Gerakan', ['Kartu atau panel bergeser cepat', 'A card or panel sliding quickly'], 'quick airy swoosh, light, left to right', l('noise', 700, 3200, 0.16, { gain: 0.55, attack: 0.05, q: 0.8 })),
  s('desir-panjang', ['Desir panjang', 'Long swoosh'], 'Gerakan', ['Pergantian halaman dan layar penuh', 'Page changes and full-screen moves'], 'long smooth cinematic whoosh, airy, no impact', l('noise', 300, 2400, 0.5, { gain: 0.6, attack: 0.2, q: 0.7 }), l('sine', 90, 170, 0.45, { gain: 0.18, attack: 0.18 })),
  s('lempar', ['Lempar', 'Throw'], 'Gerakan', ['Kartu digeser untuk dibuang', 'A card swiped away'], 'fast card throw, sharp whip-like air', l('noise', 1400, 5200, 0.11, { gain: 0.6, attack: 0.02, q: 1.4 })),
  s('kertas', ['Kertas', 'Paper'], 'Gerakan', ['Membalik halaman atau kartu', 'Turning a page or card'], 'single paper page turn, crisp and close', l('noise', 2600, 5200, 0.09, { gain: 0.4, attack: 0.03 }), l('noise', 4200, 1900, 0.13, { at: 0.07, gain: 0.5, attack: 0.02 })),
  s('pegas', ['Pegas', 'Spring'], 'Gerakan', ['Animasi membal', 'Bouncy animation'], 'small elastic spring boing, playful, short', l('sine', 240, 520, 0.07, { gain: 0.45 }), l('sine', 520, 300, 0.08, { at: 0.07, gain: 0.35 }), l('sine', 300, 410, 0.09, { at: 0.15, gain: 0.22 })),
  s('magnet', ['Magnet', 'Magnet'], 'Gerakan', ['Benda menempel ke posisi', 'An object snapping into position'], 'magnetic snap, tight and satisfying', l('sine', 340, 900, 0.035, { gain: 0.3 }), l('noise', 2600, 1400, 0.022, { at: 0.034, gain: 0.7, q: 2 }), l('sine', 190, 130, 0.06, { at: 0.034, gain: 0.45 })),
  s('karet', ['Karet', 'Rubber'], 'Gerakan', ['Menarik melewati batas', 'Pulling past a limit'], 'rubber band stretch, soft and low', l('triangle', 150, 330, 0.2, { gain: 0.32, attack: 0.05 })),
  s('jatuh', ['Jatuh', 'Drop'], 'Gerakan', ['Benda jatuh dan mendarat', 'An object falling and landing'], 'object falling then landing with a soft thump', l('sine', 820, 210, 0.2, { gain: 0.24 }), l('sine', 140, 60, 0.16, { at: 0.2, gain: 0.7 }), l('noise', 500, 240, 0.05, { at: 0.2, gain: 0.3 })),

  s('buka', ['Buka', 'Open'], 'Navigasi', ['Menu, dialog, dan accordion dibuka', 'Menu, dialog, or accordion opened'], 'panel opening, gentle rising air with a soft note', l('sine', 330, 560, 0.11, { gain: 0.38 }), l('noise', 800, 2200, 0.1, { gain: 0.2, attack: 0.03 })),
  s('tutup', ['Tutup', 'Close'], 'Navigasi', ['Menu, dialog, dan accordion ditutup', 'Menu, dialog, or accordion closed'], 'panel closing, gentle falling air with a soft note', l('sine', 540, 300, 0.1, { gain: 0.36 }), l('noise', 2000, 700, 0.09, { gain: 0.18, attack: 0.02 })),
  s('pindah', ['Pindah', 'Switch'], 'Navigasi', ['Berganti tab atau pilihan', 'Changing tabs or options'], 'small neutral selection tick, slightly tonal', l('triangle', 720, 760, 0.045, { gain: 0.4 }), l('noise', 3000, 2600, 0.01, { gain: 0.14 })),
  s('kembali', ['Kembali', 'Back'], 'Navigasi', ['Kembali ke layar sebelumnya', 'Returning to the previous screen'], 'short backwards swipe with a falling tone', l('noise', 2600, 800, 0.12, { gain: 0.34, attack: 0.02 }), l('sine', 600, 420, 0.09, { gain: 0.26 })),
  s('gulir', ['Gulir', 'Scroll'], 'Navigasi', ['Tanda setiap bagian saat menggulir', 'Marking each section while scrolling'], 'very quiet scroll wheel detent tick', l('noise', 2100, 1700, 0.012, { gain: 0.4, q: 2 }), l('sine', 480, 420, 0.02, { gain: 0.16 })),

  s('ketik', ['Ketik', 'Type'], 'Ketikan', ['Mengetik huruf', 'Typing a letter'], 'single soft keyboard key press, muted, laptop', l('noise', 1900, 1300, 0.02, { gain: 0.5, q: 1.2 }), l('sine', 240, 170, 0.025, { gain: 0.26 })),
  s('hapus', ['Hapus huruf', 'Delete letter'], 'Ketikan', ['Menekan Backspace', 'Pressing Backspace'], 'soft backspace key press, slightly lower', l('noise', 1200, 800, 0.028, { gain: 0.5, q: 1.2 }), l('sine', 190, 120, 0.035, { gain: 0.3 })),
  s('enter', ['Enter', 'Enter'], 'Ketikan', ['Mengirim dengan tombol Enter', 'Submitting with the Enter key'], 'enter key press, deeper, two-stage', l('noise', 1500, 900, 0.03, { gain: 0.55 }), l('sine', 210, 130, 0.05, { gain: 0.4 }), l('noise', 2300, 1700, 0.014, { at: 0.06, gain: 0.28 })),
  s('kirim', ['Kirim pesan', 'Send message'], 'Ketikan', ['Pesan terkirim', 'Message sent'], 'message sent, quick upward swoosh with a light tone', l('noise', 900, 3800, 0.14, { gain: 0.34, attack: 0.04 }), l('sine', 440, 920, 0.13, { gain: 0.34, attack: 0.02 })),
  s('terima', ['Pesan masuk', 'Incoming message'], 'Ketikan', ['Pesan baru diterima', 'New message received'], 'friendly incoming message, two soft marimba notes', l('sine', 587, 587, 0.16), l('triangle', 1174, 1174, 0.08, { gain: 0.12 }), l('sine', 784, 784, 0.22, { at: 0.1 })),

  s('berhasil', ['Berhasil', 'Success'], 'Status', ['Tindakan selesai tanpa masalah', 'Action finished without problems'], 'success chime, three quick ascending bell notes, major chord', ...notes('sine', [523, 659, 784], 0.075, 0.28), ...notes('triangle', [1046, 1318, 1568], 0.075, 0.12, 0.09)),
  s('gagal', ['Gagal', 'Failure'], 'Status', ['Tindakan ditolak atau error', 'Action rejected or an error'], 'gentle error, two low falling tones, not harsh', l('triangle', 260, 240, 0.12, { gain: 0.5 }), l('triangle', 185, 165, 0.2, { at: 0.11, gain: 0.5 })),
  s('peringatan', ['Peringatan', 'Warning'], 'Status', ['Perlu perhatian sebelum lanjut', 'Needs attention before continuing'], 'attention alert, two equal mid tones, calm but clear', l('triangle', 494, 494, 0.12, { gain: 0.45 }), l('triangle', 494, 494, 0.18, { at: 0.16, gain: 0.45 })),
  s('notifikasi', ['Notifikasi', 'Notification'], 'Status', ['Pemberitahuan muncul', 'A notification appears'], 'modern notification, glassy two-note bell, airy', ...notes('sine', [880, 1175], 0.09, 0.38, 0.36), l('sine', 2350, 2350, 0.2, { at: 0.09, gain: 0.06 })),
  s('meriah', ['Perayaan', 'Celebration'], 'Status', ['Pencapaian besar dan confetti', 'Big achievements and confetti'], 'celebration, sparkling ascending arpeggio with shimmer', ...notes('triangle', [523, 659, 784, 1046, 1318], 0.065, 0.34, 0.3), l('noise', 5200, 8200, 0.4, { at: 0.3, gain: 0.14, attack: 0.05 })),
  s('koin', ['Koin', 'Coin'], 'Status', ['Poin, hadiah, dan pembayaran', 'Points, rewards, and payments'], 'retro coin pickup, two bright square notes', l('square', 988, 988, 0.06, { gain: 0.2 }), l('square', 1319, 1319, 0.26, { at: 0.06, gain: 0.2 })),
  s('memuat', ['Memuat', 'Loading'], 'Status', ['Proses dimulai atau berjalan', 'A process starts or keeps running'], 'subtle processing pulse, three soft even blips', ...notes('sine', [440, 440, 440], 0.13, 0.09, 0.26)),
  s('buang', ['Buang', 'Trash'], 'Status', ['Menghapus file atau baris', 'Deleting a file or row'], 'crumpled paper dropped in a bin, short', l('noise', 3200, 1500, 0.07, { gain: 0.45 }), l('noise', 2400, 700, 0.12, { at: 0.06, gain: 0.5 }), l('sine', 150, 80, 0.1, { at: 0.14, gain: 0.35 })),

  s('tik', ['Tik nilai', 'Value tick'], 'Nilai', ['Setiap langkah slider atau roda', 'Each step of a slider or wheel'], 'tiny precise tick, like a dial detent', l('sine', 1500, 1300, 0.014, { gain: 0.4 }), l('noise', 3800, 3200, 0.008, { gain: 0.24, q: 2 })),
  s('naik', ['Nilai naik', 'Value up'], 'Nilai', ['Menambah jumlah', 'Increasing an amount'], 'short plus blip, rising', l('sine', 560, 760, 0.055, { gain: 0.42 })),
  s('turun', ['Nilai turun', 'Value down'], 'Nilai', ['Mengurangi jumlah', 'Decreasing an amount'], 'short minus blip, falling', l('sine', 620, 430, 0.055, { gain: 0.42 })),
  s('data', ['Titik data', 'Data point'], 'Nilai', ['Menyentuh titik atau batang chart', 'Touching a chart point or bar'], 'soft glassy data point blip', l('sine', 1046, 1046, 0.07, { gain: 0.26 }), l('sine', 2093, 2093, 0.03, { gain: 0.07 })),

  s('kilau', ['Kilau', 'Sparkle'], 'Suasana', ['Efek berkilau dan menyala', 'Shimmering and glowing effects'], 'magical shimmer, fast high bell sparkles', ...notes('sine', [1568, 2093, 2637, 3136], 0.045, 0.2, 0.17)),
  s('tetes', ['Tetes air', 'Water drop'], 'Suasana', ['Riak dan efek cair', 'Ripples and liquid effects'], 'single water drop in a quiet room', l('sine', 900, 420, 0.035, { gain: 0.3 }), l('sine', 520, 1450, 0.075, { at: 0.035, gain: 0.42 })),
  s('gangguan', ['Gangguan', 'Glitch'], 'Suasana', ['Efek glitch', 'Glitch effects'], 'digital glitch burst, short, bit-crushed', ...[180, 940, 310, 1700, 240].map((hz, i) => l('square', hz, hz * 0.8, 0.028, { at: i * 0.032, gain: 0.15 })), l('noise', 3000, 900, 0.12, { gain: 0.2 })),
  s('laser', ['Laser', 'Laser'], 'Suasana', ['Garis cahaya dan sinar', 'Light beams and rays'], 'soft sci-fi beam sweep, smooth, not aggressive', l('sawtooth', 1400, 180, 0.2, { gain: 0.14 }), l('sine', 1400, 180, 0.2, { gain: 0.24 })),
  s('dengung', ['Dengung ruang', 'Room hum'], 'Suasana', ['Benda 3D berputar atau kamera bergerak', 'A 3D object spinning or a moving camera'], 'deep spacious low hum swell, cinematic, soft', l('sine', 70, 118, 0.55, { gain: 0.6, attack: 0.2 }), l('triangle', 141, 236, 0.5, { gain: 0.14, attack: 0.2 }), l('noise', 260, 900, 0.5, { gain: 0.2, attack: 0.22 })),
  s('kamera', ['Kamera', 'Camera'], 'Suasana', ['Mengambil gambar atau tangkapan layar', 'Taking a photo or screenshot'], 'camera shutter, two crisp mechanical clicks', l('noise', 3000, 2200, 0.025, { gain: 0.7 }), l('noise', 1800, 2800, 0.035, { at: 0.07, gain: 0.6 }), l('sine', 160, 110, 0.03, { at: 0.07, gain: 0.3 })),
  s('rekam', ['Mulai rekam', 'Start recording'], 'Suasana', ['Mikrofon atau perekam aktif', 'Microphone or recorder active'], 'recording start, one clean warm beep', l('sine', 440, 440, 0.09, { gain: 0.4 }), l('sine', 660, 660, 0.16, { at: 0.09, gain: 0.4 })),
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
export const soundCode = (sound: Sound, tuning = natural, lang: Lang = 'id') => `${(lang === 'en' ? source.replace(/\/\*\*[\s\S]*?\*\/\n|^\s*\/\/.*\n/gm, '') : source).trim()}

let context: AudioContext | undefined

/** ${sound.name[lang]}: ${sound.use[lang]}. ${lang === 'en' ? 'Call it from a click or tap handler.' : 'Panggil dari dalam handler klik atau ketukan.'} */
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
export const installPrompt = (items: { event: string; sound: Sound }[], topic: string, lang: Lang) => (lang === 'en' ? installEn : installId)(items, topic)

const installId = (items: { event: string; sound: Sound }[], topic: string) => `Pasang efek suara pada komponen "${topic}" di proyek saya.

Suara menurut kejadian:
${items.map(({ event, sound }) => `- ${event}: ${sound.name.id}. ${sound.use.id}. Karakter: ${sound.prompt}.`).join('\n')}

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

const installEn = (items: { event: string; sound: Sound }[], topic: string) => `Add sound effects to the "${topic}" component in my project.

Sounds by event:
${items.map(({ event, sound }) => `- ${event}: ${sound.name.en}. ${sound.use.en}. Character: ${sound.prompt}.`).join('\n')}

Rules:
- Use the Web Audio API with no library and no audio files, unless I provide a file.
- Create the AudioContext only after the user's first click or tap.
- Keep the volume low, hover sounds lowest, and never play a hover sound more than once every 80 milliseconds.
- Provide a mute button and store the choice in localStorage.
- Sound is only an extra. Status stays visible and readable by screen readers.
- Do not play sounds for animations that run on their own.

Sound layer recipes (frequencies in Hz, times in seconds):
${items.map(({ sound }) => `${sound.id}: ${JSON.stringify(sound.layers)}`).join('\n')}
`

import { useEffect, useMemo, useRef, type HTMLAttributes } from 'react'
import { soundsOf, type SoundEvent } from './topic-sounds'
import { soundEnabled } from './storage'
import type { Topic } from './topic'
import type { Sound, Tuning } from './sounds'

let context: AudioContext | undefined
const loadSounds = () => import('./sounds')

/** Memutar satu suara. Browser menahannya sampai pengguna pertama kali mengklik halaman. */
export async function playSound(sound: Sound | string, volume = 0.5, tuning?: Tuning) {
  const { findSound, render } = await loadSounds()
  const recipe = typeof sound === 'string' ? findSound(sound) : sound
  if (!recipe) return
  const buffer = await render(recipe, tuning)
  context ??= new AudioContext()
  if (context.state === 'suspended') await context.resume()
  const source = context.createBufferSource()
  const gain = context.createGain()
  gain.gain.value = volume
  source.buffer = buffer
  source.connect(gain).connect(context.destination)
  source.start()
}

const interactive = 'button, a, summary, select, label, input, textarea, [contenteditable=true], [role=option], [role=slider], [role=treeitem], [role=menuitem], [role=tab], [tabindex="0"]'
const textField = 'textarea, [contenteditable=true], input:not([type=range], [type=checkbox], [type=radio], [type=button], [type=file], [type=color])'

/** Menentukan jenis kejadian dari peran dan keadaan elemen sebelum diklik. */
export function clickEvent(el: Element): SoundEvent | null {
  if (el.matches(textField) || el.matches('label, [role=slider], input[type=range], select')) return null
  if (el instanceof HTMLInputElement) return el.type === 'radio' ? 'pilih' : el.checked ? 'nyala' : 'mati'
  const state = (name: string) => el.getAttribute(name)
  if (state('role') === 'radio' || state('role') === 'tab' || state('role') === 'option') return 'pilih'
  const on = state('aria-checked') ?? state('aria-pressed')
  if (on !== null) return on === 'true' ? 'mati' : 'nyala'
  if (state('aria-expanded') !== null) return state('aria-expanded') === 'true' ? 'tutup' : 'buka'
  return 'klik'
}

/** Handler untuk pembungkus demo. Memakai event React agar menu yang dirender lewat portal ikut bersuara. */
export function useDemoSound(topic: Topic): HTMLAttributes<HTMLDivElement> {
  const last = useRef<Record<string, number>>({})
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const scrolled = useRef(0)
  useEffect(() => () => { drag.current = null }, [])

  return useMemo(() => {
    const map = soundsOf(topic)
    const fire = (event: SoundEvent, volume: number, wait = 40) => {
      const now = performance.now()
      if (!soundEnabled() || now - (last.current[event] ?? -1e9) < wait) return
      // Hover sebelum klik pertama akan ditolak browser, jadi tidak perlu dicoba.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return
      last.current[event] = now
      void playSound(map[event], volume).catch(() => {})
    }
    const canDrag = topic.tags.includes('geser')
    return {
      onPointerEnter: () => void loadSounds(),
      onClickCapture: (e) => {
        const el = (e.target as Element).closest(interactive)
        const event = el && clickEvent(el)
        if (event && !drag.current?.moved) fire(event, 0.45)
      },
      onPointerOverCapture: (e) => {
        const el = (e.target as Element).closest(interactive)
        const from = e.relatedTarget instanceof Element ? e.relatedTarget.closest(interactive) : null
        if (e.pointerType === 'mouse' && e.buttons === 0 && el && el !== from) fire('hover', 0.2, 80)
      },
      onPointerDownCapture: (e) => { drag.current = { x: e.clientX, y: e.clientY, moved: false } },
      onPointerMoveCapture: (e) => {
        const d = drag.current
        if (!canDrag || !d || d.moved || e.buttons === 0 || Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return
        d.moved = true
        fire('ambil', 0.35)
      },
      onPointerUpCapture: () => { if (canDrag && drag.current?.moved) fire('lepas', 0.45) },
      onInputCapture: (e) => { if ((e.target as HTMLInputElement).type === 'range') fire('nilai', 0.25, 45) },
      onKeyDownCapture: (e) => {
        const el = e.target as Element
        if (el.matches('[role=slider]') && e.key.startsWith('Arrow')) fire('nilai', 0.3, 45)
        else if (el.matches(textField) && !e.ctrlKey && !e.metaKey) {
          if (e.key === 'Backspace') fire('hapus', 0.35, 30)
          else if (e.key.length === 1) fire('ketik', 0.35, 30)
        }
      },
      onScrollCapture: (e) => {
        const { scrollTop, scrollLeft } = e.target as Element
        const position = scrollTop + scrollLeft
        if (Math.abs(position - scrolled.current) < 90) return
        scrolled.current = position
        fire('gulir', 0.16, 90)
      },
    }
  }, [topic])
}

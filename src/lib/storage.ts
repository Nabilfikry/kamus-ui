import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((fn) => fn())
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  window.addEventListener('storage', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('storage', fn)
  }
}

// Penyimpanan bisa diblokir browser; aplikasi tetap jalan selama sesi berlangsung.
const memory = new Map<string, string>()
function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null
  } catch {
    return memory.get(key) ?? null
  }
}
function write(key: string, value: string) {
  memory.set(key, value)
  try {
    localStorage.setItem(key, value)
  } catch {}
  emit()
}

export function useBookmarks(key: 'bookmarks' | 'sources' = 'bookmarks') {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null)
  const slugs = raw ? raw.split(',') : []
  return {
    slugs,
    toggle: (slug: string) =>
      write(key, (slugs.includes(slug) ? slugs.filter((s) => s !== slug) : [...slugs, slug]).join(',')),
  }
}

export function useTheme() {
  const theme: 'dark' | 'light' = useSyncExternalStore(subscribe, () => read('theme'), () => null) === 'light' ? 'light' : 'dark'
  return {
    theme,
    toggle: () => {
      const next = theme === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      write('theme', next)
    },
  }
}

/** Suara menyala sejak awal, tetapi hanya berbunyi setelah pengguna berinteraksi. */
export const soundEnabled = () => read('suara') !== 'mati'

export function useSoundSetting() {
  const on = useSyncExternalStore(subscribe, soundEnabled, () => true)
  return { on, toggle: () => write('suara', on ? 'mati' : 'nyala') }
}

import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()
/** Dipanggil juga oleh layout saat Next.js mengubah alamat. */
export const notifyFilters = () => listeners.forEach((fn) => fn())
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  window.addEventListener('popstate', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('popstate', fn)
  }
}

export function replaceQuery(query: string) {
  history.replaceState(null, '', `${location.pathname}${query && `?${query}`}`)
  notifyFilters()
}

/**
 * Saringan yang disimpan di URL supaya bisa dibagikan. Saat halaman dibuat di server nilainya kosong,
 * sehingga daftar lengkapnya ikut tertulis di HTML (useSearchParams akan mengosongkannya).
 */
export function useFilters() {
  const key = useSyncExternalStore(subscribe, () => location.search.slice(1), () => '')
  const params = new URLSearchParams(key)
  return {
    get: (name: string) => params.get(name) ?? '',
    key,
    set: (name: string, value: string) => {
      const next = new URLSearchParams(location.search)
      if (value) next.set(name, value)
      else next.delete(name)
      replaceQuery(next.toString())
    },
    clear: () => replaceQuery(''),
  }
}

import { use } from 'react'

const cache = new Map<string, Promise<unknown>>()

/** Memuat modul lewat Suspense. Promise disimpan per kunci; yang gagal dihapus agar bisa dicoba lagi. */
export function useLoaded<T>(key: string, load: () => Promise<T>): T {
  let promise = cache.get(key) as Promise<T> | undefined
  if (!promise) {
    promise = load()
    promise.catch(() => cache.delete(key))
    cache.set(key, promise)
  }
  return use(promise)
}

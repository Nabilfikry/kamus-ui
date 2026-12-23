import { use } from 'react'

const cache = new Map<string, Promise<unknown>>()

/** Promise disimpan per kunci; yang gagal dihapus agar bisa dicoba lagi. */
export function preload<T>(key: string, load: () => Promise<T>): Promise<T> {
  let promise = cache.get(key) as Promise<T> | undefined
  if (!promise) {
    promise = load()
    promise.catch(() => cache.delete(key))
    cache.set(key, promise)
  }
  return promise
}

/** Memuat modul lewat Suspense. */
export const useLoaded = <T,>(key: string, load: () => Promise<T>): T => use(preload(key, load))

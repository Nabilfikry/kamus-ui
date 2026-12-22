import { useEffect, useRef, useState } from 'react'

/** Menampilkan daftar panjang sedikit demi sedikit. `resetKey` mengulang dari awal saat saringan berubah. */
export function usePaged<T>(items: T[], resetKey: string, size = 24) {
  const [state, setState] = useState({ key: resetKey, count: size })
  const count = state.key === resetKey ? state.count : size
  const sentinel = useRef<HTMLDivElement>(null)
  const more = count < items.length

  useEffect(() => {
    if (!more) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setState({ key: resetKey, count: count + size }),
      { rootMargin: '600px' },
    )
    observer.observe(sentinel.current!)
    return () => observer.disconnect()
  }, [more, count, resetKey, size])

  return { visible: items.slice(0, count), sentinel: <div ref={sentinel} aria-hidden className="h-px" /> }
}

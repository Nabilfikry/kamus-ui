import { useSyncExternalStore } from 'react'

const never = () => () => {}
/** false di server dan saat hidrasi, lalu true di browser. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false)

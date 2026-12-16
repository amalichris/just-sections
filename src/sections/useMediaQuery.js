import { useMemo, useSyncExternalStore } from 'react'

const serverSnapshot = () => false

// Render the mobile layout on the server and through the first hydration pass.
export default function useMediaQuery(query) {
  const store = useMemo(() => {
    const media = typeof window === 'undefined' ? null : window.matchMedia(query)
    return {
      getSnapshot: () => media.matches,
      subscribe(notify) {
        media.addEventListener('change', notify)
        return () => media.removeEventListener('change', notify)
      },
    }
  }, [query])

  return useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot)
}

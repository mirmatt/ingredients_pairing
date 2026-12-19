import { useSyncExternalStore } from 'react'

/** Whether a CSS media query currently matches, updated live when it changes */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mediaQueryList = window.matchMedia(query)
      mediaQueryList.addEventListener('change', onChange)
      return () => {
        mediaQueryList.removeEventListener('change', onChange)
      }
    },
    () => window.matchMedia(query).matches,
  )
}

/** Matches Tailwind's `lg` breakpoint */
export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 64rem)')
}

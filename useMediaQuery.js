import { useEffect, useState } from 'react'

/** Subscribe to a CSS media query and re-render on change. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (e) => setMatches(e.matches)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/** True on viewports below the given max-width (default 768px). */
export function useIsMobile(maxWidth = 767) {
  return useMediaQuery(`(max-width: ${maxWidth}px)`)
}
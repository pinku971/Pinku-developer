import { useEffect } from 'react'

/** Canonical site URL used for SEO meta tags when a route doesn't supply one. */
const SITE_URL = 'https://pinku-developer.web.app'

/**
 * Imperatively set document title + common meta tags for a route.
 * Lightweight SEO helper (no external dependency).
 */
export function useSeo({ title, description, image, url }) {
  useEffect(() => {
    const prevTitle = document.title
    if (title) document.title = title

    const setMeta = (selector, attr, value) => {
      if (!value) return
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        const [, key] = selector.match(/\[(name|property)="([^"]+)"\]/) || []
        if (key) el.setAttribute(key === 'property' ? 'property' : 'name', selector.includes('property') ? selector.split('"')[1] : selector.split('"')[1])
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }

    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url ?? SITE_URL)
    setMeta('meta[property="og:image"]', 'content', image)
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')

    return () => {
      if (title) document.title = prevTitle
    }
  }, [title, description, image, url])
}

/** Track a page view with GA4 / Firebase Analytics when available. */
export function useAnalytics(eventName, params) {
  useEffect(() => {
    try {
      const w = window
      if (typeof w.gtag === 'function') {
        w.gtag('event', eventName, params ?? {})
      }
    } catch {
      /* analytics is best-effort */
    }
  }, [eventName, params])
}
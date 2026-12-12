import { useEffect } from 'react'

/**
 * Injects the Google Analytics (GA4) script when a measurement ID is provided
 * via `VITE_GA_MEASUREMENT_ID` (or falls back to the Firebase measurementId).
 * Best-effort: silently no-ops when analytics is not configured or blocked.
 */
export default function Analytics() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID

  useEffect(() => {
    if (!measurementId) return
    if (window.__gaLoaded) return
    window.__gaLoaded = true

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', measurementId, { send_page_view: false })
  }, [measurementId])

  return null
}
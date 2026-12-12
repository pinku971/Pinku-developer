/**
 * Small, dependency-free helpers shared across the app.
 */

/** Smoothly scroll to an element id, accounting for the sticky navbar. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top, behavior: 'smooth' })
}

/** Placeholder image (inline SVG data URI) used when a project has no image. */
export function placeholderImage(label = 'Preview') {
  const safe = String(label).slice(0, 16)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#818cf8"/>
    </linearGradient></defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <text x="50%" y="50%" font-family="Inter, sans-serif" font-size="40" font-weight="700"
      fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${safe}</text>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

/** Format an ISO date / Firestore timestamp into a readable string. */
export function formatDate(value) {
  if (!value) return ''
  const date = value?.toDate ? value.toDate() : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/** Split a comma / newline separated string into a trimmed, de-duplicated array. */
export function parseList(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean)
  return [...new Set(String(value ?? '').split(/[,\n]/).map((v) => v.trim()).filter(Boolean))]
}

/** Build an array of routes from a query-string-like list of tags. */
export function uniqueTags(projects) {
  const set = new Set()
  projects.forEach((p) => (p.techTags ?? []).forEach((t) => set.add(t)))
  return [...set].sort()
}
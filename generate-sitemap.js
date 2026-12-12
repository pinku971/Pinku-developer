/**
 * Generate sitemap.xml after build
 * Run with: node scripts/generate-sitemap.js
 */
import fs from 'fs'
import path from 'path'

const BASE_URL = process.env.SITE_URL || 'https://pinku-developer.web.app'
const OUTPUT_DIR = path.resolve('dist')
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'sitemap.xml')

// Static routes that should be in sitemap
const STATIC_ROUTES = [
  '',
  '/projects',
  '/admin/login',
]

// Dynamic routes - would need to fetch from Firestore in production
// For now, we include the known static routes
const routes = STATIC_ROUTES.map((route) => ({
  url: `${BASE_URL}${route}`,
  changefreq: 'weekly',
  priority: route === '' ? '1.0' : '0.8',
}))

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${r.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  fs.writeFileSync(OUTPUT_FILE, xml)
  console.log(`✅ Generated sitemap.xml at ${OUTPUT_FILE}`)
}

generateSitemap()
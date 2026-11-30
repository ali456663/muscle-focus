// Körs efter `vite build`. Skapar en färdig HTML-fil per publik sida med egen titel,
// beskrivning, canonical, robots och synlig text, så att Google (och sociala medier)
// ser rätt innehåll direkt – utan att först behöva köra JavaScript.
// React ersätter den statiska texten med den riktiga sidan när JavaScript laddats.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { SEO_PAGES, NOINDEX_PATHS, FAQ, SITE_URL } from '../src/data/seoPages.js'

const DIST = 'dist'
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

// Oförändrad kopia som används för alla övriga adresser (SPA-fallback)
copyFileSync(join(DIST, 'index.html'), join(DIST, 'spa.html'))

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const NAV = [
  ['/', 'Hem'],
  ['/personlig-tranare-sodertalje', 'Personlig tränare Södertälje'],
  ['/online-coach', 'Online coach'],
  ['/paket', 'Priser och paket'],
  ['/ansok', 'Prova gratis i 14 dagar'],
]

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`)
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

function render(path, seo, { noindex = false } = {}) {
  const url = SITE_URL + (path === '/' ? '/' : path)
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
  html = setMeta(html, 'name', 'description', seo.description)
  html = setMeta(html, 'property', 'og:title', seo.title)
  html = setMeta(html, 'property', 'og:description', seo.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', seo.title)
  html = setMeta(html, 'name', 'twitter:description', seo.description)
  html = setMeta(html, 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
  html = html.replace('</head>', `    <link rel="canonical" href="${url}" />\n  </head>`)

  const faq = FAQ[path]
  if (faq) {
    const json = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }).replace(/</g, '\\u003c')
    html = html.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`)
  }

  if (!noindex) {
    const body = [
      `<h1>${esc(seo.h1)}</h1>`,
      ...seo.intro.map(p => `<p>${esc(p)}</p>`),
      ...(faq ? ['<h2>Vanliga frågor</h2>', ...faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`)] : []),
      `<nav aria-label="Sidor">${NAV.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join(' · ')}</nav>`,
    ].join('')
    html = html.replace('<div id="root"></div>', `<div id="root"><main style="max-width:760px;margin:0 auto;padding:120px 20px;color:#F3F1EA;font-family:sans-serif;line-height:1.6">${body}</main></div>`)
  }

  const file = path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const [path, seo] of Object.entries(SEO_PAGES)) render(path, seo)
for (const path of NOINDEX_PATHS) {
  render(path, { title: 'Muscle & Focus', description: 'Muscle & Focus – personlig träning och online coaching.', h1: '', intro: [] }, { noindex: true })
}

// Sitemap med alla publika sidor
const today = new Date().toISOString().slice(0, 10)
const prio = (p) => (p === '/' ? '1.0' : ['/personlig-tranare-sodertalje', '/online-coach', '/paket', '/ansok'].includes(p) ? '0.9' : '0.6')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(SEO_PAGES).map(p => `  <url>
    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(p)}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)
console.log(`SEO: ${Object.keys(SEO_PAGES).length} sidor + ${NOINDEX_PATHS.length} noindex-sidor och sitemap skapade.`)

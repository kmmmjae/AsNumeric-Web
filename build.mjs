import { mkdir, rm, cp, writeFile, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { site } from './site.config.mjs'
import { page } from './page.mjs'

if (!/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(site.contact)) throw Error('Invalid contact email')
let origin = ''
if (site.origin) {
  const url = new URL(site.origin)
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') throw Error('Set SITE_URL to an HTTPS origin')
  origin = url.origin
}
const routes = site.locales.map((lang,i) => ({lang, path: i ? '/' + lang + '/' : '/'}))
const alternates = routes.length > 1 ? routes.map(({lang,path}) =>
  `<link rel="alternate" hreflang="${lang}" href="${origin + path}">`).join('\n  ') : ''
await rm('dist', { recursive: true, force: true })
await cp('public', 'dist', { recursive: true })
const revision = createHash('sha256')
for (const asset of ['style.css', 'ui.js', 'numeric.woff2', 'share.png']) {
  revision.update(await readFile('public/' + asset))
}
const version = revision.digest('hex').slice(0, 10)
const css = await readFile('public/style.css', 'utf8')
await writeFile('dist/style.css', css.replace('/numeric.woff2', '/numeric.woff2?v=' + version))
for (const {lang,path} of routes) {
  const { default: content } = await import('./content/' + lang + '.mjs')
  const seo = origin ? `<link rel="canonical" href="${origin + path}">
  <meta property="og:url" content="${origin + path}">
  <meta property="og:image" content="${origin}/share.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  ${alternates}` : ''
  const target = 'dist' + path
  await mkdir(target, { recursive: true })
  await writeFile(target + 'index.html', page(content, site, lang, seo, version))
}
const xml = origin ? routes.map(({path}) => `  <url><loc>${origin + path}</loc></url>`).join('\n') : ''
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xml}
</urlset>\n`)
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''))
console.log('Built dist/ for ' + (origin || 'local preview'))

// Runs after `vite build` and the SSR build. Writes one static HTML file per
// route (dist/index.html, dist/about.html, dist/work/<id>.html) with the page
// content and its own title, description and canonical URL, plus sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const { render, caseIds, metaFor, pathFor, SITE } = await import(
  pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href
)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const home = metaFor(null)

function replaceAll(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: template is missing ${from}`)
  return html.split(from).join(to)
}

const routes = [null, 'about', ...caseIds]
for (const route of routes) {
  const path = pathFor(route)
  const meta = metaFor(route)
  const url = SITE + path
  let html = template
  html = replaceAll(html, `<title>${esc(home.title)}</title>`, `<title>${esc(meta.title)}</title>`)
  html = replaceAll(html, `content="${esc(home.title)}"`, `content="${esc(meta.title)}"`)
  html = replaceAll(html, `content="${esc(home.description)}"`, `content="${esc(meta.description)}"`)
  html = replaceAll(html, `<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${url}" />`)
  html = replaceAll(html, `<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${url}" />`)
  html = replaceAll(html, '<div id="root"></div>', `<div id="root">${await render(path)}</div>`)
  const file = resolve(dist, route === null ? 'index.html' : `${path.slice(1)}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerendered ${path} (${(html.length / 1024).toFixed(0)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE}${pathFor(r)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })

// Build-time entry: renders a route to static HTML so crawlers that don't
// run JavaScript still get the page content. See scripts/prerender.mjs.
import { renderToString } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import App from './App'

export { caseIds } from './cases/ids'
export { metaFor, pathFor, SITE } from './seo'

export async function render(path: string) {
  ;(globalThis as { location?: unknown }).location = { pathname: path, search: '', hash: '' }
  // The async pass resolves the lazy() chunks; the sync pass then renders with
  // nothing suspended, so the output is plain HTML with no streaming scripts.
  await new Response((await prerender(<App />)).prelude).text()
  return renderToString(<App />)
}

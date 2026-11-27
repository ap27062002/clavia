// index.html's Google Docs loader (LB-1077 review): it runs only on the sidebar's own pages,
// anchored to the app's base, never for a '/gdocs' somewhere else in a path or a returnTo.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const html = readFileSync(fileURLToPath(new URL('../../../index.html', import.meta.url)), 'utf8')
const start = html.indexOf('<!-- The Google Docs sidebar')
const loader = html.slice(html.indexOf('<script>', start) + '<script>'.length, html.indexOf('</script>', start))

/** Runs the loader on a url, with this BASE_URL; true when it took the page as the sidebar's. */
function loaderRuns(url: string, base: string): boolean {
  const at = new URL(url)
  const win: { location: { pathname: string; search: string; origin: string }; __gdocsLoaderRan?: boolean } = {
    location: { pathname: at.pathname, search: at.search, origin: at.origin },
  }
  const doc = { createElement: () => ({}), head: { appendChild: () => undefined } }
  new Function('window', 'document', 'URL', 'URLSearchParams', loader.replaceAll('%BASE_URL%', base))(win, doc, URL, URLSearchParams)
  return win.__gdocsLoaderRan === true
}

describe('index.html, the Google Docs loader', () => {
  it('runs on the sidebar pages under the app base', () => {
    expect(loaderRuns('https://a.example/gdocs', '/')).toBe(true)
    expect(loaderRuns('https://a.example/gdocs/signed-in', '/')).toBe(true)
    expect(loaderRuns('https://a.example/c/app1/gdocs', '/c/app1/')).toBe(true)
    expect(loaderRuns('https://a.example/gdocs', './')).toBe(true)
  })

  it("does not run for '/gdocs' elsewhere in a path", () => {
    expect(loaderRuns('https://a.example/playbooks/gdocs', '/')).toBe(false)
    expect(loaderRuns('https://a.example/gdocs', '/c/app1/')).toBe(false)
    expect(loaderRuns('https://a.example/c/app1/x/gdocs/', '/c/app1/')).toBe(false)
    expect(loaderRuns('https://a.example/gdocsfoo', '/')).toBe(false)
  })

  it('runs on the login page only when returnTo is the sidebar under the base', () => {
    expect(loaderRuns('https://a.example/login?returnTo=%2Fgdocs', '/')).toBe(true)
    expect(loaderRuns('https://a.example/c/app1/login?returnTo=%2Fc%2Fapp1%2Fgdocs%2Fsigned-in', '/c/app1/')).toBe(true)
    expect(loaderRuns('https://a.example/login?returnTo=%2Fplaybooks%2Fgdocs', '/')).toBe(false)
    expect(loaderRuns('https://a.example/login?returnTo=%2Fhome%3Fnext%3D%2Fgdocs', '/')).toBe(false)
    expect(loaderRuns('https://a.example/x/login?returnTo=%2Fgdocs', '/')).toBe(false)
  })
})

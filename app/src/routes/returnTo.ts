// Where the login page sends the person once they are signed in.
//
// Always a RELATIVE path on this app's own origin. useIdentityProviderLogin checks a relative path
// is same-origin before it adds the origin; an absolute url would skip that check. And never one of
// the sign-in pages themselves: a returnTo of /login (a redirect wrapped in a redirect) would send a
// person who has just signed in straight back to the login page, which looks like a login loop.

// the app's own sign-in pages, and the platform's auth service mounted on this origin
const AUTH_PATHS = ['/login', '/forgot-password', '/update-password', '/auth']

/** True when `path` (already relative to the app's base) is a sign-in page or below one. */
function pointsAtAuthPage(path: string): boolean {
  return AUTH_PATHS.some((auth) => path === auth || path.startsWith(`${auth}/`))
}

/**
 * The returnTo in `search`, made relative and checked, else `base` (the app root).
 * `origin` is the page's own origin and `base` is import.meta.env.BASE_URL: '/' at the app's own
 * domain, '/c/<appId>/' when path-hosted.
 */
export function resolveReturnTo(search: string, origin: string, base: string): string {
  const raw = new URLSearchParams(search).get('returnTo')
  if (!raw) return base
  let url: URL
  try {
    url = new URL(raw, origin)
  } catch {
    // unparseable: fall through to the app root
    return base
  }
  if (url.origin !== origin) return base
  const prefix = base.replace(/\/$/, '')
  const inApp = prefix && url.pathname.startsWith(`${prefix}/`) ? url.pathname.slice(prefix.length) : url.pathname
  if (pointsAtAuthPage(inApp)) return base
  return `${url.pathname}${url.search}${url.hash}`
}

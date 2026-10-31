// Where the app is mounted, in front of every path it routes. The engine bakes the mount
// path in as Vite's `base` (VITE_APP_BASE, see vite.config.ts) and the app reads it back as
// BASE_URL: '/' at its own domain, '/c/<appId>/' when path-hosted, './' in a relative build.
// The router's basename and every whole link the app hands out (a playbook's Copy link) are
// made from this one value, so they cannot drift apart. The trailing slash goes because
// react-router rejects '/a/b' against basename '/a/b/'.

/** '' at the domain root (or a relative build), else the mount path with no trailing slash. */
export function appBase(base: string = import.meta.env.BASE_URL): string {
  return base.startsWith('/') ? base.replace(/\/+$/, '') : ''
}

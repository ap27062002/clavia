// The Google Docs sidebar's settings (LB-1077), in one place.
//
// SIDEBAR ORIGINS. Google serves an add-on's sidebar page from an origin of its own,
// `https://n-<hash>-<n>-script.googleusercontent.com`, one per Apps Script deployment. Any Apps
// Script project, an attacker's too, gets an origin of that shape, so the pattern alone proves
// nothing: only the exact origins of our own deployments may frame this page and drive the
// document. They come from two places, joined:
//   - VITE_GDOCS_SIDEBAR_ORIGINS, comma separated, set on the build;
//   - SIDEBAR_ORIGINS_BY_MODE below, one list per build mode.
// Both are empty by default, and with no origin listed every hello is refused, so the pane shows
// its "not connected" state. How to find a deployment's origin: README.md, "Sidebar origins".
// The test page (/gdocs/dev, DEV only) uses the in-memory transport and needs no origin.

/** Our add-on deployments' sidebar origins, per Vite build mode. Exact origins only, no patterns. */
const SIDEBAR_ORIGINS_BY_MODE: Readonly<Record<string, readonly string[]>> = {
  development: [],
  production: [],
}

/** Splits a comma-separated list of origins, dropping blanks and anything that is not an https origin. */
export function parseOrigins(list: string | undefined): string[] {
  return (list ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => /^https:\/\/[^/\s]+$/.test(origin))
}

/**
 * TESTING ONLY: on these hosts, any Apps Script sidebar may frame the page (the person's decision of
 * 2026-11-27, so testers can each paste the add-on without a rebuild per address). It is decided
 * by the page's own address at run time, so the production app can never take it, whatever the
 * build. The cost on QA: any Apps Script add-on a tester installed could use that tester's QA Clavia
 * login and open Doc. Remove before customers use QA.
 */
const ANY_SIDEBAR_HOSTS: readonly RegExp[] = [/\.tensor-qa\.unifyapps\.com$/, /^localhost$/, /^127\.0\.0\.1$/]

/** The entry in the allowed list that stands for any Apps Script sidebar (testing hosts only). */
export const ANY_APPS_SCRIPT_SIDEBAR = 'https://*-script.googleusercontent.com'

/** Whether this page runs on a testing host that takes any Apps Script sidebar. */
export function anySidebarAllowedOn(hostname: string): boolean {
  return ANY_SIDEBAR_HOSTS.some((host) => host.test(hostname))
}

/** The origins allowed to frame this page as the Google Docs sidebar. */
export function sidebarOrigins(
  env: { MODE?: string; VITE_GDOCS_SIDEBAR_ORIGINS?: string } = import.meta.env,
  hostname: string = typeof window === 'undefined' ? '' : window.location.hostname,
): readonly string[] {
  const byMode = SIDEBAR_ORIGINS_BY_MODE[env.MODE ?? ''] ?? []
  const any = anySidebarAllowedOn(hostname) ? [ANY_APPS_SCRIPT_SIDEBAR] : []
  return [...new Set([...byMode, ...parseOrigins(env.VITE_GDOCS_SIDEBAR_ORIGINS), ...any])]
}

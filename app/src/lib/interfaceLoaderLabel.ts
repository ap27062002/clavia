// The words the app frame's own loader says while the platform reads the app's settings (LB-1363).
// The frame draws first, so on New Chat its words must be the chat's, or the screen shows two
// different loader names in turn. appBase() is the mount path the engine bakes in, so it is
// stripped before the route is read.

export const CHAT_LOADER_LABEL = 'Opening the chat…'
export const APP_LOADER_LABEL = 'Opening Clavia…'

/** New Chat's addresses: `/`, `/chat` and `/chat/c/<caseId>` (App.tsx routes). */
const NEW_CHAT = /^(?:\/chat(?:\/c\/[^/]+)?)?\/?$/

export function interfaceLoaderLabel(pathname: string, base: string = ''): string {
  const basePath = base.replace(/\/+$/, '')
  const path = basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname
  return NEW_CHAT.test(path || '/') ? CHAT_LOADER_LABEL : APP_LOADER_LABEL
}

// LB-462: a page left open across a publish still names the OLD hashed file of every chunk it
// has not loaded yet (Ask about RQ, the assistant, a viewer). The new build has replaced those
// files, so the import 404s and React shows "Something went wrong" — and Reload fixes it,
// because it fetches the current index.html. This does that reload once, by itself.
//
// One seam for the whole app: every `lazy` goes through lazyWithReload, a plain `import()` the
// person is waiting on goes through importWithReload, and Vite's own preload wrapper reports
// through the `vite:preloadError` listener installed once from App.tsx.
//
// Once per chunk, not forever: the failing chunk is remembered in sessionStorage, so if the
// same chunk fails again after the reload it is really missing, and the normal error screen
// shows. Nothing clears the mark on a later success: a page where one chunk is missing and
// another loads fine would then reload forever. A later publish names new files, so a stale
// chunk after it still gets its one reload.
import { lazy } from 'react'

// The browsers' own wording, not ours: Chromium, Firefox, Safari.
const STALE_CHUNK =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed/i

export const STALE_CHUNK_RELOAD_KEY = 'lb-stale-chunk-reload'

type Store = Pick<Storage, 'getItem' | 'setItem'>

export function isStaleChunkError(error: unknown): boolean {
  return error instanceof Error && STALE_CHUNK.test(error.message)
}

// The message names the chunk's URL (Chromium, Firefox, Vite's preload error). Safari's names
// none, so there it is once per session.
function chunkOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

// True when it reloaded. A store that cannot be read or written means no reload: without the
// mark, a really missing chunk would reload forever.
export function reloadOnceFor(error: unknown, store: Store | null, reload: () => void): boolean {
  const chunk = chunkOf(error)
  try {
    if (!store || store.getItem(STALE_CHUNK_RELOAD_KEY) === chunk) return false
    store.setItem(STALE_CHUNK_RELOAD_KEY, chunk)
  } catch {
    return false
  }
  reload()
  return true
}

function sessionStore(): Store | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

let reloading = false

function reloadPage(error: unknown): boolean {
  if (reloading) return true
  reloading = reloadOnceFor(error, sessionStore(), () => window.location.reload())
  return reloading
}

// Stays pending while the page reloads, so the screen keeps its loading state instead of
// flashing the error screen.
const untilReload = <T>() => new Promise<T>(() => {})

export function importWithReload<T>(load: () => Promise<T>): Promise<T> {
  return load().then(
    // Vite's preload wrapper resolves undefined once the listener below has taken the error.
    (module) => (reloading ? untilReload<T>() : module),
    (error: unknown) => {
      if (reloading || (isStaleChunkError(error) && reloadPage(error))) return untilReload<T>()
      throw error
    },
  )
}

export const lazyWithReload: typeof lazy = (load) => lazy(() => importWithReload(load))

// Vite's documented pattern (Load Error Handling): its preload wrapper dispatches this for a
// failed chunk or CSS file, and throws unless the event is cancelled. Cancel only when it
// reloads; on the second failure the error reaches the normal error screen.
export function installStaleChunkReload(): void {
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadPage(event.payload)) event.preventDefault()
  })
}

// The document editor's parts, loaded only when the DOCUMENT_EDITING switch is on (./documentEditing).
// The request's document is view only for now (VersionDocxView); the editor is kept, not removed,
// so turning the switch on brings it back unchanged. Each part is its own chunk: with the switch
// off nothing here is fetched, and the editor's code stays out of the app's first download.
//
// With the switch on, the request page and the chat's document panel call `preloadEditorParts` as
// they open, so the parts are there by the time a document is drawn. A part already loaded draws in
// the same render, as a plain import would: the page's effects that read the editor's element (the
// selection that starts a comment reads `pageRef` once) find it there. Only a part still loading
// leaves its place empty for a moment (Suspense, no fallback).
import OpeningNote from '@/clavia/shared/OpeningNote'
import { Suspense, lazy, useSyncExternalStore, type ComponentProps, type ComponentType } from 'react'
import { importWithReload } from '@/lib/lazyWithReload'
import { DOCUMENT_EDITING } from './documentEditing'

/** One part: its module, kept once loaded so it is drawn without Suspense from then on. */
function part<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
  let loaded: ComponentType<P> | null = null
  let loading: Promise<ComponentType<P>> | null = null
  const get = () =>
    (loading ??= importWithReload(load).then(
      (m) => (loaded = m.default),
      (failure: unknown) => {
        // tried again on the next use; the lazy load below says so on the page
        loading = null
        throw failure
      },
    ))
  const Lazy = lazy(async () => ({ default: await get() }))
  function Part(props: P) {
    const Loaded = loaded
    if (Loaded) return <Loaded {...props} />
    return (
      <Suspense fallback={<OpeningNote text="Opening the document…" />}>
        <Lazy {...(props as ComponentProps<typeof Lazy>)} />
      </Suspense>
    )
  }
  return { Part, preload: () => get().then(() => undefined), loaded: () => loaded !== null }
}

const editor = part(() => import('./LiveDocEditor'))
const snapshot = part(() => import('./SnapshotView'))
const docxPreview = part(async () => ({ default: (await import('@/clavia/shared/DocxPreview')).DocxPreview }))

/**
 * Fetches the editor's parts, with the switch on; nothing with it off. Called as the request page
 * and the chat's document panel open. A failure is left to the part's own load, on use.
 */
export function preloadEditorParts(): Promise<void> {
  if (!DOCUMENT_EDITING) return Promise.resolve()
  return Promise.all([editor.preload(), snapshot.preload(), docxPreview.preload()]).then(
    () => listeners.forEach((tell) => tell()),
    () => undefined,
  )
}

/** Every part is loaded, and draws in the same render. */
export const editorPartsLoaded = () => editor.loaded() && snapshot.loaded() && docxPreview.loaded()

// who waits for the parts: the request page arms its comment selection only once they are drawn
const listeners = new Set<() => void>()

/** The page may arm what reads the editor's element: the parts are loaded, or the switch is off. */
export const editorPartsReady = () => !DOCUMENT_EDITING || editorPartsLoaded()

/** Tells `onReady` when the parts have landed (useSyncExternalStore's subscribe). */
export function subscribeEditorParts(onReady: () => void): () => void {
  listeners.add(onReady)
  return () => listeners.delete(onReady)
}

/**
 * Whether the editor's parts are ready, re-read when they land. The page arms its comment selection
 * with it: armed before the editor's element exists, the selection would never be armed again.
 */
export function useEditorPartsReady(): boolean {
  return useSyncExternalStore(subscribeEditorParts, editorPartsReady, editorPartsReady)
}

/** LiveDocEditor (typing in place, Show changes, Accept and Reject). */
export const LiveDocEditor = editor.Part
/** SnapshotView (a version's typed words, read only). */
export const SnapshotView = snapshot.Part
/** DocxPreview (the editor-era Word preview, LB-140). */
export const DocxPreview = docxPreview.Part

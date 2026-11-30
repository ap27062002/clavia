// LB-1349: the request page reads the request, its thread and its documents again whenever the
// window gets focus or the tab comes back into view, whether or not an envelope on the request is
// out, so a note or any other change made in another tab shows as soon as the person looks at this
// one (Atlas LB-1349, case qa.access.intake-work.second-tab-sees-note). The browser needs the two
// listeners and the "only when it is visible" test named once, so the page and its test share them.

/**
 * Call `read` when the window gets focus again, and when the browser tab comes back into view.
 * A tab that goes hidden is not a read. The returned function removes both listeners.
 */
export function readOnReturn(read: () => void): () => void {
  const onVisibility = () => {
    if (document.visibilityState === 'visible') read()
  }
  window.addEventListener('focus', read)
  document.addEventListener('visibilitychange', onVisibility)
  return () => {
    window.removeEventListener('focus', read)
    document.removeEventListener('visibilitychange', onVisibility)
  }
}

// The canvas column: the split that resizes it, and whatever artifact is open in it. Which
// viewer draws the artifact is ArtifactViewer's one decision; this file knows no kinds.
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import ArtifactViewer from '@/clavia/artifact/ArtifactViewer'

/** The panel in the main grid, and the split before it that resizes it. */
export default function ArtifactPanel() {
  const open = useArtifactStore((s) => s.open)
  const close = useArtifactStore((s) => s.close)
  const setWidth = useArtifactStore((s) => s.setWidth)
  const { pathname } = useLocation()

  // moving to another page closes it, as the reference's go() does
  // only a change of page counts: opening for a route the router has not reached yet is not one
  useEffect(() => {
    const o = useArtifactStore.getState().open
    if (o && pathname !== o.route) close()
  }, [pathname, close])

  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const main = e.currentTarget.closest<HTMLElement>('.main')
    if (!main || e.button !== 0) return
    e.preventDefault()
    main.dataset.dragging = 'true'
    const right = main.getBoundingClientRect().right
    const move = (ev: PointerEvent) => {
      const w = Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360))
      main.style.setProperty('--artifact-w', `${w}px`)
    }
    const up = (ev: PointerEvent) => {
      delete main.dataset.dragging
      setWidth(Math.max(380, Math.min(right - ev.clientX, main.clientWidth - 360)))
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', up)
  }

  return (
    <>
      <div className="split" role="separator" aria-orientation="vertical" aria-label="Resize artifact panel" tabIndex={0} onPointerDown={drag} />
      <aside className="artifact-panel" aria-label="Artifact">
        {open && <ArtifactViewer artifact={open.artifact} />}
      </aside>
    </>
  )
}

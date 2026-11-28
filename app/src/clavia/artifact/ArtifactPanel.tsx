// The canvas column: the split that resizes it, and whatever artifact is open in it. Which
// viewer draws the artifact is ArtifactViewer's one decision; this file knows no kinds.
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import ArtifactViewer from '@/clavia/artifact/ArtifactViewer'
import { SPLIT_W, dragSplit } from '@/clavia/shared/splitDrag'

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
    if (!main) return
    dragSplit(e, main, {
      move: (w) => main.style.setProperty('--artifact-w', `${w}px`),
      end: (w) => setWidth(w),
      // the split is a 7px column of its own, so the conversation keeps 360 beside it (LB-1410)
      gutter: SPLIT_W,
    })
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

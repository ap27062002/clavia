// The canvas column: the split that resizes it, and whatever artifact is open in it. Which
// viewer draws the artifact is ArtifactViewer's one decision; this file knows no kinds.
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import ArtifactViewer from '@/clavia/artifact/ArtifactViewer'
import { SPLIT_W, canvasWidthStyle, clampCanvasWidth, dragSplit, keyCanvasWidth } from '@/clavia/shared/splitDrag'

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
    // with the chat's Comments open, their column sits right of the canvas and is not part of the room the two share
    const comments = main.dataset.comments === 'open' ? main.querySelector<HTMLElement>(':scope > .cc-panel') : null
    dragSplit(e, main, {
      // the same clamp(...) the kept width writes (Shell), so a drag ending on the kept width, which re-renders
      // nothing, does not leave a bare pixel width behind for a later resize to escape the shares (LB-2135)
      move: (w) => main.style.setProperty('--artifact-w', canvasWidthStyle(w)),
      end: (w) => setWidth(w),
      // the split is a 7px column of its own, taken out of the room the two share (LB-1410)
      gutter: SPLIT_W,
      trail: comments ? comments.getBoundingClientRect().width : 0,
      // the canvas takes 50% to 70% of that room and the chat the rest, 50% to 30%
      // (canvas.set-width.r.neither-side-may-be-squeezed-away, LB-2135)
      clamp: clampCanvasWidth,
    })
  }

  // The arrow keys move the line by a step and Home and End take it to that end's limit, within the same two
  // shares a drag is held to (canvas.set-width.r.the-keyboard-moves-the-line, LB-2050). The line answers them
  // only with the canvas open beside the conversation, and the width is written the way a drag ends.
  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const main = e.currentTarget.closest<HTMLElement>('.main')
    if (!main || main.dataset.artifact !== 'open' || main.dataset.expanded === 'true') return
    const panel = main.querySelector<HTMLElement>('.artifact-panel')
    if (!panel) return
    const comments = main.dataset.comments === 'open' ? main.querySelector<HTMLElement>(':scope > .cc-panel') : null
    const room = main.clientWidth - SPLIT_W - (comments ? comments.getBoundingClientRect().width : 0)
    const w = keyCanvasWidth(panel.getBoundingClientRect().width, e.key, room)
    if (w === null) return
    e.preventDefault()
    main.style.setProperty('--artifact-w', canvasWidthStyle(w))
    setWidth(w)
  }

  return (
    <>
      <div
        className="split"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize artifact panel"
        tabIndex={0}
        onPointerDown={drag}
        onKeyDown={key}
      />
      <aside className="artifact-panel" aria-label="Artifact">
        {open && <ArtifactViewer artifact={open.artifact} />}
      </aside>
    </>
  )
}

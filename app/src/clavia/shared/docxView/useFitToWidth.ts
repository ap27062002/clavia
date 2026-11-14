// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/useFitToWidth.ts).

import { useEffect, useState } from 'react'

const UNSCALED = { width: '100%', height: '100%' } as const

// Fixed physical page width (US Letter ≈ 876px incl. wrapper gutter) overflows narrow panels.
//
// The page lives in a sandboxed iframe on an opaque origin, so nothing inside it
// can be measured or restyled from out here. Scaling the <iframe> element itself
// is the only lever the parent has. Shrink only: blowing a page up past 100%
// just blurs the text, and Word's own fit-to-width stops there too.
//
// Deliberately not carbon's usual `useMeasure` from @react-hookz — it builds a
// ResizeObserver during render, which throws outright anywhere the API is
// missing (jsdom under jest, notably). Fit-to-width is an enhancement, so it
// has to be able to sit out rather than take the viewer down with it.
export function useFitToWidth(naturalWidth: number | undefined) {
  // The node is held in state, not a ref: the viewer renders nothing until the
  // docx finishes parsing, so a ref-keyed effect would fire while the container
  // is still unmounted and never look again. A state write re-runs it on attach.
  const [container, containerRef] = useState<HTMLDivElement | null>(null)
  const [containerWidth, setContainerWidth] = useState<number | undefined>(undefined)

  useEffect(() => {
    if (!container || typeof ResizeObserver === 'undefined') return undefined

    // Seeded before the observer so the very first paint is already scaled —
    // the observer's own initial callback lands a frame later, which is long
    // enough to see the page flash at full size and snap down.
    setContainerWidth(container.getBoundingClientRect().width)

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) setContainerWidth(entry.contentRect.width)
    })
    observer.observe(container)
    return () => {
      observer.disconnect()
    }
  }, [container])

  // whether the scale the page shows at is known (or cannot be: no ResizeObserver, no width to fit)
  const fitted = !naturalWidth || containerWidth !== undefined || typeof ResizeObserver === 'undefined'
  if (!naturalWidth || !containerWidth) {
    return { containerRef, frameStyle: UNSCALED, fitted }
  }

  const scale = Math.min(1, containerWidth / naturalWidth)

  // A panel wider than the page needs no transform: the frame stays page-wide
  // and auto margins center it, which keeps the frame's internal scrollbar
  // riding right beside the page instead of beached at the panel's far edge.
  if (scale === 1) {
    return {
      containerRef,
      fitted,
      frameStyle: {
        display: 'block' as const,
        marginInline: 'auto',
        width: naturalWidth,
        height: '100%',
      },
    }
  }

  return {
    containerRef,
    fitted,
    frameStyle: {
      width: naturalWidth,
      // The iframe is laid out at full size and only then shrunk, so its box
      // still reserves the unscaled height. Dividing gives back exactly one
      // container-height of visible page — without it the frame ends short and
      // the last stripe of the document is unreachable.
      height: `${100 / scale}%`,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
    },
  }
}

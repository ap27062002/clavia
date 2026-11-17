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
/**
 * The frame's scale and width (review of #770). The scale comes from the most common page width
 * (`naturalWidth`): shrink only, never past 1. A page wider than that (a landscape section,
 * `widestWidth`) keeps the same scale: when the panel has room, the unscaled frame widens up to it;
 * otherwise the frame stays `naturalWidth` wide and the wider page scrolls sideways inside it
 * (FRAME_STYLE's safe center keeps its left edge reachable). So one landscape page never shrinks
 * every portrait page, as Word never does.
 */
export function fitFrame(naturalWidth: number, widestWidth: number | undefined, containerWidth: number): { scale: number; width: number } {
  const scale = Math.min(1, containerWidth / naturalWidth)
  if (scale < 1) return { scale, width: naturalWidth }
  return { scale, width: Math.max(naturalWidth, Math.min(containerWidth, widestWidth ?? naturalWidth)) }
}

export function useFitToWidth(naturalWidth: number | undefined, widestWidth?: number) {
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

  const { scale, width } = fitFrame(naturalWidth, widestWidth, containerWidth)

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
        width,
        height: '100%',
      },
    }
  }

  return {
    containerRef,
    fitted,
    frameStyle: {
      width,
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

---
slice: slice.lb-892-divider-overlap-clamp
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: feature
---

# Today: the split was `clientX / innerWidth`, with no pixel floor under either pane

The code was read on branch fix/lb-892-divider-overlap-clamp, merge base origin/main 903e41d9.

## 1. The ask
> Atlas LB-892, "Document Page - UI messup": "On full stretch on the left side, the fields view
> messes up completely, with the preview side overlapping text."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-divider-keeps-25-to-75-percent.no-pixel-floor-and-innerWidth-based | rule-differs | legal-repository-document.r.the-divider-keeps-25-to-75-percent | the drag handler read `e.clientX / innerWidth`, the whole window rather than the divider's own host; the 25%-75% bound has no pixel floor, so a narrow window (or the host simply not starting at the window's left edge) could still make one side thinner than its own content needs |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | the drag effect's `move` computed `pct = e.clientX / innerWidth * 100`, clamped only to `[MIN_SPLIT, MAX_SPLIT]` (25, 75); the keyboard handler used the same plain clamp |
| fe:clavia/repository/repository.css | `.rqp.rp-doc` sets `grid-template-columns: var(--rp-split, 48%) 6px minmax(0, 1fr)` with no `min-width: 0` on `.rqp-left`, so a CSS Grid item's default min-content floor could force the fields column wider than the split it was given, and no `overflow: hidden` on it to crop whatever didn't fit |
| fe:components/FileViewer.tsx | `useZoomToFit` already scales a PDF/DOCX page down to the room it is given — not itself the bug; read to confirm the preview side has no fixed minimum of its own that this ticket needed to touch |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | the split is computed from the divider's own host's `getBoundingClientRect`, never `innerWidth` | legal-repository-document.r.the-divider-keeps-25-to-75-percent | yes |
| t.02 | the split is held inside 25%-75%, AND inside a 280px floor under the fields pane and a 320px floor under the preview, so neither side's own content can be squeezed enough to overlap the other | legal-repository-document.r.the-divider-keeps-25-to-75-percent | yes, with the floors as an addition on top of the already-agreed bound |
| t.03 | at ordinary (desktop) widths, where neither floor is tighter than 25%/75%, the drag, Home, End, arrow-key and double-click behaviour is unchanged | proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored | yes, confirmed with the pure `clampSplit`/`splitPercentFor` tests |
| t.04 | the fields pane itself can now shrink to the split it is given (`min-width: 0`) and crops rather than overflows (`overflow: hidden`/`overflow-x: hidden`) whatever still doesn't fit, so the worst case at an extreme is wrapped or clipped text, never the preview overlapping it | feat.repository-details.scope.layout | yes |

## 4. Already true?
Answer: no — reproduced live (a narrow window, dragged to each extreme): before this change,
dragging past 90% of the host's width stopped at a plain 75% with no containment, squeezing the
preview to an unreadable thumbnail; dragging to 5% of a narrow host's width stopped at a plain
25% with no containment, hiding several field values entirely (the value column collapsed near
0 width) and adding a horizontal scrollbar the design does not call for.

## 5. Open points
The already-agreed proof (`proof.repository-details-divider-stays-25-to-75-resets-and-is-not-
stored`) tests the drag to 90%/10% landing exactly at 75%/25%. The new pixel floors only change
that landing spot when the host is narrower than roughly 1280px (right floor) or 1152px (left
floor) — at an ordinary desktop width the floors never engage and the proof's own numbers are
untouched (confirmed by this slice's own `clampSplit` tests). Whether the proof's scenario should
be widened to also cover a narrow host is a question for a write-proofs pass, not decided here.

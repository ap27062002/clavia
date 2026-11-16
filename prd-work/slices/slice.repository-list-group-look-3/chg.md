---
slice: slice.repository-list-group-look-3
title: LB-851, LB-853: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.repository-list-group-look-3
why: target text kept; the code must follow it (gap rows rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-stroke-bold, rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.stays-highlighted)
decisions: []
added: []
changed: [legal-repository-document.r.the-group-button-shows-it-is-on]
removed: []
```

LB-851 and LB-853 (Hitansh Chandra, 16 Nov), sent back a third time after #654/#664/#670/#672:
1. "Not resolved, check the icons" — the Group button's two boxes were the design's own shape but
   a 16-grid rescale of its 24-grid numbers, which rounded the stroke about 15% bolder than the
   design's. `GroupButtonIcon` now draws the prototype's own `RP_ROWS` numbers (repository.js)
   verbatim, on the design's own 24-grid, so the stroke and the gap between the boxes match exactly.
2. "after selecting group by option the Group Feature remains highlighted, it should not be. It
   should behave like the filter options." — `.rp-group.is-on` kept a sunk fill the book's current
   text asks for ("a filled light button while grouped"); every filter chip's own `is-on` (clavia.css
   `.mx-dd.is-on`) carries no background. The Group button is brought in line with that. The book
   rule has not yet been updated to match this newer instruction (it still says "a filled light
   button while grouped") — flagged as a follow-up rather than edited here.
3. LB-853 points 1-3 (group header icon size/boldness, row indentation, pdf/doc icons) were checked
   against the prototype in a real browser and already match pixel-for-pixel — no code change there.

LB-853 point 4, the Name column, is its own slice (slice.repository-list-name-column-cap): its gap
row's feature (feat.repository-list.scope.table) differs from this slice's
(feat.repository-list.scope.group), and a slice names one feature.

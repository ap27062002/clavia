---
slice: slice.repository-list-group-look-3
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: bug
---

# Today: the Group button's own numbers, and its lingering fill

The code was read on branch fix/lb-851-853-group-design-2, merge base origin/main 53faf232.

## 1. The ask
> Hitansh Chandra, LB-851, 16 Nov: "Not resolved, check the icons." (earlier: "there should be a
> bit more space between the rectangles... please check the design and match it"). "Also in live
> app, after selecting group by option the Group Feature remains highlighted, it should not be. It
> should behave like the filter options."
> Hitansh Chandra, LB-853, 16 Nov, points 1-3 (point 4, the Name column, is its own slice —
> slice.repository-list-name-column-cap): "1. Group Head icon size and boldness does not match
> design 2. Indentation of each row inside group does not match design 3. The pdf and doc in live
> app looks good (so don't change that)."

The design reference is the live prototype, Clavia (https://clavia-ten.vercel.app); when it and
the repo's `prototype/` differ, the live one wins (CLAUDE.md). The live deploy currently cannot
reach the Repository screen at all — its bundle still shows the old Vault, with no "Repository" or
`rp-` class anywhere in it — so `prototype/src/repository.js`/`repository.css` (run locally) is the
only reachable copy of the design; see "Open points" below.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-stroke-bold | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | `GROUP_BUTTON_BOXES` is the prototype's 24-grid `RP_ROWS` rescaled onto a 16-grid, with `strokeWidth="1.3"` picked to look close; the design's own stroke is 1.7 of 24, about 15% thinner once both are compared at the same displayed size |
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.stays-highlighted | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | `.rp-group.is-on` sets `background: var(--bg-sunk)`, a persistent fill; a filter chip's own `.mx-dd.is-on` (clavia.css) sets no background at all |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/marks.tsx | `GROUP_BUTTON_BOXES`, `GroupButtonIcon` (the Group button's two-box picture) |
| fe:clavia/repository/repository.css | `.rp-group.is-on` (the button's "on" look) |
| prototype/src/repository.js, prototype/src/repository.css | the design's own numbers: `RP_ROWS` (the Group button's boxes), `RP_IC` (its wrapper: 24 viewBox, stroke 1.7), `.rp-group.is-on` (background: var(--bg-sunk) — the design's OWN css still keeps the fill the PM now says to drop) |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | `GroupButtonIcon` now draws `viewBox="0 0 24 24"`, `strokeWidth="1.7"`, and `GROUP_BUTTON_BOXES` is the prototype's own numbers (`{x:3.75,y:4.1,w:16.5,h:6.75}`, `{x:3.75,y:13.1,w:16.5,h:6.75}`, `rx:1.9`), read back from a real render: `stroke-width` computed 1.7px, matching the prototype's own rendered Group button pixel for pixel (measured in both at the same 15px display size) | legal-repository-document.r.the-group-button-shows-it-is-on | yes |
| t.02 | `.rp-group.is-on` no longer sets `background` or `box-shadow`; a real render shows `background-color: rgba(0,0,0,0)` once a grouping is chosen and its menu closes, with only `color`/`font-weight` carried, matching `.mx-dd.is-on` | legal-repository-document.r.the-group-button-shows-it-is-on | yes |

LB-853 points 1-3 (group header icon size and boldness, row indentation, the pdf/doc file icons)
were measured against `prototype/src/repository.css`/`marks.tsx` in a real browser and already
match: `.rp-grp-ic` is 20x20, color `#B5B0A7`, `stroke-width` 1.4px in both; `.pb-row.is-in-grp
.pb-td-name` is `padding-left: 46px` in both. No claim, no change.

## 4. Already true?
Answer: no, for t.01-t.02 (see "Code read"). Already true: LB-853 points 1-3 (verified, no change).

## 5. Open points
The live Vercel prototype could not be read for this slice — opening `#repository` (or `#vault`,
the route the Repository took over, per prototype/README.md) threw `Uncaught SyntaxError:
Identifier 'RP_ROWS' has already been declared` (repository-data.js's own `RP_ROWS`, the seed
rows, collides with repository.js's `RP_ROWS`, the Group button's SVG path, at the top level of
two separate `<script>` tags), which stops `repositoryView` from ever being defined and the route
falls back to Home. This reproduces the same way on the repo's local `prototype/` (`node
dev-server.mjs`) before any fix, and explains why the live bundle shows no "Repository" or `rp-`
string at all. Not fixed here (`prototype/` is out of this slice's scope: app/src only); flagged as
a follow-up — `prototype/src/repository.js`'s `RP_ROWS` constant needs its own name.
No one-way door is touched: nothing stored, no message to a real person, no permission change.

---
slice: slice.repository-list-group-look-4
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: bug
---

# Today: the Group button and group headers copy the prototype, not the linked design

The code was read on branch fix/lb-851-853-group-look, merge base origin/main 84412c35.

## 1. The ask
> Hitansh Chandra, LB-851: "Yes, match design"; "Still not the correct icon, there should be a bit
> more space between the rectangles... please check the design and match it"; after #711 is
> merged, still "Not resolved, check the icons".
> Hitansh Chandra, LB-853: "yes recommended option"; "Group Head icon size and boldness does not
> match design".

The design is the one both tickets link: claude.ai artifact GfeqU2oHL3dD9dk2T2Jesz,
`project/Main.dc.html`. #711 measured against `prototype/src/repository.js` instead, which differs.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.design-numbers | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | Group boxes 16.5x6.75, 2.25 apart, rx 1.9, faint until grouped; chosen menu option bold; x 28px faint |
| rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.design-numbers | rule-differs | legal-repository-document.r.a-group-header-says-its-name-and-count | header pictures 20px, 20-grid, stroke 1.4, #B5B0A7; chevron 16-grid stroke 1.6; gaps 10px; count 12.5px, -3px |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/marks.tsx | `GROUP_BUTTON_BOXES`, `GroupButtonIcon`, `GROUP_PICTURE_PATHS` |
| fe:clavia/repository/RepositoryListScreen.tsx | `GroupChev`, `GroupKindIc`, the Group menu |
| fe:clavia/repository/repository.css | `.rp-group-ic`, `.rp-gopt`, `.rp-gx`, `.rp-grp-in`, `.rp-grp-ic`, `.rp-grp-n` |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | the Group button draws `rect x=3.5 y=4/14 w=17 h=6 rx=1.5`, icon `rgb(107,104,98)`; the menu is 232px, the chosen option `rgb(244,242,239)` at weight 400, its x 26x26 radius 6 `#6B6862` (read back in a real browser) | legal-repository-document.r.the-group-button-shows-it-is-on | yes |
| t.02 | a group header draws the design's 24-grid building / layers paths, 24x24, stroke 1.25, `rgb(189,183,173)`; chevron 0, picture +22, name +54 (14px/600), count +8 (12px/18px); rows under it 46px in (read back in a real browser, grouped by Counterparty and by Type) | legal-repository-document.r.a-group-header-says-its-name-and-count | yes |

## 4. Already true?
Answer: no, for t.01-t.02 before this change. Already true and unchanged: the 46px row indent, the
dividers, the bold name, no fill on the Group button once grouped, the pdf/doc tiles.

## 5. Open points
The repo `prototype/` still draws the old Group picture; open PR #712 touches the same code, so it
is left to a follow-up. A group header's grey fill on hover is not in the design; it is not in
either ticket and is left as is. No one-way door: look only.

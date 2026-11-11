---
slice: slice.legal-document-toolbar-more-menu
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb583
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the live document's ⋯ menu draws see-through and can be cut off

The code was read on origin/main 3424187f, before PR #476 (LB-270, Intake QA). On main the toolbar's ⋯
button in `app/src/clavia/intake/LiveDocEditor.tsx` opened the menu with
`const host = e.currentTarget.closest('.cv-app') ?? document.body` and
`{ top: r.bottom + 4, left: Math.max(8, r.right - 260), host }`, portaled into that host; the sheet gave
`.rqp-tb-menu` `z-index: 30` and a box-shadow ring but no border of its own. A nearer `.cv-app` could
become the host, so the menu took that pane's box and colours, could be clipped by it, and never moved to
stay inside the window. The claims quote the PR's code.

## 1. The ask
> Word editor "⋯" menu: no background over the page, and cut off at the edge

(Atlas LB-583, a child of LB-270 "Intake QA | Identified Issues".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.live-doc-more.own-surface | rule-differs | screen.request-page.live-doc-more | the ⋯ menu was drawn in the nearest .cv-app at z-index 30 with no border, so it could draw see-through, be clipped by a pane, or run past the window |

Seeds given to find_touched.py: screen.request-page.live-doc-more (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.live-doc-more | screens/part-4-requests.md | changes | seed and gap row; its text is kept and the menu must be whole and readable | t.01, t.02, t.03 |
| legal-document.accept-reject-change | part-4-requests/legal-document/accept-reject-change.md | reads | added by reader: the action the menu's items run; unchanged | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | added by reader: the toolbar, its ⋯ button, `moreMenuBox` and the menu |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.rqp-tb-menu`, the menu's surface |
| fe:clavia/intake/moreMenuBox.test.ts | n/a | n/a | yes | added by reader: new in this PR; where the menu opens at the window's edges |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The menu's items are unchanged: Accept all Clavia changes and the rest, then Show clean copy or Show all markup. | screen.request-page.live-doc-more | fe:clavia/intake/LiveDocEditor.tsx "<b>{clean ? 'Show all markup' : 'Show clean copy'}</b>" | yes |
| t.02 | The menu is now always drawn on the page body and carries the app's colours itself, with its own border and shadow, above the panes. | screen.request-page.live-doc-more | fe:clavia/clavia.css ".rqp-tb-menu { position: fixed; z-index: 420;" | yes |
| t.03 | Where it opens is worked out from the button and the window: it moves left at the window's edge, opens above the button when there is little room below, and scrolls only when the window is too short; a window resize closes it. | screen.request-page.live-doc-more | fe:clavia/intake/LiveDocEditor.tsx "export function moreMenuBox(" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the menu's place is local state; nothing stored | 0 |
| used-by | grep for `rqp-tb-menu` and `moreMenuBox` in app/src: LiveDocEditor.tsx, its test and clavia.css only | 0 |
| history | the items run the same calls as before; the look writes nothing | 0 |
| timer | none | 0 |
| shared-code | none: the toolbar is LiveDocEditor's own | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None found.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None for this change: the row names the menu and its items, and is silent on how it is drawn (t.02, t.03).

## 7. Already true?
Answer: no
- On main the menu could draw see-through, be clipped or run past the window (t.02, t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The screens row still says "target, no code yet" though the menu is built; write-back should give it its code source. Not part of this fix. | no | t.01 |

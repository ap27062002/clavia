---
slice: slice.canvas-request-card-fits-narrow
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb588
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a long value runs past the request card when the chat's canvas is narrow

The code was read on origin/main 3424187f, before PR #476 (LB-270, Intake QA). Two faults, both in how
the request card beside a Submit with AI chat is laid out:

- On main, `FieldText` in `app/src/clavia/intake/common.tsx` drew its value in
  `<button className="pb-st mx-st mx-st-btn" ...>`, and `.pb-st` carries `white-space: nowrap`, so a free-text
  value held one line.
- On main, `clavia.css` laid the docked canvas out beside the chat's Comments with
  `grid-template-columns: minmax(0, 1fr) 7px minmax(0, calc(var(--artifact-w) * 0.75)) var(--comments-w);`:
  a quarter off its width and no floor.

The claims quote the PR's code, which keeps the same parts and adds what is said.

## 1. The ask
> Chat request preview: a long text value (Purpose) should wrap inside the card at every panel width

(Atlas LB-588, a child of LB-270 "Intake QA | Identified Issues". Found again in the browser check: with
the chat's Comments open, a canvas dragged to 380 pixels was drawn 285 pixels wide, and its values broke
letter by letter, on main too.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-artifact.edit-row.value-wraps | rule-differs | screen.request-artifact.edit-row | a long text value held one line wider than its column and ran past the card's edge |
| rule-differs:canvas.set-width.r.neither-side-may-be-squeezed-away.beside-chat-comments | rule-differs | canvas.set-width.r.neither-side-may-be-squeezed-away | beside the chat's Comments the docked canvas took 75% of its width with no floor, so it went under 380 pixels |

Seeds given to find_touched.py: screen.request-artifact.edit-row, canvas.f.width.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-artifact.edit-row | screens/part-4-requests.md | changes | seed and gap row; its text is kept and the value must fit the card | t.01, t.02 |
| canvas.f.width | part-1-chat/canvas/00-about.md | reads | seed; the width the docked canvas starts from beside the Comments | t.03 |
| canvas | part-1-chat/canvas/00-about.md | not touched | a row of the thing; the fix changes only the layout | n/a: the fix changes only the layout |
| canvas.set-width.r.neither-side-may-be-squeezed-away | part-1-chat/canvas/set-width.md | changes | added by reader: gap row; its text is kept and the Comments layout must keep its 380 pixel floor | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/common.tsx | n/a | n/a | yes | added by reader: `FieldText`, a row's text value and its edit box |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | yes | added by reader: the request card beside the chat, which draws each row's value |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the request page's own text values, the other user of FieldText |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.pb-st`, `.mx-st-text`, and `.main[data-comments="open"]`'s columns |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every editable row of the card is drawn through the same value control. | screen.request-artifact.edit-row | fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "<EditValue row={row} edit={edit} busy={busy}" | yes |
| t.02 | A text value's button kept the status pill's `nowrap` on main, so it ran past the card when narrow; it now wraps inside its column. | screen.request-artifact.edit-row | fe:clavia/clavia.css ".mx-st-text { min-width: 0; max-width: 100%; white-space: normal;" | no |
| t.03 | Beside the chat's Comments the docked canvas gives up a quarter of its width; on main nothing held it at 380 pixels, and now it never goes under 380 while the chat keeps 360. | canvas.set-width.r.neither-side-may-be-squeezed-away | fe:clavia/clavia.css "minmax(0, min(max(380px, calc(var(--artifact-w) * 0.75))" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the fix is layout only; nothing stored is read or written | 0 |
| used-by | grep for `FieldText` in app/src: the request card and the request page; `.mx-st-text` is on FieldText only | 1 |
| history | none: layout writes nothing | 0 |
| timer | none | 0 |
| shared-code | counted under used-by (h.01) | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the request page | FieldText | common.tsx | the request page's own text values now wrap too, inside their column, which is the same fix there | screen.request-artifact.edit-row | fe:clavia/intake/RequestPage.tsx "label=\"Counterparty name\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | screen.request-artifact.edit-row | every row shows its value in the card | on main a long text value ran past the card's edge | wrong-fact |
| d.02 | t.03 | canvas.set-width.r.neither-side-may-be-squeezed-away | the canvas is never under 380 pixels | on main, beside the chat's Comments, it was drawn at 75% of its width, 285 pixels for a 380 pixel canvas | wrong-fact |

## 7. Already true?
Answer: no
- On main the value ran past the card (t.02) and the canvas went under 380 pixels beside the Comments (t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open for this slice.

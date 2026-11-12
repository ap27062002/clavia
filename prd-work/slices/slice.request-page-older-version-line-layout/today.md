---
slice: slice.request-page-older-version-line-layout
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-version-line-layout
made_at: 2026-11-12T06:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the older version's line is cut at its foot and its links wrap

Read on origin/main. On a version shown with its typed words (LB-590), the line above the page reads "This is what v1
said after edits…" with Show as uploaded and Back to v2. The links had no rule to keep them whole, so the long sentence
squeezed them onto two lines each, and the read-only toolbar under it (`.rqp-tb`, with a -24px top margin so it reaches
the pane's top edge) was pulled up over the line's foot. The same toolbar under the read-only reason bar already had
that margin taken off; this line did not.

## 1. The ask
> why does the banner look like this fix it pls

(Vinay Khatri, 12 Nov 2026, with a screenshot of the line on v1 after edits.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.back-to-latest.line-layout | rule-differs | screen.request-page.back-to-latest | the line's links wrapped and the toolbar covered its foot |

Seeds given to find_touched.py: screen.request-page.back-to-latest.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.back-to-latest | screens/part-4-requests.md | reads | seed and gap row; the row is right, the CSS follows it | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | n/a | n/a | yes | `.rqp-old` (the line), `.rqp-tb` (the read-only toolbar) |
| fe:clavia/intake/SnapshotView.tsx | n/a | n/a | yes | draws the toolbar (Show clean copy) inside `.rqp-live-wrap` right after the line |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The line's links stay on one line each, and its words wrap. | screen.request-page.back-to-latest | fe:clavia/clavia.css ".rqp-old > .mx-link { flex: none; white-space: nowrap; }" | yes |
| t.02 | The read-only toolbar under the line starts below it. | screen.request-page.back-to-latest | fe:clavia/clavia.css ".rqp-old + .rqp-live-wrap > .rqp-tb { margin-top: 0; }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored | 0 |
| used-by | grep for rqp-old in app/src: RequestPage.tsx only | 1 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | `.rqp-tb` is the editor's toolbar too; the new rule only applies right after `.rqp-old` | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the line | the toolbar | clavia.css | nothing: the editor's toolbar on the newest version has no `.rqp-old` before it | screen.request-page.back-to-latest | fe:clavia/clavia.css ".rqp-live-bar.is-ro + .rqp-live-wrap > .rqp-tb { margin-top: 0; }" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the line was cut and its links wrapped. The branch follows the row (t.01, t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.

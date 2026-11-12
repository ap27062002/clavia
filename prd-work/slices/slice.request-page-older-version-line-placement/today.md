---
slice: slice.request-page-older-version-line-placement
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-version-line-placement
made_at: 2026-11-12T06:50:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the older version's line sits above the typed-words view's toolbar

Read on origin/main. On a version shown with its typed words, the request page drew the version's line ("This is what
v1 said after edits…", Show as uploaded, Back to v2) before the typed-words view, and that view starts with its own
toolbar (Show clean copy), so the toolbar came between the line and the page.

## 1. The ask
> can we move this … downward below the Show clean copy tab fix this

(Vinay Khatri, 12 Nov 2026, with a screenshot.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.back-to-latest.line-under-toolbar | rule-differs | screen.request-page.back-to-latest | the line was drawn above the view's toolbar |

Seeds given to find_touched.py: screen.request-page.back-to-latest.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.back-to-latest | screens/part-4-requests.md | reads | seed and gap row; the code places the line under the toolbar | t.01, t.02, t.03 |
| screen.request-page.read-only-reason | screens/part-4-requests.md | reads | the same placement for the newest version's read-only reason | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | builds the version's line and the pane |
| fe:clavia/intake/SnapshotView.tsx | n/a | n/a | yes | the typed-words view: its toolbar, loading and failed states, and the page |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On the typed words the line is drawn by the view, under its toolbar and above the page. | screen.request-page.back-to-latest | fe:clavia/intake/RequestPage.tsx "notice={at !== latestI ? oldLine : null}" | yes |
| t.02 | It shows while the words load and when they cannot be read, so Show as uploaded is always there. | screen.request-page.back-to-latest | fe:clavia/intake/SnapshotView.tsx "// the version's line shows while the words load and when they cannot, so Show as uploaded is always there" | yes |
| t.04 | The newest version's read-only reason (Only the legal team edits this document) is drawn by the read-only editor under its toolbar for a reader outside legal; with no editor (the Word preview: locked, signed, no editable doc) it stays above the page. | screen.request-page.read-only-reason | fe:clavia/intake/RequestPage.tsx "notice={editWhy && at === latestI ? readOnlyLine : null}" | yes |
| t.03 | Any other older version keeps the line at the top of the pane. | screen.request-page.back-to-latest | fe:clavia/intake/RequestPage.tsx "{at !== latestI && !(snapEdits && doc.artifactId) && oldLine}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored | 0 |
| used-by | grep for SnapshotView in app/src: RequestPage.tsx only | 1 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | the line's buttons (Show as uploaded, Back) are the same element, moved | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the line sat above the toolbar. Checked on localhost: toolbar ends 104px, line 122 to 179px, page 193px.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.

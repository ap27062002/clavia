---
slice: slice.lb-1367-view-count-keeps-its-room
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1367-reader
made_at: 2026-11-28T19:00:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the view's count keeps its room, so the filter bar does not move

## 1. The ask
Atlas LB-1367, filed from the automated QA run of 2026-11-28, severity Normal, Type Bug, Dev Category UI.
Reproduced on the local dev server against QA, 2026-11-28.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-intake-list-counts-what-the-server-counts.count-moves-the-bar | rule-differs | legal-request.r.the-intake-list-counts-what-the-server-counts | the count beside the view's name took only the width of its digits, so when 452 replaced the faint 0 the filter buttons moved right by about 17 px (Atlas LB-1367, QA run 2026-11-28) |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request.r.the-intake-list-counts-what-the-server-counts | part-4-requests/legal-request/00-about.md | changes | seed; the book says: while a view's first count read is still out its place beside the view's name says 0 | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | draws the view picker with its count |
| fe:clavia/clavia.css | n/a | n/a | yes | styles the view picker and its count |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The count shows 0 while its read is out and the number once it answers, in the same place. | legal-request.r.the-intake-list-counts-what-the-server-counts | fe:clavia/intake/IntakeListScreen.tsx "{n ?? last.current ?? 0}" | yes |
| t.02 | The count's box is only as wide as its digits, so a 3-digit answer pushes every filter button to its right. | legal-request.r.the-intake-list-counts-what-the-server-counts | fe:clavia/clavia.css ".mx-drops .mx-dd.is-view { margin-left: -10px; }" | no |

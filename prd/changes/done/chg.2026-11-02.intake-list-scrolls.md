---
id: chg.2026-11-02.intake-list-scrolls
kind: change
title: The Intake list loads as you scroll, not page by page
status: done
---

# The Intake list loads as you scroll, not page by page

## 1. Why
Harshal Kotti asked on 2026-11-02 for the Intake and Playbooks lists to load as you scroll instead of page by page (`prd-work/pm/request-2026-11-02-infinite-scroll-lists.md`). The book had **missed** this: `feat.intake-list.scope.paging` said "one page of requests at a time, with Previous and Next", and its only source was the app's own code. Neither the prototype nor any PM answer asked for pages. The rows now say what the PM asked for, with the request lines as their source. PR #202 builds it.

The Playbooks list has no page in the book: `part-2-playbooks/` is empty. Its half of the request is written in `prd-work/findings.md` (f.2026-11-02-playbooks-list-has-no-page) until that part is written.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.paging | changed | part-4-requests/feature-intake-list.md | loads as you scroll, newest Created on first, 25 at a time, one batch read ahead; no page number in the address, no count line |
| feat.intake-list.step.page | changed | part-4-requests/feature-intake-list.md | scroll down; the next requests are already there |
| target.intake-list-page | changed | part-0-front/goals-duties-cost.md | still 25 rows per read, now one read per batch as you scroll |
| screen.intake-list.list-end | added | screens/part-4-requests.md | the end of the table coming into reach starts the next read; shows Loading more… or Retry only while it waits or fails |
| screen.intake-list.prev-page | changed | screens/part-4-requests.md | gone from the code, on purpose |
| screen.intake-list.next-page | changed | screens/part-4-requests.md | gone from the code, on purpose |
| legal-request.r.the-intake-list-counts-what-the-server-counts | changed | part-4-requests/legal-request/00-about.md | no count line under the table any more; a count keeps its last number while it is read again, and says 0 before any has answered |
| legal-request.r.the-intake-list-loads-in-three-reads | changed | part-4-requests/legal-request/00-about.md | the address holds view, filters and search, never the scroll |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.intake-list-scrolls
why: the PM asked for the Intake list to load as you scroll; the paging row quoted only the code
decisions: []
added: [screen.intake-list.list-end]
changed: [feat.intake-list.scope.paging, feat.intake-list.step.page, target.intake-list-page, screen.intake-list.prev-page, screen.intake-list.next-page, legal-request.r.the-intake-list-counts-what-the-server-counts, legal-request.r.the-intake-list-loads-in-three-reads]
removed: []
```

The rows are on their pages.

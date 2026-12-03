---
slice: slice.lb-2124-templates-versions-mark-the-one-on-show
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2124
made_at: 2026-12-03T11:00:00Z
status: draft
slice_kind: bug
---

# Today: Versions marks no row while the latest version is on show

The code was read on origin/main (4d6296d73).

## 1. The ask
> Templates: Versions does not mark the version on show

(Atlas LB-2124, reported by Vinay Khatri on 3 Dec 2026: the current version should be marked, as the prototype draws it.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.template-page.versions.lb-2124 | rule-differs | screen.template-page.versions | a row is marked only while an older version is open; while the latest is on show no row is marked |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.template-page.versions | screens/part-3-templates.md | reads | Name ▾ → Versions ▸, the list of every version; the code must follow it | t.01 |
| legal-template-version.r.every-published-version-is-kept-and-opens-read-only | part-3-templates/legal-template-version/00-about.md | reads | its source: pm:request-2026-11-26-templates.md "the one on show marked." | t.01 |
| legal-template-version.r.the-words-for-a-clavia-version | part-3-templates/legal-template-version/00-about.md | reads | the words "· by Clavia" stay: a PM answer (Hitansh Chandra, 2026-11-28) | n/a: unchanged |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/page/versions/versionsEntries.tsx | n/a | n/a | yes | marks a row when viewing holds its number; the latest copy leaves viewing empty |
| proto:src/artifacts.js | n/a | n/a | yes | titleMenu marks the current index, the latest when none is picked |

## 4. Claims
| id | claim | source |
|---|---|---|
| t.01 | A row is marked only when an older version is open | fe:clavia/templates/page/versions/versionsEntries.tsx "on={viewing?.number === r.n}" |

## 5. Bug class
Code error: the PM's request marks the one on show, and the prototype marks the latest while none is picked.

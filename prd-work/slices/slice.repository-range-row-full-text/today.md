---
slice: slice.repository-range-row-full-text
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1431
made_at: 2026-11-28T12:00:00Z
status: draft
slice_kind: bug
---

# Today: a long date range is cut on the menu row with no full text

The code was read on origin/main (dbbc6c6fb).

## 1. The ask
> The chip reads the whole range. The menu's last row reads 1 Jan 2026 – 31 De and stops. Pointing at it shows nothing more.

(Atlas LB-1431, from the automated QA run of 2026-11-28, case qa.ui.repository-list.calendar-range-across-years-label.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.a-custom-range-includes-both-ends.long-range-full-text | rule-differs | legal-repository-document.r.a-custom-range-includes-both-ends | a long range is cut with … on the End date menu's last row and pointing at it shows nothing more |

Seeds: legal-repository-document.r.a-custom-range-includes-both-ends (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.a-custom-range-includes-both-ends | part-6-vault/legal-repository-document/00-about.md | reads | seed: "the Custom range… row shows the range" | t.01 |
| legal-repository-document.r.dates-read-d-mon-yyyy | part-6-vault/legal-repository-document/00-about.md | reads | the range reads d Mon yyyy | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | main | main | yes | the End date chip's menu, its Custom range… row |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Custom range… row's words span cuts a long range with … and carries no title. | legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/RepositoryListScreen.tsx "rangeLabel(value.from, value.to) : 'Custom range…'" | no |

## 5. Bug class
Code error: the book is right. Fix: the row's words carry the whole range as their title, so a range cut with … shows in full on pointing at it.

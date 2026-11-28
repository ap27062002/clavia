---
slice: slice.playbooks-list-reveal-25
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1419
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: the Playbooks list draws 50 rows first, not 25

The code was read on origin/main (03ff5ec62). The bug was seen by the automated QA run against QA.

## 1. The ask
> The Playbooks list shows 50 rows on open, before any scroll. The book says 25 at a time.

(Atlas LB-1419, from the automated QA run of 2026-11-28, case qa.ui.playbooks-list.long-content-scroll-in-by-25.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time.first-draw-50 | rule-differs | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | 50 rows drawn before any scroll |

Seeds: obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | part-2-playbooks/obj-lb-playbook/00-about.md | reads | seed: "draw 25 rows at a time as the person scrolls, with no line under the table that says how many" | t.01, t.02 |
| feat.playbooks-list.scope.paging | part-2-playbooks/feature-playbooks-list.md | reads | the gap row's home feature: 25 rows at a time as you scroll | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/ListPage.tsx | main | main | yes | ListTable slices rows to `revealed` and draws a ScrollMore foot whose onMore adds revealBy more |
| fe:clavia/shared/ScrollMore.tsx | main | main | yes | IntersectionObserver on the foot, rootMargin 800px unless `reach` is given |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | main | main | yes | the only caller with revealBy={25} |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | ListTable's reveal foot is drawn with no reach, so its observer asks 800px ahead of the end; with 25 rows on a 900px window the end is within 800px and the next 25 are drawn at once. | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:clavia/shared/ScrollMore.tsx "...(reach === undefined ? { rootMargin: '800px' } : { rootMargin: reach })," | no |
| t.02 | The reveal is local: onMore only raises a count, no read is waited for, so asking ahead buys nothing. | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:clavia/shared/ListPage.tsx "() => setReveal((r) => ({ at: revealAt, n: (r.at === revealAt ? r.n : (revealBy ?? Infinity)) + (revealBy ?? 0) }))," | yes |

## 5. Bug class
Code error: the book is right. The 800px reach is right for lists that read from the server (Intake, Repository) but not for a local reveal; ListTable now passes reach="0px", so the next 25 are drawn when the end of the list shows.

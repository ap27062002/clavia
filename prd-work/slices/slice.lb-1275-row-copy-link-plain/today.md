---
slice: slice.lb-1275-row-copy-link-plain
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1275-row-copy-link-plain
made_at: 2026-11-28T15:15:26Z
status: draft
slice_kind: bug
---

# Today: A Playbooks row's Copy Link adds an extra part to the link

The code was read on origin/main (994e2f174).

## 1. The ask
> A lawyer copies the link of a live Playbook. The link carries an extra part the book does not name.

(Atlas LB-1275, from the automated QA run of 2026-11-28.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published.extra-query | rule-differs | obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | a live row copies /details?isArtifactPreview=true |

Seeds: obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | part-2-playbooks/obj-lb-playbook/00-about.md | reads | seed: a live row copies the link page | t.01, t.02 |
| feat.playbooks-list.scope.row-menu | part-2-playbooks/feature-playbooks-list.md | reads | the row menu's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/playbookListRules.ts | main | main | yes | copyRowLink: a live row with a link name copies its link page, else its own page |
| fe:data/playbookAccess.ts | main | main | yes | detailsUrl, copyPlaybookLink (title menu, Share), listDetailsUrl and copyPlaybookListLink (the row) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A live row's Copy Link copies the link page with ?isArtifactPreview=true after it. | obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | fe:data/playbookAccess.ts "export const listDetailsUrl = (uniqueName: string) => `${detailsUrl(uniqueName)}?isArtifactPreview=true`" | no |
| t.02 | Copy Link elsewhere copies the link page with nothing after it. | obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published | fe:data/playbookAccess.ts "export const copyPlaybookLink = (uniqueName: string, say: (words: string) => void) => copyUrl(detailsUrl(uniqueName), say)" | yes |

## 5. Bug class
Code error: the book is right. The row now copies with copyPlaybookLink, as the title menu and Share do; listDetailsUrl and copyPlaybookListLink go, as nothing else used them. The rule's fe source quote is moved to the new call; the rule's words do not change.

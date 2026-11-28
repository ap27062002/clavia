---
slice: slice.playbook-delete-long-name-wraps
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1417
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: a long name with no spaces runs out of the Delete Playbook question

The code was read on origin/main (03ff5ec62). The bug was seen by the automated QA run against QA.

## 1. The ask
> A 64-letter playbook name with no spaces runs past the right edge of the Delete question.

(Atlas LB-1417, from the automated QA run of 2026-11-28, case qa.ui.playbooks-archive-and-delete.confirm-long-unbroken-name.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first.long-name-wraps | rule-differs | obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | a long unbroken name runs ~40px past the dialog |

Seeds: obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | seed: the Delete Playbook question; its proof proof.playbook-delete-confirm-dialog-words says "the whole name shows, wrapped, nothing is cut off" | t.01 |
| screen.confirm-delete-playbook | screens/part-2-playbooks.md | reads | the question; its long-content state is proved by proof.playbook-delete-confirm-dialog-words | t.01 |
| feat.playbooks-archive-and-delete.scope.archive-delete | part-2-playbooks/feature-playbooks-archive-and-delete.md | reads | the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/ConfirmDeletePlaybook.tsx | main | main | yes | the playbook delete question: ClaviaConfirm with the name in the lead |
| fe:clavia/shared/ClaviaConfirm.tsx | main | main | yes | the shared question: <p className="pb-confirm-lead">{lead}</p> |
| fe:clavia/clavia.css | main | main | yes | .pb-confirm is min(440px, 100vw - 32px) wide; its title wraps anywhere, its lead does not |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The lead has no overflow-wrap, so a name with no spaces is one word wider than the box and runs past its right edge. | obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | fe:clavia/clavia.css ".pb-confirm-lead { margin: 8px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--text-soft); }" | no |

## 5. Bug class
Code error: the book is right. The fix is made once on the shared .pb-confirm-lead (overflow-wrap: anywhere, as the title already has), so every ClaviaConfirm question (chat, request, document, repository, comment deletes) and the two Request page dialogs that reuse the class get it too.

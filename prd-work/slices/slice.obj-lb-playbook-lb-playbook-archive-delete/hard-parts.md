---
id: hard-parts.slice.obj-lb-playbook-lb-playbook-archive-delete
kind: hard-parts
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
change: chg.2026-11-13.lb-642-playbook-hard-delete
status: draft
---
<!-- TEMPLATE for <book>-work/slices/slice.obj-lb-playbook-lb-playbook-archive-delete/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.obj-lb-playbook-lb-playbook-archive-delete

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.pinned-review-loses-its-rows | a review that graded against the playbook keeps clause keys that name nothing | nothing is kept for it by the 2026-11-13 answer; the review must read the gone rows as deleted, and the clause delete must not be blocked by its lookup | book.1, code.2 | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause; proof: the owner deletes a published playbook a contract review used, and the review rows stay unchanged | kept |
| hp.one-test-for-who-deletes | the screens and the server must agree on who is a legal admin | a shown Delete that the server refuses, or a hidden one the server allows, breaks the rule; a failed roles read refuses a real admin | book.2, code.1 | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | proof: a legal admin who is not the owner sees Delete on the row and the title menu and deletes; proof: a lawyer who is neither does not see Delete and the server refuses | kept |
| hp.history-still-missing | every delete is now real and owes one history row of ids, still not written | the slice does not build it; it stays its own gap | findings.1 | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row | out of slice: slice.obj-lb-playbook-delete-erases | kept |
| hp.paged-delete-left-rows | a big playbook may need a second Delete | a legal admin must be able to press Delete again to finish | scale.1 | obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run | proof: a delete that leaves rows is finished by a second Delete | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.pinned-review-loses-its-rows |
| Scale and read limits | hp.paged-delete-left-rows |
| Abuse | hp.one-test-for-who-deletes |
| Who may do it | hp.one-test-for-who-deletes |
| How it reaches people | does not apply: a playbook delete sends nothing to anyone |
| Links to other things | hp.pinned-review-loses-its-rows |
| History that must survive a delete | hp.history-still-missing |
| People part way through | hp.pinned-review-loses-its-rows |
| Different behaviour per kind | does not apply: a playbook has no kinds that change the delete |
| Two things at the same time | does not apply: two deletes at once are the book row obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once, unchanged |
| A trigger or timer that runs twice | does not apply: no trigger listens to a playbook delete |
| Old data and the move to the new rule | does not apply: playbooks archived instead of deleted before LB-642 stay archived; nothing is moved |

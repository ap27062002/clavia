---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
round: 1
status: done
checked: [obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook.history.playbook-events, obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook]
---

# Case review, round 1: slice.obj-lb-playbook-lb-playbook-archive-delete

Rows checked: 5 (4 one-way rows, all of them; 1 sampled row: section 3-7 has 3 rows that are not one-way, fewer than 5, so number 1, `~legal-request.l.playbook`). Section 1 has no "no one is part way through" line. Findings: 3, 1 blocking.

What holds:
- `~obj-lb-playbook-clause.l.playbook` and `~obj-lb-playbook-version.l.playbook` (cascade): version 5 deletes clause rows and version rows by `properties_playbook` = the key, 500 a page, with no publish or contract test before them; the reasons hold after the change.
- `~obj-lb-contract-review-clause.l.playbook-clause` (keep, one-way): matches pm:answers.md "there is no contract playbook relation to be established". Version 5 writes nothing to a review.
- `~obj-lb-playbook.history.playbook-events` (keep, one-way): the rule is decided and the build is left to f.playbook-delete-writes-no-history. The reason says so.
- `~legal-request.l.playbook` (keep, two-way): legal_request_5 has no playbook field, as the book row says ("No request run writes this id today").

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract.l.playbook (missing row; brother of ~obj-lb-contract-review-clause.l.playbook-clause) | wrong-fact | outside sample. The contract record has a lookup to the playbook row, and 3 more fields that name it: be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook\"", plus `playbook_key`, `review_playbook_key` and `review_playbook_version` ("the published_version the current review was graded against"). The S1 search saw it, slice:today.md "OBJ_lb_contract holds playbook", but it has no h-row. The action's `touches` lists no contract link, and cases.md section 3 has no row for it. This is a link held in stored data that the delete now always reaches, because the guard that archived a contract-used playbook is gone. The decided answer is probably keep, reads as deleted (pm:answers.md "there is no contract playbook relation to be established"). But two cases have no rule or proof. (1) Given a contract whose `playbook` lookup names the playbook, when the version-5 step "Remove the playbook row" runs, does the store let the row go? This is the same open point as o.01 for the review clause lookup, but on the playbook row, and no proof covers it. (2) What do the contract screen and a re-review show when `playbookOf(c)` (fe:data/contracts.ts "c.playbook \|\| c.playbook_key \|\| undefined") names a playbook that is gone? The decider should add a ripple row for the contract link, with an answer (or a question) and a proof for the lookup. | yes | open |
| r1.02 | obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | unclear | The reason leans on slice:today.md "does it let the clause row go?" (o.01), which is still open in findings: f.review-clause-fk-blocks-clause-delete. If the lookup refuses, then "Remove a page of its clause rows" (stepError STOP) fails on every playbook a review graded against. The delete could then never be finished, so the `~obj-lb-playbook-clause.l.playbook` cascade fails too. The answer `keep` is right. The reason should name the finding id, so the proof in hp.pinned-review-loses-its-rows is seen as what closes it. | no | open |
| r1.03 | obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | unclear | slice:cases.md "who: the PM, Apoorva Ankit" is on q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews, but the answer came from pm:answers.md "Harshal Kotti (in chat, 2026-11-13; for Atlas LB-642)". The `who`/`decided_by` should name the person who decided this one-way door. | no | open |

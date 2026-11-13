---
id: cases.obj-lb-playbook-lb-playbook-archive-delete
kind: cases
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
change: chg.2026-11-13.lb-642-playbook-hard-delete
status: draft
---

# Cases: slice.obj-lb-playbook-lb-playbook-archive-delete

## 1. What changes
QA found the delete still archived; the PM answers close the two open points

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-playbook | delete | chg names obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | yes |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook | archive | chg names obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | yes |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version | domain | its page points at obj-lb-playbook.r.publish-from-archived | yes |
| obj-lb-playbook.lb-playbook-archive-unarchive | obj-lb-playbook | restore | chg names obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | yes |
| obj-lb-playbook.lb-playbook-import-from-eb | obj-lb-playbook | create | chg names obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | yes |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-playbook | restore | chg names obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | yes |
| obj-lb-playbook.edit-description | obj-lb-playbook | domain | chg names obj-lb-playbook.edit-description.r.an-archived-description-is-read-only | yes |
| obj-lb-playbook.rename | obj-lb-playbook | domain | chg names obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | cascade | cascade | every clause row goes before the playbook row, now also for a published or contract-used playbook (obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions). Decided: dec.2026-11-02.playbook-delete-and-archive. | q.obj-lb-playbook-what-delete-erases | one-way | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | cascade | cascade | every version row goes, the published and the pinned ones too; nothing is kept for a review (obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete). Decided: dec.2026-11-02.playbook-delete-and-archive. Decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews. | q.obj-lb-playbook-what-delete-erases; q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews | one-way | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its version rows" |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | ripple | legal-request.l.playbook | keep | keep | unchanged: a request keeps the id and reads as deleted; LB-642 does not change it | none | two-way | see obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | unchanged: an open canvas says the playbook no longer exists | none | two-way | see obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | ripple | chat-thread.l.playbook | keep | keep | unchanged: the playbook chat keeps its address with no playbook beside it | none | two-way | see obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | the review clause row stays with its clause key, nothing is copied onto it and the delete is not refused for it; a delete of data a review graded against (o.01: the lookup must let the clause row go). Decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews. | q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews | one-way | see obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | ripple | legal-request.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | ripple | canvas.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | ripple | chat-thread.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | ripple | obj-lb-playbook-version.l.playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.snapshot-clauses | ripple | obj-lb-playbook-version.l.snapshot-clauses | copy | copy | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.snapshot-clauses |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.author | ripple | obj-lb-playbook-version.l.author | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.author |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook.l.source-eb-playbook | ripple | obj-lb-playbook.l.source-eb-playbook | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook.l.source-eb-playbook |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | cascade | cascade | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | ripple | obj-lb-playbook-clause.l.playbook | cascade | cascade | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | ripple | obj-lb-playbook-version.l.snapshot-clauses | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause | ripple | obj-lb-contract-review-clause.l.playbook-clause | keep | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook.history.playbook-events | history | obj-lb-playbook.history.playbook-events | copies obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.owner-user-id, obj-lb-playbook-version.f.number; personal none | keep | one history row of ids per real delete, now for every delete (obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row); not built in version 5 either, left to its own gap (f.playbook-delete-writes-no-history). Decided: dec.2026-11-02.playbook-delete-and-archive. | q.obj-lb-playbook-what-delete-erases | one-way | see obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.history.published | history | obj-lb-playbook-version.history.published | copies obj-lb-playbook-version.f.author, obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.created-at, obj-lb-playbook-version.f.playbook; personal none | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook-version.history.published |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook.history.playbook-events | history | obj-lb-playbook.history.playbook-events | copies obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.owner-user-id, obj-lb-playbook-version.f.number; personal none | keep | unchanged by LB-642: the slice reaches this row only through dec.2026-11-02.playbook-delete-and-archive, and the book row stands | none | two-way | see obj-lb-playbook.history.playbook-events |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.k.contract-lookup | other | none | n/a: the book has no page for the contract record (OBJ_lb_contract) and so no link row for its playbook lookup | keep | a contract record that names the playbook keeps its own row and its playbook fields; the delete is not refused or softened for it, as the 2026-11-13 answer says (pm:answers.md "there is no contract playbook relation to be established"); the build must prove the lookup does not stop "Remove the playbook row" (o.01). Decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews. | q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews | one-way | be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json "ENTITY_ID:OBJ_lb_playbook" |

## 8. Questions
```question
id: q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-archive-delete.k.contract-lookup]
ask: A delete is now complete and without condition, so it erases the version rows a contract review pinned, and the review's clauses name clause keys that are gone. What does a review that pinned a deleted playbook's version show afterwards?
options: [copy the pinned version's snapshot onto the review when the playbook is deleted, so the review goes on reading its wording; the review keeps its gradings and shows the playbook, its version and its clause wordings as deleted]
recommended: copy the pinned version's snapshot onto the review when the playbook is deleted, so the review goes on reading its wording
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes (dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews)
```

```question
id: q.obj-lb-playbook-what-delete-erases
blocks: [obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook.history.playbook-events, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row]
ask: What does a real delete erase, and what does it keep?
options: [erase the playbook, its clauses and its versions, and write one history row of ids (recommended); erase everything and keep no trace]
recommended: erase the playbook, its clauses and its versions, and write one history row of ids (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again (dec.2026-11-02.playbook-delete-and-archive)
```

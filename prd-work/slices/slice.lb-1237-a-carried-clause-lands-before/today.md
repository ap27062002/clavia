---
slice: slice.lb-1237-a-carried-clause-lands-before
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1237-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a carried clause can land after the clause it is put on

## 1. The ask
> A clause carried to another section lands in the wrong place

Atlas LB-1237, filed from the automated QA run of 2026-11-28, case
qa.flow.playbooks-build.carry-clause-to-other-section, severity Normal, Type Bug, Dev Category UI.
Reproduced on a local dev server against QA, 2026-11-28, as hk on playbook-5ctf7e with the clauses
collapsed: Indemnity carried by its grip and put down on Liability landed after Liability; Late fees
put down on Invoices landed after Invoices. The ticket's second half (a grip below the fold) was not
reproduced: the harness pointer was at y 901 of a 900 high window (o.04).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down.lands-after-on-lower-half | rule-differs | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | the sheet picks the slot by each row's middle, so a clause put down on the lower half of a clause, or after the sheet moved under the hand, lands after that clause |

Seeds given to find_touched.py: obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down, obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | part-2-playbooks/obj-lb-playbook-clause/reorder.md | changes | seed; "just before the clause under the pointer, in that clause's section" is what the code misses on a clause's lower half; the book text is kept, the code follows it | t.01, t.02, t.03, t.07 |
| obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk | part-2-playbooks/obj-lb-playbook-clause/reorder.md | changes | seed; "Late fees" put down on "Indemnity" must read 1.2 before "Indemnity" 1.3, which fails when the pointer is on Indemnity's lower half; the book text is kept, the code follows it | t.03, t.06 |
| obj-lb-playbook-clause.reorder | part-2-playbooks/obj-lb-playbook-clause/reorder.md | reads | the action of both seeds | t.02 |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the thing the carried rows are | t.06 |
| obj-lb-playbook-clause.f.section | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the clause takes the name of the section it lands in | t.02 |
| obj-lb-playbook-clause.f.clause-order | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the clauses are numbered again from the order the slot makes | t.06 |
| obj-lb-playbook-clause.reorder.t.grip | part-2-playbooks/obj-lb-playbook-clause/reorder.md | not touched | the grip's tooltip words; the words are not changed | n/a: the words are not changed |
| q.obj-lb-playbook-server-keeps-todays-details | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | answered; names the rule; the server's small details are not changed by where the browser puts the slot | n/a: answered question, not changed |
| dec.2026-11-02.who-may-see-and-change-a-playbook | decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md | not touched | the rule's decision; who may carry a clause is not changed here | n/a: who may carry is not changed |
| obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole | part-2-playbooks/obj-lb-playbook-clause/reorder.md | reads | added by reader: a carried section uses the same middle test, and the fix leaves it as it is | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: it only names table OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: it only names table OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json | 45 | 45 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6af83d5f20fee3154360e6a4_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6afd5f87cdb59a6d520e61ec_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6afd7d22e948d40e60b3b80c_3.json | 3 | 3 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6afdb5d1fd1dfc0c94cba663_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| be:entities/WORKFLOW_DEFINITION/6afdb5d4fd1dfc0c94cbb273_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | the sheet's carry: sheetPlace picks the slot from the pointer, sheetScroll moves the sheet under the hand, sheetDrop saves the order; also the index's own carry |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither picks where a carried clause lands nor saves the order |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| fe:review/logic/reviewClauseRows.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither picks where a carried clause lands nor saves the order |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither picks where a carried clause lands nor saves the order |
| fe:clavia/playbooks/playbookOrder.ts | n/a | n/a | yes | added by reader: placeClause, which puts the carried clause just before the stop sheetPlace hands it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The sheet's slot test, `under`, says a row is "under" the pointer when the pointer is above that row's middle, not when the pointer is on the row. | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | fe:clavia/playbooks/PlaybookView.tsx "return d.y < r.top + r.height / 2" | no |
| t.02 | For a carried clause, sheetPlace took the first clause row or section heading that passed `under` as the stop (a clause row gives `{ clause }`, a heading gives `{ sec }`, none gives null), and placeClause puts the carried clause just before that clause, in its section. | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | fe:clavia/playbooks/PlaybookView.tsx "const stop: ClauseStop = !next ? null : next.classList.contains('pbv-cl')" · fe:clavia/playbooks/playbookOrder.ts "- a clause: just before it, in that clause's section;" | yes |
| t.03 | So with the pointer on the lower half of a clause, that clause fails `under` and the stop is the row after it: the carried clause lands after the clause it was put on (Indemnity on Liability landed after Liability in the repro). | obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk | fe:clavia/playbooks/PlaybookView.tsx "return d.y < r.top + r.height / 2" | no |
| t.04 | Near the sheet's top or bottom edge, sheetScroll moves the sheet under a still pointer and runs sheetPlace again, so the rows slide past the pointer's middle line and the slot moves on with the same middle test. | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | fe:clavia/playbooks/PlaybookView.tsx "if (sc.scrollTop !== was) sheetPlace()" | no |
| t.05 | A carried section uses the same `under` middle test on the whole section block, and goes before the first section that passes it; the fix keeps this. | obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole | fe:clavia/playbooks/PlaybookView.tsx "const next = [...box.querySelectorAll<HTMLElement>('.pbv-sec:not(.is-slot)')].find(under)" | yes |
| t.06 | On put down, sheetDrop saves the order the last sheetPlace made through commitOrder, so the wrong slot is what is saved and what a reload shows. | obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk | fe:clavia/playbooks/PlaybookView.tsx "const changed = !cancel && commitOrder(d.order)" | yes |
| t.07 | Over the lower half of a section's heading, the heading fails `under` and the stop is the section's first clause, so the carried clause lands at the start of that section, not at the end of the section before it. | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | fe:clavia/playbooks/PlaybookView.tsx "return d.y < r.top + r.height / 2" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the order is stored only as section and clause_order on each clause row | 0 |
| used-by | grep PlaybookView.tsx for sheetPlace: called by sheetStep (pointer move) and sheetScroll (sheet moved); no other file calls it | 0 |
| history | the carry writes no history row of its own; commitOrder uses the save every edit uses | 0 |
| timer | sheetScroll runs on requestAnimationFrame while a carry is held; it only re-runs sheetPlace, covered by t.04 | 0 |
| shared-code | placeClause and placeSection in playbookOrder.ts are shared by the index and the sheet; the fix changes neither, only the sheet's choice of stop | 0 |
| copy | grep PlaybookView.tsx for "r.height / 2": the index's carry (gripless rows on the left) has its own copy of the middle test for clauses and sections, not changed here (o.02) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the carry only re-orders clause rows of one playbook; nothing else keeps an id of the slot.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.03, t.04, t.07 | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | place it just before the clause under the pointer, in that clause's section; over a section's heading, at the end of the section before it | on the lower half of a clause it lands after that clause; on the lower half of a heading, at the start of that heading's section | wrong-fact |

d.01 is a code error: the book is right, and its text is kept. The code follows it: the first row whose
bottom is still below the pointer (the row under the pointer) is the stop.

## 7. Already true?
Answer: no
- t.01 and t.03: a clause put down on the lower half of a clause lands after it; t.04: the same after the sheet moves under the hand; t.07: the same for a heading.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The fix changes only the sheet's clause carry. A carried section keeps the middle test on the whole section block (t.05); the book's "before the section it is put on" may miss on a section's lower half the same way. Not reproduced; a brother to check. | no | t.05 |
| o.02 | The index's carry keeps its own copy of the middle test for clauses and headings, so a clause put down on the lower half of an index row may still land after it. Index rows are short, so it is rarely seen. Not reproduced; a brother to check. | no | t.01 |
| o.03 | No agreed proof row proves obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk yet (proof: none); the repro on QA is the only evidence. | no | t.03, t.06 |
| o.04 | The ticket's second half, a grip below the fold, was not reproduced: the QA harness put the pointer at y 901 in a 900 high window, outside the page. Left open on the ticket. | no | t.04 |

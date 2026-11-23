---
id: tasks-review.legal-request-delete
kind: tasks-review
slice: slice.legal-request-delete
reviewed_by: lb-1022-size-checker-round-2
verdict: send-back
goes_to: write-proofs
cost: 1 reader run, about 70k tokens, 10 minutes; no new reading taken (the faults rest on proof text and code lines, not on a count)
task_count: 15
range: 8 to 26
judged: 50811533a242cd891b23c05b124f3018bebbc02cef46e9c251c521a53dbb40d6
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.legal-request-delete (round 2)

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md for feat.intake-work | yes |
| c.rows | rows to cover | 10 | cases.md: five ripple rows and two k rows; chg.md: the changed rule and two t rows; ten in all, the same list start.py writes in section 3 | yes |
| c.no-build | rows that need no build | 2 | the email ripple row and k.part-done-by-an-assignee; the three cascade rows moved to a paging task after round 1 f.2 | yes |
| c.proofs | proofs | 5 | five agreed rows in prd/proofs.md prove an id the slice touches | yes |
| c.items | build items | 2 | the Delete Request automation and the code app; two layers | yes |
| c.range | range | 8 to 26 | eight rows to build, cap three: build low ceil(8/3) = 3, high 8 x 2 = 16; data moves none; proofs five to ten; sum 8 to 26 (size-first.json moves say why it grew from the first weigh) | yes |
| c.count | tasks | 15 | fifteen: five build (three built or partly built, two not built), ten test; inside 8 to 26 | yes |
| c.per-row | tasks per row to build | at most three rows per task | no build task holds more than three rows | yes |

## 2. Round 1 faults, answered or not
| id | round 1 fault | answered in tasks.md now | evidence |
|---|---|---|---|
| r.f1 | proof.eight-cases-at-a-requests-delete still expects the old admin-only rule; nothing proves the two k rows | **no** | prd/proofs.md still holds the row with "Only a legal admin can delete a request, so nothing was deleted." and agreed hash a00da66941060752, unchanged; tasks.md section 6 only notes it must go back. See f.1 |
| r.f2 | delete-node page limits left out to a slice that does not exist | yes: task:delete-request-pages-every-delete (not built) takes the three cascade rows; section 5 names it on each Delete Request page limit; the contract read's limit is left out because it refuses on its first hit, which holds | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "limit": 1000 (the same lines as section 5) |
| r.f3 | the gate task called built with owed parts | yes: the task now reads "PARTLY BUILT" and "NOT BUILT yet, owed by this task: the v24 export ... and its description and gate node comment" | tasks.md task:delete-request-lets-the-assignee-through; be:docs/access-rollout/ledger.json "v24: a legal admin or the assignee" |
| r.f4 | repository task named a slice that does not exist | yes: "owed by Atlas LB-781 (no slice folder yet)", slice name dropped, in the task and in Notes | tasks.md task:delete-request-takes-the-repository-copy |

## 3. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-request.delete.r.only-a-legal-admin-may-delete | task:delete-request-lets-the-assignee-through | build holds: the book rule now names the assignee, and QA runs v24 per the ledger; the repo export is still the v23 gate, owed by this task as it says | prd:part-4-requests/legal-request/delete.md "the assignee deletes the one assigned to them"; be:docs/access-rollout/ledger.json "v24: a legal admin or the assignee" |
| s.2 | legal-request.delete.t.menu-item | task:request-page-shows-delete-to-the-assignee | yes | fe:clavia/intake/RequestPage.tsx "const mayDelete = isLegalAdmin(signedIn) \|\|" |
| s.3 | legal-request.delete.t.row-item | task:intake-list-shows-delete-per-row | yes | fe:clavia/intake/IntakeListScreen.tsx "const mayDelete = (row: RequestRow) => isLegalAdmin(signedIn)" |
| s.4 | legal-request.delete.k.reassigned-before-the-call | task:delete-request-lets-the-assignee-through, task:test-eight-cases-at-a-delete-api | build holds per v24 (gate reads the assignee when the call arrives); the test does not: its proof row has no reassign step | prd/proofs.md proof.eight-cases-at-a-requests-delete, no assignee caller |
| s.5 | legal-request.delete.k.part-done-by-an-assignee (no build) | task:test-eight-cases-at-a-delete-api | reason holds in the code (the final code keeps the request row on a part-done run), but section 4's "input that makes it run" (a hand call by the assignee) is not in the proof row | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "so the request itself was kept" |
| s.6 | legal-request.delete~legal-activity.l.request | task:delete-request-pages-every-delete | yes, the build: the node deletes one page with no loop, so paging makes "every line goes" true. Its test does not reach it: see f.2 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "limit": 1000 |
| s.7 | legal-request.delete~legal-repository-document.l.request | task:delete-request-takes-the-repository-copy | yes, marked not built, owner Atlas LB-781; the export never reads the Repository table | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json (no repository read) |
| s.8 | legal-request.delete~legal-email.l.request (no build) | task:test-an-email-outlives-its-request-stored | yes: the run never names the email table | see legal-email.r.an-email-survives-its-request |

## 4. Send back
- f.1 task:test-eight-cases-at-a-delete-screen and task:test-eight-cases-at-a-delete-api (goes to write-proofs; round 1 f.1, not answered): proof.eight-cases-at-a-requests-delete in prd/proofs.md is unchanged since round 1. It still expects the refusal "Only a legal admin can delete a request, so nothing was deleted." and Delete for the legal admin alone, while the book rule legal-request.delete.r.only-a-legal-admin-may-delete now says the assignee may delete the request assigned to them, with new refusal words. The proof has no assignee caller, no reassign step and no part-done run, so legal-request.delete.k.reassigned-before-the-call and legal-request.delete.k.part-done-by-an-assignee have no proof that can pass or fail on them, and section 4's input for the part-done row does not exist. The planner cannot fix this; write-proofs must write the row again for the widened rule (an assignee sees Delete on their own request and no other, deletes it, is refused after a reassign, a part-done run keeps the request for them, and the new refusal words), then the two test tasks name it.
- f.2 task:test-a-request-goes-with-its-thread-screen and task:test-a-request-goes-with-its-thread-stored against task:delete-request-pages-every-delete (goes to write-proofs): the paging task's only proof, proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email, builds a request with a few documents and notes, never more than one page of thread lines, documents or comments, so it passes with or without paging and cannot catch the miss the task fixes. The cascade rows say every line goes; the proof needs a setup past one page of each (or a case that says how many it made and reads none left), written by write-proofs.

## 5. Skill problems
- plan-tasks, P20 or R01: they pass when a build task's proof cannot fail on the task's change (a paging task proven by a setup smaller than one page). Smallest fix: when a task's scale need names a page size, R01 should report a proof whose setup does not name a count past it.
- plan-tasks, P05 or P20 (repeat from round 1): they pass when a proof proves one row of a task but no proof proves the task's other rows (the two k rows here). Smallest fix: a report line for each row to cover that no agreed proof's proves list names.
- plan-tasks, P20: it passes while the agreed proof row quotes refusal words the changed book rule no longer has. Smallest fix: when chg.md changes a rule, P20 should block if an agreed proof proving that rule was agreed before the change (its hash unchanged).

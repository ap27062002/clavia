---
id: tasks-review.legal-request-delete
kind: tasks-review
slice: slice.legal-request-delete
reviewed_by: lb-1022-size-checker
verdict: send-back
goes_to: write-proofs
cost: 1 reader run, about 60k tokens, 12 minutes; no new reading taken (the faults rest on code lines and proof text, not on a count)
task_count: 14
range: 7 to 20
judged: 2e88dd8495850ce71967a90220ca3eb81a524e8c94bab17b5c6d8cc10399edf6
---

# Size check: slice.legal-request-delete

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md for feat.intake-work | yes |
| c.rows | rows to cover | 10 | cases.md has 5 ripple rows and 2 other rows (7); chg.md changes 5 ids, 2 of them screen.* control rows that the two t.* rows speak for, so 3 rule or text rows: 7 + 3 = 10 | yes |
| c.proofs | proofs | 5 | 5 agreed rows in prd/proofs.md prove an id the slice touches; each has screen plus a stored, api or run part, so each needs both test agents | yes |
| c.items | build items | 2 | 2 (the Delete Request automation, the code app); 2 layers | yes |
| c.range | range | 7 to 20 | rows to build 5, cap 3: build low max(2, ceil(5/3)) = 2, high max(2, 5 x 2) = 10; data moves 0; proofs 5 to 10; sum 7 to 20 | yes |
| c.count | tasks | 14 | 14, inside 7 to 20: 4 build (3 built, 1 not built), 10 test | yes |
| c.per-row | tasks per row to build | 0.8 to 1 | 5 rows to build, 4 build tasks, none above 3 rows | yes |

The count is right and inside the range. The faults are what the tasks do not reach, and one limit left out wrongly.

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-request.delete.r.only-a-legal-admin-may-delete | task:delete-request-lets-the-assignee-through | build holds: the gate lets the assignee or a legal admin through and refuses the rest first. The test tasks do not hold: see section 3 f.1 | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "Only a legal admin, or the person this request is assigned to, can delete a request" |
| s.2 | legal-request.delete.t.menu-item | task:request-page-shows-delete-to-the-assignee | yes: mayDelete is a legal admin or the person whose id equals the request's assignee | fe:clavia/intake/RequestPage.tsx "const mayDelete = isLegalAdmin(signedIn) \|\|" |
| s.3 | legal-request.delete.t.row-item | task:intake-list-shows-delete-per-row | yes: mayDelete takes the row | fe:clavia/intake/IntakeListScreen.tsx "const mayDelete = (row: RequestRow) => isLegalAdmin(signedIn)" |
| s.4 | legal-request.delete.k.reassigned-before-the-call | task:delete-request-lets-the-assignee-through, task:test-eight-cases-at-a-delete-api | build holds (gate reads pr.assignee from a read made when the call arrives). The test does not: the proof row has no reassign step | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "uid == text(pr.assignee)" (inside the gate's code string) |
| s.5 | legal-request.delete.k.part-done-by-an-assignee (no build) | task:test-eight-cases-at-a-delete-api | reason holds in the code, but the input that makes it run does not exist in the proof: no call by an assignee, no part-done state | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "so the request itself was kept" (in the final code string) |
| s.6 | legal-request.delete~legal-activity.l.request (no build) | task:test-a-request-goes-with-its-thread-stored | holds at one page: the node deletes by request id. Not "every thread line": the node takes one page of 1000 | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "Delete every thread line of the request" with limit: 1000 five lines below |
| s.7 | legal-request.delete~legal-document.l.request (no build) | task:test-a-request-goes-with-its-thread-stored | holds at one page of 1000 for documents and for the comment sweep (lines 530 and 544) | same file, "Delete every document of the request, each taking the versions held on it" |
| s.8 | legal-request.delete~legal-comment.l.request (no build) | task:test-a-request-goes-with-its-thread-stored | holds at one page of 1000, the sweep by document ids included | same file, "Delete every comment on the request" |
| s.9 | legal-request.delete~legal-email.l.request (no build) | task:test-an-email-outlives-its-request-stored | yes: nothing in v24 names the email table | see legal-email.r.an-email-survives-its-request |
| s.10 | legal-request.delete~legal-repository-document.l.request | task:delete-request-takes-the-repository-copy | yes, marked not built; v24 never reads the Repository table. Waits on no q. id. Its two test tasks fail until its slice builds it, as the plan says | cases.md r1.01 reading; be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts has no repository read |

## 3. Send back
- f.1 task:test-eight-cases-at-a-delete-screen and task:test-eight-cases-at-a-delete-api (goes to write-proofs): the only proof they run, proof.eight-cases-at-a-requests-delete, still expects "Only a legal admin can delete a request, so nothing was deleted." and Delete for Lena alone (prd/proofs.md, agreed hash a00da66941060752). It has no assignee as a caller, no reassign step and no part-done run. So nothing proves the changed rule's new half, legal-request.delete.k.reassigned-before-the-call or legal-request.delete.k.part-done-by-an-assignee, and the test tasks' own text ("the rule's words") does not match the proof row they cite. Section 6 of tasks.md says this and hp.proof-and-book-still-say-admin-only says it; but the plan still names the old row against these rows, and no proof row proves the two k rows at all. The proof must be written again for the widened rule (an assignee sees Delete on their own request and no other, deletes it, is refused after a reassign, and a part-done run is kept for them); then the two tasks name that row.
- f.2 Section 5, every page-size limit in the Delete Request nodes (the document read, the thread, comment and document deletes and the comment sweep, in the v24 source) left out to slice.legal-request-delete-reads-every-row: a limit that rows depend on can never be left out. The cascade rows for thread, document and comment say every line goes; each node deletes one page with no loop (the sizes are in section 2, s.6 to s.8). No folder slice.legal-request-delete-reads-every-row exists under prd-work/slices and no ticket is named for it, so the reason points at nothing. Either add the paging as a task on these rows or send the open limit to a person as a question. The same rows in section 5 for be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json (its limit rows in section 5) say "not run by Delete Request": that file is the Delete Request export, so that reason is false.
- f.3 task:delete-request-lets-the-assignee-through: it is called built, but carries two owed parts (the v24 export in backend/entities, and v24's description and gate node comment, which the plan says still read the old gate: hp.saved-copy-and-labels-still-say-the-old-gate). A reader of the table sees "built" and the build step skips it, so nothing builds them, and the repo copy stays v23 while QA runs v24. Say in the task that it is partly built, or make the owed part its own not-built task on the same automation (see section 4 on P09).
- f.4 task:delete-request-takes-the-repository-copy and Notes: the plan says the repository-copy slice builds it; no such slice folder exists either (only the Atlas ticket is named). Name the Atlas ticket as the owner and drop the slice name, or open the slice.

## 4. Skill problems
- plan-tasks, P09 or section 3 card: P09 stops a second task on the same row and item, so a built task with an owed part (the saved export, the description) cannot be split from it. Smallest fix: let a task carry status "built, owed: <what>" that check.py shows in a report line, or allow a second task on the same item when the first is marked built.
- plan-tasks, P11 or start.py limits: a left-out reason that says "not run by <the touched action>" is accepted for the touched action's own export file (the 6ae43df8..._23.json lines), and limits.md marks the touched automation's own delete nodes "touched action runs it: not shown" (v24.ts, 5 rows). Smallest fix: find_limits.py should mark a file of the touched action's own entity id as "yes", and P11 should refuse "out of slice: <slice>" when that slice folder does not exist.
- plan-tasks, P05 or P20: they pass when a proof proves one row of a task but no proof proves the task's other rows (the two k.* rows here). Smallest fix: a report line for each row to cover that no agreed proof's proves list names, as R04 does for rules.

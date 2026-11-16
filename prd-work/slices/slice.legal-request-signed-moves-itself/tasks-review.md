---
id: tasks-review.legal-request-signed-moves-itself
kind: tasks-review
slice: slice.legal-request-signed-moves-itself
reviewed_by: size-checker-lb838-r2
verdict: pass
goes_to: none
cost: 1 reader run (no tenant read, no evidence reading taken; no fault rests on a number), about 60k tokens, about 8 minutes
task_count: 20
range: 10 to 22
judged: 7b6e56e0a7ca25a3a96e46cdddb6ee65e58c3be84321d817ac99729104fabba7
skill_version: git:3c1df3f5 files:a85c1012
---

# Size check: slice.legal-request-signed-moves-itself

Round 2. Round 1 (tasks-review-round-1.md) sent back one fault: the Signing documents read at be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 was left out as out of slice although legal-request.r.a-fully-signed-request-moves-itself rests on it.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | medium | medium for feat.intake-list, chosen by dec.2026-10-28.intake-depth (size-first.json "depth how": chosen) | yes |
| c.rows | rows to cover | 6 | 6: 4 k. rows in cases.md (status-filter-replaces-open-test, page-menu-mark-completed, signed-before-the-move, same-time-as-last-signature) and 2 changed rules in chg.md (a-fully-signed-request-moves-itself, legal-closes-a-signed-request-by-hand); the other 3 chg.md ids are 2 feature scope rows and 1 screen control | yes |
| c.nobuild | rows that need no build | 3 | 3: page-menu, signed-before, same-time | yes |
| c.build | rows to build | 3 | 3 | yes |
| c.proofs | proofs | 8 | 8, the ids listed in tasks.md section 3, each in one or two test tasks (P05 0) | yes |
| c.items | build items | 2 | 2: the Legal Brain code app and Legal Intake \| Signing (export saved from QA, not rebuilt); no object, no data move | yes |
| c.layers | layers | 2 | 2: page and automation | yes |
| c.range | range | 10 to 22 | build low max(2, ceil(3/5)) = 2, high max(2, 3 x 2) = 6; data moves 0; proofs low 8, high 16 (each proof has a screen part and a run or stored part); 10 to 22, same as size-first.json | yes |
| c.count | tasks | 20 | 20: 4 build, 16 test (one screen and one run task per proof), inside 10 to 22 | yes |
| c.per-row | rows per build task | at most 5 | at most 2 per build task | yes |
| c.too-few | item a row reaches with no task | none | none: the Signing read limit now has an owner (s.4); requestWhere's callers (useRequestsPage, useRequestCount) both follow the one function; no stored field changes | yes |
| c.too-many | padding | none | none: no write-and-check twins, no build task smaller than one row on one item; the 16 test tasks are the screen and run halves the proofs' oracles need | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test | task:request-where-picked-status-replaces-open-test | yes: requestWhere still pushes the IN OPEN_STATUSES leaf for open, unassigned and mine whatever is picked; the task pushes it only when no status is picked and puts the NOT_EQUAL draft leaf in its place | fe:data/intakeRecords.ts "if (filters.view === 'open' \|\| filters.view === 'unassigned' \|\| filters.view === 'mine') {" |
| s.2 | legal-request.r.a-fully-signed-request-moves-itself (row menu) | task:row-menu-drops-mark-as-completed | yes: the row menu still adds Mark as Completed; move is used only by that item in this file (the other mention is a comment the task fixes) | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use' as const, onSelect: () => void move(r, 'done')" |
| s.3 | legal-request.r.legal-closes-a-signed-request-by-hand | task:request-page-drops-ready-banner | yes: the banner is drawn from readyToComplete, defined in envelopeCard.ts; the task removes both and the rqg-ready rules; task:test-last-signature-screen checks no banner is drawn. R01 reports this row as proved by no proof row: chg.md keeps the rule removed (its overruled note), so no proof proves it, and the screen test's no-banner step re-checks it | fe:clavia/intake/RequestPage.tsx "Everything on this request is signed." · fe:clavia/intake/envelopeCard.ts "export function readyToComplete" |
| s.4 | read limit be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 (round 1's send-back) | task:signing-export-saved-from-qa | yes, by the second fix round 1 offered: the limit is no longer left out; the task's scale cell names the cap (one page of 200 document rows, no second page, feeding docRows and the done decision), the main session confirms it in the live QA export, and section 6 hands the person the choice (page to the end or count on the server in this slice, or let the risk stay); no build on Signing until then. The line still reads limit 200, OFFSET, includeTotalCount false in the repo export | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "List toSign = docRows.findAll" · hard-parts.md hp.read-of-200-documents |
| s.5 | legal-activity.legal-intake-update-field.k.page-menu-mark-completed (section 4) | task:test-row-menu-screen | holds: the request page ⋯ menu still offers Mark as Completed, the default of the open two-way q.request-page-more-mark-completed-stays; input and re-check named | fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const, run" |
| s.6 | legal-activity.legal-intake-update-field.k.signed-before-the-move (section 4, reworded) | task:test-last-signature-run | holds: the reason now names the seven callers of the signing run (Update Field, DocuSign actions, five screen controls) and why none moves a request already fully signed, which matches what round 1 opened; it builds the default (leave them) of the open one-way q.legal-request-requests-signed-before-the-move, and no data move is planned; the source quote resolves | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "6addd56ffabd1f57db884308" |
| s.7 | legal-activity.legal-intake-update-field.k.same-time-as-last-signature (section 4) | task:test-stale-move-after-signed-run | holds: Update Field refuses a move whose expected status differs and names the status now | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "the status moved under you: it is now" |

No task waits on a q. id (every waits-on cell is none). The two open questions ride on section 4 rows s.5 and s.6.

## 3. Send back
None: the counts match, the round 1 fault has an owner and a person's choice in section 6, and no sample row fails.

## 4. Skill problems
None: no new problem with the plan-tasks skill in this round (round 1's P11 line still stands).

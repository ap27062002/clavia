---
id: tasks-review.legal-request-signed-moves-itself
kind: tasks-review
slice: slice.legal-request-signed-moves-itself
reviewed_by: size-checker-lb838-r1
verdict: send-back
goes_to: none
cost: 1 reader run (no tenant read, no evidence reading taken), about 120k tokens, about 15 minutes
task_count: 20
range: 10 to 22
judged: cfc89853920db5e41c9021d71874d623829573d97a9b2fb101f2868540c4f1f6
---

# Size check: slice.legal-request-signed-moves-itself

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | medium | medium for feat.intake-list, chosen by dec.2026-10-28.intake-depth (size-first.json "depth how": chosen) | yes |
| c.rows | rows to cover | 6 | 6: cases.md section 7 holds 4 rows (sections 3 to 6 are empty); chg.md changes 5 ids, of which 2 are rules (legal-request.r.a-fully-signed-request-moves-itself, legal-request.r.legal-closes-a-signed-request-by-hand); the other 3 are 2 feature scope rows and 1 screen control; dec.2026-11-15.every-picked-status-replaces-the-open-test changes only feat.intake-list.scope.status-filter, a scope row | yes |
| c.nobuild | rows that need no build | 3 | 3: the page-menu, signed-before and same-time rows | yes |
| c.build | rows to build | 3 | 3: status-filter-replaces-open-test, a-fully-signed-request-moves-itself, legal-closes-a-signed-request-by-hand | yes |
| c.proofs | proofs | 8 | 8 agreed rows in prd/proofs.md whose proves names a slice rule; proof.the-request-page-mark-as-completed-moves-it-to-signed proves only Update Field rules, so it is not the slice's | yes |
| c.items | build items | 2 | 2: the Legal Brain code app (requestWhere, the row menu, the ready banner) and Legal Intake \| Signing (export saved, not rebuilt); no object and no data move | yes |
| c.layers | layers | 2 | 2: page and automation | yes |
| c.range | range | 10 to 22 | build low max(2, ceil(3/5)) = 2, high max(2, 3 x 2) = 6; data moves 0; proofs low 8, high 16, since every proof has a screen part and a stored, run or api part (each oracle cell read); 10 to 22 | yes |
| c.count | tasks | 20 | 20: 4 build, 16 test (2 per proof), inside 10 to 22 | yes |
| c.per-row | rows per build task | at most 5 | at most 2 per build task; at most 3 per test task | yes |
| c.padding | too many | none | the 16 test tasks are one screen and one run task per proof, which "Which agent runs a test" allows when the oracle has both parts; no write-and-check twins on one change; no build task smaller than one row on one item | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-activity.legal-intake-update-field.k.status-filter-replaces-open-test | task:request-where-picked-status-replaces-open-test | yes: requestWhere pushes the IN OPEN_STATUSES leaf for open, unassigned and mine whatever is picked, and the picked statuses are added as a second IN leaf, so a picked Signed lists nothing in those views; the task pushes the open leaf only when no status is picked and puts the NOT_EQUAL draft leaf in its place; requestWhere is read only by useRequestsPage and useRequestCount, both read only by IntakeListScreen.tsx, so the callers part holds | fe:data/intakeRecords.ts "if (filters.view === 'open' \|\| filters.view === 'unassigned' \|\| filters.view === 'mine') {" |
| s.2 | legal-request.r.a-fully-signed-request-moves-itself (row menu) | task:row-menu-drops-mark-as-completed | yes: the row menu adds Mark as Completed for an open request the user may work; move from useStatusMove is used by that item only in this file (its other mention is a comment), so dropping the import holds | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use' as const, onSelect: () => void move(r, 'done')" |
| s.3 | legal-request.r.legal-closes-a-signed-request-by-hand | task:request-page-drops-ready-banner | yes: the banner is drawn from readyToComplete; readyToComplete is called only by RequestPage.tsx and envelopeCard.test.ts, and .rqg-ready lives only in RequestPage.tsx and clavia.css, so the callers part holds | fe:clavia/intake/RequestPage.tsx "Everything on this request is signed." |
| s.4 | legal-request.r.a-fully-signed-request-moves-itself (the move) | task:signing-export-saved-from-qa | yes for what the slice can do: the repo export v18 still says S-30 and moves only to signature, so the task saves and reads the live QA export; not a rebuild, as the context says. But see section 3: the move's documents read has a cap the plan leaves out | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "S-30: everything signed does not close the request" |
| s.5 | legal-activity.legal-intake-update-field.k.page-menu-mark-completed (section 4) | task:test-row-menu-screen | holds: the request page's ⋯ menu still offers Mark as Completed, the default of the open two-way question q.request-page-more-mark-completed-stays; the input (the route of LB838-<run> Row Menu, then its ⋯ menu) is named and re-checked | fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const, run" |
| s.6 | legal-activity.legal-intake-update-field.k.signed-before-the-move (section 4) | task:test-last-signature-run | holds, with a wording fault that changes no task: the reason says the signing run is started only by an envelope event from DocuSign actions, but the inventory lists 7 callers (Update Field, DocuSign actions, and 5 screen controls). I opened each: Update Field calls it only to void live envelopes on a confirmed cancel; the void and change-signer controls act on a live envelope; DocuSign actions' sync reads back only envelopes that are out, or signed with no kept PDF. A request with every document signed and its PDFs kept reaches none of them. The default of the one-way question q.legal-request-requests-signed-before-the-move (leave them) is what the plan builds, and no data move is planned | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "S-45: cancelling with confirmed=true voids each live signature request first" · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "!d.keptAt && str(it.state) in ['out', 'signed']" |
| s.7 | legal-activity.legal-intake-update-field.k.same-time-as-last-signature (section 4) | task:test-stale-move-after-signed-run | holds: Update Field refuses a move whose expected status differs from the stored one and refuses every move off done | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "the status moved under you: it is now" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Done is the end: it cannot be moved to" |
| s.8 | read limit be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 | none (left out) | no: this is the read n_docs, whose rows become docRows, and the move decides every document signed from toSign over exactly that read, one page with no second page; the slice's row a-fully-signed-request-moves-itself depends on it, so it cannot be left out (section 3) | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "List toSign = docRows.findAll" · hard-parts.md hp.read-of-200-documents · finders/scale.md scale.1 |
| s.9 | read limit be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:939 | none (left out) | holds: that read runs only on op send (finders/scale.md), not on the status decision | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "Send: pull pending Word edits first" |

No task waits on a q. id (every `waits on` cell is none). The two open questions ride on section 4 rows, opened as s.5 and s.6.

## 3. Send back
- the read limits table, limit be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json:1169 (the documents read of Legal Intake \| Signing): it is marked left out as out of slice, but legal-request.r.a-fully-signed-request-moves-itself rests on it. The move to the final status counts signed against every document over that one capped page, with no second page (hard-parts.md hp.read-of-200-documents, finders/scale.md scale.1). The card says a limit the slice's rows depend on can never be left out. The reason also says "the line is in the stale export", so nobody has read whether the live QA version still caps it. And the slice it names, slice.legal-document-signing-run-page, has no folder under prd-work/slices, so nothing else holds the risk. Fix: handle the limit with a task. Either task:signing-export-saved-from-qa reads the documents read that feeds the done decision in the live QA export and its scale cell names the cap and what replaces it (paging to the end, or a count on the server), with a build task on Signing if the live read is still one capped page; or, if the main session will not change Signing in this slice, the planner says so in the notes for the person and the person decides whether the risk may stay out of slice. Do not leave it as out of slice with no owner.

## 4. Skill problems
- plan-tasks, size-checker card step 4 and SKILL.md P11: P11 accepts `left out: out of slice: <slice id>` even when the named slice has no folder and the limit sits under a row the slice builds; smallest fix: P11 checks that an out-of-slice limit names a slice folder that exists, and reports a left-out limit whose file and line a hard part or scale finder ties to a row to build.

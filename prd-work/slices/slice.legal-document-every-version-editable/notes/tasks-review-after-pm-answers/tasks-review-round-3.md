---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-c2r3
verdict: pass
round: 3
goes_to: none
cost: 1 reader run (local grep and python over tasks.md, prd/proofs.md, this worktree's backend and the main checkout's Nebula sync; no tenant call), about 60k tokens, about 12 minutes
task_count: 172
range: 90 to 299
judged: 12e005d251a7fe5317a616d3ed0a25e0599829ef2f8d027a6810244ec3019280
---

# Size check: slice.legal-document-every-version-editable

Round 3, the last of the cycle after the PM's LB-561 answers. A fresh checker: I wrote no task and did no earlier round. It re-checks round 2's two faults (tasks-review-round-2.md f.1, f.2) and the counts.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, dec.2026-11-11.every-version-editable-depth | yes |
| c.rows | rows to cover | 113 | 113, as in round 2; no row added since | yes |
| c.nobuild | rows that need no build | 23 | 23 in section 4 | yes |
| c.proofs | proofs | 60 | 60 distinct proof ids named by tasks in section 3 (59 in round 2, plus proof.ana-sends-edited-v1-from-the-send-dialog, agreed in prd/proofs.md:117) | yes |
| c.items | build items | 17 | 17 in section 2: automation: DocuSign actions replaces Legal Intake \| DocuSign | yes |
| c.count | tasks | 172 | 172 `| task:` rows in section 3 (170 in round 2, plus the stored and screen tests of the new proof); 119 of them tests; inside 90 to 299 | yes |

Too many? No: the 2 new tasks are the stored and screen halves of one new proof, the usual split, no twin verify. Too few? No: the send dialog task (task:send-dialog-offers-every-version-not-a-comparison) and both DocuSign tasks now name the new proof, and both tests name all four of its proven ids.

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 (f.1) | legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send | task:docusign-checks-sessions-before-the-envelope | yes: the task is now on automation: DocuSign actions, begins "BUILD FIRST: sync the backend through Nebula", forbids working on v12, and says what must be true (a session on any version refuses before the envelope, reason names the person). It ends "If the sync shows the send's checks are not in DocuSign actions, stop and send the task back." I confirmed the premise: main checkout 6ae5ad4f6db84f2d75f8c4c9_18.json names 6af2bb475a29e6a9be4f9408 once and 'DocuSign actions' once, and holds 0 'but Signing refused it' (v12 here holds 1); no 6af2bb475a29e6a9be4f9408 file in either backend | be(main):entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_18.json "DocuSign actions" |
| s.2 (f.1) | legal-document.download.k.signing-an-older-version | task:docusign-sends-the-version-picked-and-refuses-a-comparison | yes: same sync-first lead and build item; states the three checks (comparison refused, exact v sent, default the latest non-comparison) and re-reads the v12 pick "in DocuSign actions after the sync". It has no stop clause of its own, but it comes after task:docusign-checks-sessions-before-the-envelope, which stops when the sync shows otherwise, so it cannot start on a wrong premise | tasks.md line 267 "re-read the same pick in DocuSign actions after the sync" |
| s.3 (f.2) | feat.every-version-editable.scope.signing | task:test-ana-sends-edited-v1-from-the-send-dialog-stored / -screen | yes: proof.ana-sends-edited-v1-from-the-send-dialog is agreed (hash 9a5b50323c8ed286) and starts from the app's Send for signature dialog, so through Legal Intake \| DocuSign and DocuSign actions, to two test inboxes owned by the tester; it covers the open-session refusal, a comparison offered nowhere, v1 sent exactly as edited, and the void at the end | prd/proofs.md:117 "presses Send for signature (screen.request-page.send-signature-send)" |
| s.4 | legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:send-dialog-offers-every-version-not-a-comparison | yes: the dialog's list offers every non-comparison version and names the new proof | tasks.md line 284 |
| s.5 | legal-document.download.k.signing-an-older-version | task:signing-sends-any-version-not-a-comparison | yes: drops Signing's latest-only refusal, keeps the comparison refusal; the DocuSign task matches it | tasks.md line 266 |

On the question put to this round: a task whose code is not on disk is acceptable when its cell names the entity by id, says what must be true after the build, makes the sync the first step, and stops the build when the sync shows otherwise. task:docusign-checks-sessions-before-the-envelope does all four; task:docusign-sends-the-version-picked-and-refuses-a-comparison does the first three and inherits the stop through its order. Holds.

## 3. Send back
None: f.1 is fixed (both DocuSign tasks point at DocuSign actions with a sync-first rule and a stop), f.2 is fixed (an agreed proof sends from the app's own dialog, with two tests named on the dialog and DocuSign tasks), and every count matches.

## 4. Skill problems
- plan-tasks, build items: a build item whose code exists only on the tenant (never synced) has no shape that check.py knows; here the planner quotes the last local copy (v12) as source and writes "new, searched" as inventory id. Smallest fix: let section 2 take a `sync-first: <entity id>` source that P06 accepts when the task cell carries a stop clause, so a stale quote is not the only way to pass.
- plan-tasks, waits on (repeat of rounds 1 and 2): the column takes only q. ids; smallest fix as filed in round 2.

---
id: tasks-review.legal-repository-document-download
kind: tasks-review
slice: slice.legal-repository-document-download
reviewed_by: size-checker-fresh-3
verdict: pass
goes_to: none
cost: 1 reader run this round, ~30 tool calls, ~20 minutes
task_count: 13
range: 8 to 13
judged: 214c945b3177d5924cded4e3cb7fa744df826c65237cbf70c8e6c75049a0a682
---

# Size check: slice.legal-repository-document-download

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full, chosen | full, chosen in features.md | yes |
| c.rows | rows to cover | 4 | 4: `download.k.deleted-link` (cases.md) + `download.r.the-stored-file-under-the-documents-name`, `download.t.downloading-row`, `download.t.downloading-details` (chg.md changed, rule/screen-text rows only) | yes |
| c.no-build | rows that need no build | 3 | 3 (section 4), unchanged from the repair | yes |
| c.build-items | build items | 2 | 2 (the automation guard fix, the list-row display fix) | yes |
| c.layers | layers | 2 | 2 (automation, page) | yes |
| c.proofs | proofs | 6 | 6 — listed the unique proof ids named across the task table myself: the prior 5 plus the new `proof.repository-delete-held-on-server-until-the-message-goes`, which is an agreed row in prd/proofs.md proving `legal-repository-document.delete.r.when-the-delete-is-made`, a rule this slice reaches (see s.6 below) | yes |
| c.proof-agents | test tasks from proofs | n/a | read every proof's `oracle` cell myself: 5 of 6 are `screen, stored` (both agents, 2 tasks each = 10) and 1 (`...list-row-shows-as-deleted-when-its-download-is-refused`) is `screen` only (1 task). High = 11, low = 6 (one per proof) | yes |
| c.range | range | 8 to 13 | build: max(2, ceil(1/3)=1) to max(2, 1x2) = 2 to 2. data moves: 0. proofs: 6 to 11. sum: 8 to 13 | yes, matches exactly |
| c.count | tasks | 13 (2 build + 11 test, counted the table rows myself) | 13, at the very top of 8 to 13 | yes |
| c.per-row | padding check | — | the top-of-range count is explained entirely by the mechanical "both agents" rule applying to 5 of 6 proofs, not by cutting any row smaller than one item; no twin "verify" tasks, no 1-row re-checks split needlessly | yes, not padding |

## 2. Rows I opened
| id | row / task | does it really hold | evidence |
|---|---|---|---|
| s.1 | task:test-delete-held-on-server-stored / -screen (NEW), proof.repository-delete-held-on-server-until-the-message-goes, rule `delete.r.when-the-delete-is-made` | yes: oracle is `screen, stored`, so one task per agent is correct (matches `ua:automation-agent` and `ua:test-author-agent` respectively); the proof's expected result (held row + unchanged fields visible to a second Legal user until the message's time is up) is exactly what a "held state" mechanism must provide | prd/proofs.md:248, `proof.repository-delete-held-on-server-until-the-message-goes` row |
| s.2 | this slice's own `proof.repository-download-succeeds-during-another-users-undo-hold` really depends on that held-state mechanism | yes: read the proof text directly — Ana deletes, "while her ... message still shows with Undo offered ... Raj ... picks Download"; the download must succeed on a document that is deleted-but-held, not deleted-for-good. That is the same server-side hold `proof.repository-delete-held-on-server-until-the-message-goes` proves exists and lasts until the message's own time is up. The two new tasks are not padding; they test the mechanism the slice's existing download-during-hold row silently assumes | prd/proofs.md:268, `proof.repository-download-succeeds-during-another-users-undo-hold` row |
| s.3 | task:download-guard-allows-undo-hold-downloads (build) | yes: `n_one`'s guard is `if (!d.id \|\| num(d.deleteHeldAt) != null) return [... deleted: true ...]`, refusing on the hold flag alone; a final delete calls `storage_by_unifyapps_delete_records`, so `!d.id` alone already catches "gone for good"; dropping the `deleteHeldAt` half is the right, minimal fix | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return [ok: false, deleted: true,..." |
| s.4 | task:list-row-shows-deleted-in-place (build) | the `callers:` line holds — `RepositoryListScreen` has one real caller (`app/src/App.tsx`); the row still uses `removedIds` to drop a refused row today, which the task correctly targets to change | app/src/App.tsx:167 `<RepositoryListScreen />`; app/src/clavia/repository/RepositoryListScreen.tsx (removedIds pattern present) |
| s.5 | task:test-download-one-screen / -stored | yes: `n_one` already returns the stored file and name unchanged (`fileOut(d.file)`, `str(d.name) + '.' + ext`), matching the no-build row's source quote | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "String fn = str(d.name) + '.' + ext" |
| s.6 | task:test-save-while-deleted-stored / task:test-two-deletes-at-once-stored | both name `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends`, proved by proofs already agreed before this repair; unaffected by the two new tasks; `needs: none` is correct since neither depends on the new guard or display fix | prd/proofs.md rows for `proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted` and `proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins` |

## 3. Send back
None: the two new tasks name the right proof and the right rule, the proof they ride on genuinely underlies this slice's own held-state-dependent row, and the test agents match each proof's oracle; the recomputed range and task count match the plan exactly with no padding.

## 4. Skill problems
None found in this round.

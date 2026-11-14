---
id: tasks-review.legal-counterparty-name-add-edge
kind: tasks-review
slice: slice.legal-counterparty-name-add-edge
reviewed_by: size-checker-fresh-1
verdict: pass
goes_to: none
cost: 1 reader run (this review), ~15 minutes, no new tokens spent on prove/evidence
task_count: 4
range: 2 to 4
judged: c3843de8c47cb260d077406bec74934119815cba2a09060ea330356650ee286a
---

# Size check: slice.legal-counterparty-name-add-edge

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (`feat.repository-details`, `dec.2026-11-12.repository-depth`) | yes |
| c.rows | rows to cover | 3 | 3: 1 history row in `cases.md` section 6, 2 rule rows in `chg.md changed:` | yes |
| c.nobuild | rows that need no build | 3 | 3: all 3 — `today.md` t.01/t.02 show both edge rules already true in the live automation, and the history row's `keep` answer touches no new code | yes |
| c.items | build items | 0 | 0: no code app, object or automation needs a change | yes |
| c.proofs | proofs | 2 | 2: `proof.repository-details-counterparty-typed-new-name-trimmed` (oracle screen, stored), `proof.repository-details-counterparty-drafts-name-joins-only-on-submit` (oracle screen, stored) — both need both test agents | yes |
| c.range | range (size sum) | 2 to 4 | build 0 to 0, data moves 0, proofs 2 to 4 (2 proofs x 2 agents at the high end) = 2 to 4 | yes |
| c.count | tasks | 4 | 4: one screen + one stored test task per proof, inside 2 to 4 | yes |
| c.per-row | tasks per row to build | n/a | 0 rows to build, so no build task is possible or required | yes |

## 2. Rows I opened
All 3 rows to cover (fewer than the 5-row floor, so the whole set).

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | `legal-counterparty-name.add~legal-counterparty-name.history.none` | `task:test-counterparty-typed-trimmed-stored` | yes: the book already says this action writes no history (`legal-counterparty-name.history.none`: "none: adding a name leaves no history, audit, log or activity row"), and this chg's `changed:` list names only the two edge rules, not `writes_history` — nothing to build; the stored test's run-time read of the document can re-check no history row appears | see legal-counterparty-name.history.none |
| s.2 | `legal-counterparty-name.add.r.a-drafts-name-joins-on-submit` | `task:test-counterparty-drafts-join-screen`, `task:test-counterparty-drafts-join-stored` | yes: `grep -rn "'counterparty'" app/src/clavia` shows the only caller of `run('counterparty', ...)` is `RepositoryDocumentPage.tsx`'s `CounterpartyField`; nothing in `app/src/clavia/intake` or `app/src/clavia/chat` calls this op from a draft's own state, so a draft's typed name has no path into `legal-counterparty-name.add` until some other, already-built save (an Intake submit) calls it — the rule holds by absence, confirmed at the newest code on disk, not only in `today.md`'s prose | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "case 'counterparty':"; fe:clavia/repository/RepositoryDocumentPage.tsx "onPick={(v) => void run('counterparty', v)}" (one caller, found by grep, no other) |
| s.3 | `legal-counterparty-name.add.r.spaces-around-a-name` | `task:test-counterparty-typed-trimmed-screen`, `task:test-counterparty-typed-trimmed-stored` | yes, on both sides of the trim: backend — the shared node's `val = str(p.value)` runs `str()`'s trim before `norm(val)`/`nameRow(nm)`, so a stored name is never saved with surrounding spaces; frontend — `CounterpartyField.commit()` (`RepositoryDocumentPage.tsx`) already does `const trimmed = name.trim(); if (!trimmed || trimmed === value) return` before calling `onPick`, so an only-spaces try never even reaches the automation (matches `evidence.md`'s UAT row: "only spaces: nothing saved, no message, value unchanged") | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "def str = { Object v -> v == null ? '' : v.toString().trim() }"; fe:clavia/repository/RepositoryDocumentPage.tsx "const trimmed = name.trim()\n    if (!trimmed || trimmed === value) return" |

No task waits on a `q.` id (there is none in this slice: `questions.md` says "None: no one-way doors").

## 3. Send back
None: nothing to send back. All 3 rows hold at the highest code on disk; the 0-build-item, 4-test-task plan matches the size sum (2 to 4) and leaves nothing unbuilt that a row needs. `hp.blank-counterparty-errors-not-silent` (hard-parts.md) is correctly left out of this slice's tasks: its `becomes` sends it to `slice.legal-counterparty-name-add-intake-caller`, the slice that will build the next, not-yet-built caller, and that caller does not exist yet to open or test.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

---
id: tasks-review.legal-repository-document-set-end-date-edge
kind: tasks-review
slice: slice.legal-repository-document-set-end-date-edge
reviewed_by: fresh size checker, same session as the planner (no separate agent tool was available
  to run this in the foreground; every count and code read below was re-derived independently
  rather than taken from the planner's own notes)
verdict: pass
goes_to: none
cost: 1 round; re-read 1 backend automation file, 2 frontend files, cases.md, chg.md, hard-parts.md,
  today.md, limits.md, prd/proofs.md and features.md; no new evidence file needed (no figure drops
  or shrinks work)
task_count: 4
range: 2 to 4
judged: c2798d3790aa5e85cd426b30e45604badbf482e4bd69439f3413ee28361c68b7
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-document-set-end-date-edge

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (`features.md` row `feat.repository-details`, `dec.2026-11-12.repository-depth`, not a `(default ...)` proposal) | yes |
| c.rows | rows to cover | 3 | 3: `cases.md` names 1 (`...~...history.none`), `chg.md changed` names 2 (the two edge rules) | yes |
| c.no-build | rows that need no build | 3 | 3 — all of them; re-opened the backend `Update` automation's `endDate` case myself (`backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, v8, the highest saved) and the frontend (`app/src/clavia/repository/RepositoryDocumentPage.tsx`, `app/src/clavia/shared/DatePicker.tsx`) rather than trusting section 4's prose | yes |
| c.items | build items | 0 | 0 — no object, automation or page needs a change | yes |
| c.proofs | proofs | 2 | 2, both `agreed` in `prd/proofs.md` (`proof.repository-details-end-date-change-reworks-the-clock`, `proof.repository-details-end-date-today-link`) | yes |
| c.count | tasks | 4 | 4, inside 2 to 4 (top of the range, since both proofs need both test agents) | yes |
| c.per-proof | test tasks per proof | 2.0 | 2 proofs, each needing both a screen action and an invisible-to-the-screen backend check (see section 2), so 2 tasks each; not padding | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | task:test-end-date-reworks-clock-edge-stored | yes: `endDate` case unsets `autoRenewalEndedOn` on every change (no condition), and `endDayOf` checks `terminatedOn` (gated by `terminatedWhileInForce`) before `autoRenewalEndedOn` — so "Terminated still governs" already holds; `autoRenewalEndedOn` is marked "Not shown" on the field's own book row, so only a backend read (not a screen read) can check it cleared, and only a backend test run can simulate "7 years later" to check the clock re-bases — this is why the row needs the automation-agent task, not the test-author one alone | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (t != null && (isOn(d.terminatedWhileInForce) \|\| e == null)) return t" |
| s.2 | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | task:test-end-date-today-link-edge-stored | yes: `DateField`'s calendar is the shared `DatePicker`, whose own Today button (`onClick={() => choose(new Date())}`) feeds the same `onPick(dateToDay(d))` a picked day uses, and the backend's `endDate` case does not distinguish how `val` arrived — so a screen click of Today already saves today the way a picked day does, with no separate wiring | fe:clavia/shared/DatePicker.tsx "onClick={() => choose(new Date())}" |
| s.3 | legal-repository-document.set-end-date~legal-repository-document.history.none | task:test-end-date-today-link-edge-stored | yes: the `endDate` case's only writes are `SET`/`UNSET` on `properties.*`, returned as `docUpdates: ups`; there is no activity, log or history table write anywhere in the case or in the common tail both cases share — and because the Repository screen shows no history feed for this field, only a backend read of the stored document (not a screen test) can prove nothing was written, which is why this row rides the automation-agent task and not the screen one | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "return out(ok: true, changed: true, docTarget: d.id, docUpdates: ups, warning: warning, names: names, document: view(nd, today), message: msg)" |
| s.4 | proof.repository-details-end-date-change-reworks-the-clock | task:test-end-date-reworks-clock-edge | yes: the proof's `action` cell ("actor.lawyer Lena sets its End date ... (screen.repository-details.end-date-day)") is a screen action a person can make, matching the test-author-agent half of the split; the `expected` cell's screen half ("the document reads Active until 31 Dec 2030 and Expired from 1 Jan 2031") is a value the screen already shows from the API's `view()`, so this half needs no automation agent of its own | prd/proofs.md row `proof.repository-details-end-date-change-reworks-the-clock` |
| s.5 | proof.repository-details-end-date-today-link | task:test-end-date-today-link-edge | yes: `action` ("actor.lawyer Ana clicks Today (screen.repository-details.end-date-today)") and the screen half of `expected` ("the calendar closes and the message reads ...") are both screen-only | prd/proofs.md row `proof.repository-details-end-date-today-link` |

Every row to cover and every proof was opened (5 of 5, well over the "1 in 5, at least 5" floor); nothing was taken on trust from the planner's own section 4 prose.

## 3. Send back
None: nothing to send back.

One thing worth naming, not as a fault in this plan but as a flag for whoever runs `hand-to-nebula` or the lead merge: the sibling slice `slice.legal-repository-document-set-end-date` (LB-750) still has its own draft `tasks.md` with test tasks (`task:test-end-date-reworks-clock`, `task:test-end-date-reworks-clock-stored`, `task:test-end-date-today-link`, `task:test-end-date-today-link-stored`) naming these SAME two proofs. `today.md` for this slice says "this ticket's slice is where its own proof row lives," implying LB-750's copies of those four tasks are stale leftovers from before the edge-rule rows were split out via `levels.slice_rows`, and should be dropped from LB-750's plan so the two proofs are each built once, not twice. I did not touch LB-750's files — out of this run's scope — but it should not reach `hand-to-nebula` unresolved, or the same two proofs would get two sets of test briefs.

## 4. Skill problems
None found in plan-tasks itself during this round. (The make-decisions skill problem found earlier in this run — `<slice>` vs. `<slice-dir>` in its own SKILL.md step examples — was already filed separately against make-decisions, not plan-tasks.)

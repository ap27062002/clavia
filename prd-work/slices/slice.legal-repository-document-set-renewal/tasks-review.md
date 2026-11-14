---
id: tasks-review.legal-repository-document-set-renewal
kind: tasks-review
slice: slice.legal-repository-document-set-renewal
reviewed_by: size-checker-lb752 (fresh agent, wrote no task)
verdict: pass
goes_to: none
cost: 0 reader runs, 0 tenant calls; read tasks.md, size-first.json, cases.md, hard-parts.md, chg.md, questions.md, the slice proof and the code; about 5 minutes for this slice
task_count: 1
range: 1 to 2
judged: 4e94788ab1d7a7c316f801ba345d1b45f1e543fbd187f9c038610738417580ca
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.legal-repository-document-set-renewal

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (feat.repository-details, dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 1 | 1: cases.md section 6's one history row; sections 3,4,5,7 are all `None` | yes |
| c.nobuild | rows that need no build | 1 | 1: the history row | yes |
| c.build | rows to build | 0 | 0; both the Renewal `FieldPicker` (RepositoryDocumentPage.tsx line 573, `RENEWAL_OPTIONS` Auto/Manual/None) and the Update op's `case 'renewal':` branch (6af6f0d8f3a78544d06d12fe_8.json) are already built, matching the book's rule word for word | yes |
| c.items | build items | 0 | 0 | yes |
| c.proofs | proofs | 1 | 1, agreed: proof.repository-details-renewal-picked-reworks-status, oracle `screen, stored` | yes |
| c.range | range | 1 to 2 | build max(0, ceil(0/3))=0 to max(0,0)=0; proofs 1 to 2 (2 only if both test agents are needed); total 1 to 2 | yes |
| c.count | tasks | 1 | 1, at the low end of 1 to 2 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | task:test-renewal-picked-reworks-status | yes: re-read the Update op's `renewal` case myself. A pick that leaves Auto after the End date already passed sets `autoRenewalEndedOn` to `today`, and `statusOf`/`lastRenewalOn` are recomputed from `nd` on the same call, so Expired/Active and Last renewal follow the pick as the proof's given/then describes | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "case 'renewal': ... set('renewal', val)"; "def statusOf = { Map d, LocalDate today -> ... }" |
| s.2 | legal-repository-document.set-renewal~legal-repository-document.history.none | task:test-renewal-picked-reworks-status (section 4's named test task) | yes, no-build holds: the `renewal` case's own `set`/`unset` calls touch only `renewal`, `autoRenewalEndedOn`, `eraseNotBefore` and `lastUpdated` on the document row; no call anywhere in the op writes `legal_activity` or any history/audit object, and `set-renewal.md`'s own front matter already declares `writes_history: []` | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json (the `renewal` case's `set`/`unset` lines); book: legal-repository-document.set-renewal (writes_history: []) |
| s.3 | the erase-warning gate (`willBeDue && !wasDue`), cited by hard-parts.md as unreachable via this op alone | not a separate task; covered by task:test-renewal-picked-reworks-status's own given/when/then | yes: independently re-derived in decisions-review.md's pre-mortem — a renewal-only pick can never flip `pastSeven` from false to true, so the proof correctly expects no `needsConfirm`/warning from either pick in its scenario, and no extra task is owed for it | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "boolean wasDue = pastSeven(d, today), willBeDue = pastSeven(nd, today)" |

Notes from the pass (not faults):
- 1 task for 1 row to cover plus 1 proof is the low end of 1 to 2, not padding: the proof's screen part (the toast text and the status/Last renewal shown) is exactly what the Update op's own response (`message`, `document: view(nd, today)`) already returns, so SKILL.md's single-automation-agent exception applies and a second, `ua:test-author-agent` task would add nothing the stored read does not already prove. check.py's P04 agrees: it only requires the backend test agent when a backend oracle part is present, never the screen agent in addition.
- Section 2 (build items) is correctly empty: both the `FieldPicker`'s three options and the `renewal` op case exist on this branch exactly as the book describes, confirmed by three of hard-parts.md's own rows and by my own read of both files above, not only by the planner's say-so.

## 3. Send back
None: every count matches my own count, the task count is inside the range, the one task is not cut below one row on one item, and both rows I sampled hold against the code on this branch.

## 4. Skill problems
None for plan-tasks itself in this review.

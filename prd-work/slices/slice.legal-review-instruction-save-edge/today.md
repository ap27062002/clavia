---
slice: slice.legal-review-instruction-save-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: rt-exports-reader
made_at: 2026-12-04T09:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-30.review-tables-feature
skill_version: git:217936b40 files:15578cd5
---

# Today: a table's instruction refusal caught reading rules that name sharing, access, a role or checking

Read on QA (qa.unifyapps.com) on 2026-12-04, from the Review Tables exports in this PR
(`backend/docs/features/review-tables/`) and the fix ledger `ledger-fix-1871-1792.json`. The code was built on QA
on 3 and 4 Dec 2026 from the book; origin/main had no Review Tables export before this PR.

Start checks (check-today start_checks.py, 2026-12-04): two lines stop and are left as they are. "stop automation": the
repo keeps no `backend/entities/WORKFLOW_DEFINITION/<id>_<version>.json` export of this automation; its export is the
TypeScript file in `backend/docs/features/review-tables/automations/` read here, and sync_items.py was not run from this
worktree on purpose (it writes the main checkout's backend/). "stop sign-in": this worktree has no TEST_SESSION_COOKIE,
so no deployed test row was run from it; the tests are the ones in the ledgers. Open PR, questions: ok.

## 1. The ask

> Atlas LB-1871: a standing instruction that is a reading rule ("treat a revenue share above 20% as non-standard",
> "flag data access clauses that allow offshore transfer") is refused as if it changed who may do what, while a
> real who-may rule ("only Grace may change columns") is saved.

Atlas LB-1871 (Book id slice.legal-review-instruction-save-edge), found in the QA e2e run of 2026-12-04. No gap
row: the book rows were written by chg.2026-11-30.review-tables-feature and are decided; the code must follow them.

Seeds given to find_touched.py: legal-review-instruction.save.r.owner-edit-and-legal-admin-only,
legal-review-instruction.save.r.a-rule-it-cannot-follow.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-review-instruction.save.r.a-rule-it-cannot-follow | part-10-review-tables/legal-review-instruction/save.md | changes | seed: the refusal pattern is what LB-1871 fixes | t.01, t.02, t.03 |
| legal-review-instruction.save.r.owner-edit-and-legal-admin-only | part-10-review-tables/legal-review-instruction/save.md | changes | seed: the who-may gate the instruction automation keeps | t.04 |
| legal-review-instruction.save.t.cant-save-that | part-10-review-tables/legal-review-instruction/save.md | changes | the words of the refusal | t.05 |
| legal-review-instruction.save.t.not-allowed | part-10-review-tables/legal-review-instruction/save.md | changes | the words for a Review person | t.04 |
| legal-review-instruction.save.k.bad-input | part-10-review-tables/legal-review-instruction/save.md | changes | the edge case row of the refusal | t.03 |
| legal-review-instruction.save.k.server-check | part-10-review-tables/legal-review-instruction/save.md | changes | the edge case row of the gate | t.04 |
| legal-review-instruction.save.k.who-may | part-10-review-tables/legal-review-instruction/save.md | changes | the edge case row of the gate | t.04 |
| legal-review-instruction.save.x.lena-asks-for-an-instruction | part-10-review-tables/legal-review-instruction/save.md | changes | the Review person example | t.04 |
| legal-review-instruction.save.x.verify-them-yourself | part-10-review-tables/legal-review-instruction/save.md | changes | a verify rule that must be refused | t.03 |
| legal-review-instruction.r.what-an-instruction-can-change | part-10-review-tables/legal-review-instruction/00-about.md | changes | the thing rule the refusal applies | t.03 |
| legal-review-table.c.may-change-columns | part-10-review-tables/legal-review-table/00-about.md | reads | who may save an instruction: the gate's mayChange; built by slice.legal-review-column-add | t.04 |
| legal-review-table.r.the-server-checks-every-action | part-10-review-tables/legal-review-table/00-about.md | reads | the instruction gate runs on the server; built by slice.legal-review-table-start-from-a-question | t.04 |
| conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes | conventions/review-table-chat.md | changes | Clavia writes no verify instruction | t.06 |
| conv.review-table-chat.r.someone-asks-something-role-doesnt-allow | conventions/review-table-chat.md | reads | the role words for a Review person; built by slice.legal-review-column-add-from-chat | t.04 |
| legal-review-instruction.save | part-10-review-tables/legal-review-instruction/save.md | reads | the action both seeds sit on; built by slice.legal-review-instruction-save | n/a: action page, its rules carry the claims |
| legal-review-instruction.save.x.matt-saves-the-cap-rule | part-10-review-tables/legal-review-instruction/save.md | reads | the happy path a reading rule must take; built by slice.legal-review-instruction-save | t.03 |
| legal-review-instruction | part-10-review-tables/legal-review-instruction/00-about.md | reads | the thing the seeds save; built by slice.legal-review-instruction-save | n/a: thing page |
| legal-review-instruction.change.k.server-check | part-10-review-tables/legal-review-instruction/change.md | reads | change uses the same gate; built by slice.legal-review-instruction-change-edge | t.04 |
| legal-review-instruction.change.k.who-may | part-10-review-tables/legal-review-instruction/change.md | reads | change uses the same gate; built by slice.legal-review-instruction-change-edge | t.04 |
| legal-review-instruction.remove.k.server-check | part-10-review-tables/legal-review-instruction/remove.md | reads | remove uses the same gate; built by slice.legal-review-instruction-remove-edge | t.04 |
| legal-review-instruction.remove.k.who-may | part-10-review-tables/legal-review-instruction/remove.md | reads | remove uses the same gate; built by slice.legal-review-instruction-remove-edge | t.04 |
| legal-review-table.share | part-10-review-tables/legal-review-table/share.md | reads | where roles really change; built by slice.legal-review-table-share | n/a: named in the refusal words only |
| legal-review-answer.verify | part-10-review-tables/legal-review-answer/verify.md | reads | where answers really get verified; built by slice.legal-review-answer-verify | n/a: named in the refusal words only |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision on both seeds | n/a: a decision page |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:docs/features/review-tables/automations/review-table-instruction.ts | n/a | n/a | yes | added by reader: LB \| Review Table Instruction (6b11a26652d0f03f29894195) v2, deploy 3: list, save, change and remove a table's instructions |
| be:docs/features/review-tables/ledger-fix-1871-1792.json | n/a | n/a | yes | added by reader: what v1 did, and the v1 and v2 tests |
| be:docs/features/review-tables/agent/skill-review-table-chat.md | n/a | n/a | yes | added by reader: skill review-table-chat v8 (live), what Clavia writes for an instruction |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this work, v1 refused any rule naming share, sharing, access, permission, role or verify, so reading rules were refused. | legal-review-instruction.save.r.a-rule-it-cannot-follow | be:docs/features/review-tables/ledger-fix-1871-1792.json "the who-may refusal regex (bare share/sharing/access/permission/role/verify) is replaced" | no |
| t.02 | Before this work, v1 saved real who-may and verify rules ("only Grace may change columns", "mark answers approved"). | legal-review-instruction.save.r.a-rule-it-cannot-follow | be:docs/features/review-tables/ledger-fix-1871-1792.json "old v1 code: only Grace may change columns / let Lena add documents / mark answers approved" | no |
| t.03 | Now (v2) only a rule about who may do what on the table, or about an answer's verified status, is refused. | legal-review-instruction.r.what-an-instruction-can-change | be:docs/features/review-tables/automations/review-table-instruction.ts "refuse only a rule about who may do what on the table" | yes |
| t.04 | The server refuses save, change and remove from anyone who may not change columns, with the book's words. | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | be:docs/features/review-tables/automations/review-table-instruction.ts "if (!mayChange) return fail('NOT_ALLOWED', 'Only people who can edit this table can change its instructions.')" | yes |
| t.05 | A refused rule saves nothing and returns the book's words for it. | legal-review-instruction.save.t.cant-save-that | be:docs/features/review-tables/automations/review-table-instruction.ts "String CANT = 'I can’t save that as an instruction" | yes |
| t.06 | Clavia writes no instruction block for such a rule and replies only with those words (skill v8). | conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes | be:docs/features/review-tables/agent/skill-review-table-chat.md "`instruction` block and reply only" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the instruction record's `tableId`; grep of the review-tables exports for instruction ids kept in JSON | 0 |
| used-by | grep of the exports for "Review Table Instruction": the chat skill and the Answer Row reader | 1 |
| history | the instruction automation writes no history row (the book's writes_history is empty) | 0 |
| timer | no timer reads instructions | 0 |
| shared-code | the who-may gate is LB \| Review Table Access, shared; it is unchanged | 0 |
| copy | an instruction is copied only with its table or into a template; the refusal does not run there | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the table's readings | its instructions | n/a: read at reading time | a who-may rule saved by v1 would be read into every reading as if it were a reading rule | legal-review-instruction.r.what-an-instruction-can-change | be:docs/features/review-tables/automations/review-table-instruction.ts "Answer Row reads them into every reading" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-review-instruction.save.r.a-rule-it-cannot-follow | refuse only a rule that changes who may do what, or makes Clavia verify | v1 refused reading rules naming share or access and saved real who-may rules; fixed in v2 (t.03) | wrong-fact |

## 7. Already true?
Answer: no

Before this work it was not (t.01, t.02). The v2 code in this PR does what the book says (t.03, t.04, t.05, t.06);
the book rows stay as they are and the code follows them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Any rule v1 saved wrongly on QA (a who-may rule) stays saved; v2 does not re-check saved rules. QA holds only test tables. | no | t.02 |

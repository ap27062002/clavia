---
id: tasks-review.legal-repository-field-highlight
kind: tasks-review
slice: slice.legal-repository-field-highlight
reviewed_by: size-checker-LB-754-highlight (fresh agent, sonnet, wrote no task)
verdict: pass
goes_to: none
cost: 1 reader run (fresh agent), under 10 minutes
task_count: 3
range: 3 to 3
judged: ea54e889deddbabd953e63da9232ec72f043965b82c72924a3b45bfc9ef47b7e
---

# Size check: slice.legal-repository-field-highlight

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 4 | 4 (cases.md section 7: 2 other rows; chg.md changed: 2 rule ids — the screen-control id in chg.md's `changed:` carries no rule shape of its own, per chg.md's own note) | yes |
| c.nobuild | rows that need no build | 4 | 4 (all of them) | yes |
| c.build | rows to build | 0 | 0 | yes |
| c.proofs | proofs | 3 | 3, all agreed, oracle `screen` only on each (read directly from prd/proofs.md, not trusted from tasks.md) | yes |
| c.count | tasks | 3 | 3, inside 3 to 3 | yes |
| c.per-row | tasks per row (no-build rows) | 1 test task each, no twins | each of the 4 no-build rows names exactly one test task that re-checks it; no padding | yes |

`check.py` (before this review existed): every P-check `block 0`; only P15 (missing this file) and the R-report lines nonzero, as expected.

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | screen.repository-details.custom-field.k.switch-document | task:test-highlight-clears-on-document-change | yes: `RepositoryDocumentPage` (default export) remounts `DocumentPage` fresh on every `documentId`, so `hlKey` resets regardless of which control changed the route (switcher, Back/Forward, leave-and-reopen) | fe:clavia/repository/RepositoryDocumentPage.tsx "return <DocumentPage key={documentId} />" |
| s.2 | screen.repository-details.custom-field.k.doc-file-kind | task:test-highlight-doc-file-kind-note | yes: `pickHighlight` fires the note on every click when `fileFormat === 'doc'`, unconditional on that field's own `highlight` flag; doubly true since `FileViewer` never reads `highlightText` for the `office`/`unknown` kinds `.doc` maps to | fe:clavia/repository/RepositoryDocumentPage.tsx "toast(\"Preview isn't available for this file" |
| s.3 | legal-repository-field.r.a-click-highlights-the-source-passage | task:test-highlight-on-click-and-after-edit | yes: pre-existing click/highlight wiring, unchanged by this slice's own 2 new clauses (covered by s.1 and s.2 above) | fe:clavia/repository/RepositoryDocumentPage.tsx "const highlightText = hlField?.highlight ? hlField.sourceSentence : ''" |
| s.4 | legal-repository-field.r.an-edited-value-highlights-only-while-close | task:test-highlight-on-click-and-after-edit | yes: unchanged by this slice (chg.md's own note); the server's `closeTo` is Levenshtein-distance-based, not literally a word-percentage match, and the proof's own planted cases (including the scattered-typo field) are written to match that real formula, not a naive word-count guess; the book-vs-formula wording gap is `hp.closeto-vs-70-percent`, already logged and left for the PM team, correctly not re-decided here | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "highlight: closeTo(x.value, x.read)" |

All 4 of 4 rows to cover opened (exceeds the 1-in-5/min-5 floor, since the slice has only 4 rows, all no-build).

## 3. Send back
None: nothing to send back. The 3 test tasks exactly cover the 3 proofs (no automation-agent twin needed, since every proof's oracle is `screen` only), each no-build row's code quote holds at the current, already-built code, and no automation, stored field or old data this change reaches is left untouched by a task.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

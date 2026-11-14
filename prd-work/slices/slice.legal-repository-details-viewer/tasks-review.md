---
id: tasks-review.legal-repository-details-viewer
kind: tasks-review
slice: slice.legal-repository-details-viewer
reviewed_by: fresh reviewer, no task of this slice
verdict: pass
goes_to: none
cost: 1 reader run, read tasks.md, chg.md, today.md, cases.md, prd/proofs.md and the live code file; under 5 minutes
task_count: 1
range: 1 to 1
judged: 0d3d8b02e38b01c30967885b08f7a66a35531471ee6bf969dd5ecc08c3c55ed6
---

# Size check: slice.legal-repository-details-viewer

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in `prd/part-0-front/features.md` row `feat.repository-details` (not marked `(default ...)`) | yes |
| c.rows | rows to cover | 1 | 1 — `chg.md`'s only `changed` id that is a rule, `legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is` (the other, `screen.repository-details.document`, is a screen-control id, which `start.py`'s own rows-to-cover count excludes) | yes |
| c.build | rows to build | 0 | 0 — I read `app/src/clavia/repository/RepositoryDocumentPage.tsx` myself: it already mounts `FileViewer` on `d.fileUrl`, with `name` from `d.name`/`d.fileFormat` and `mimeType` from `mimeFromFormat[d.fileFormat]`, exactly the section-4 claim; nothing to build | yes |
| c.proofs | proofs | 1 | 1 — `proof.repository-details-viewer-shows-signed-file-as-is` in `prd/proofs.md`, row status `agreed`, oracle `screen` only | yes |
| c.count | tasks | 1 | 1, inside range 1 to 1 | yes |
| c.agent | test agent | ua:test-author-agent | matches "Which agent runs a test" (SKILL.md): oracle is `screen` only, with a setup (open a document, scroll it) a person can make on the screen — no `stored`, `api` or `run` part, so no `ua:automation-agent` task is needed | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is | task:test-viewer-shows-signed-file-as-is | yes: the task's proof (`proof.repository-details-viewer-shows-signed-file-as-is`) names the exact fail conditions the rule protects — page skipped/blank/redrawn, scan replaced by extracted text, or the pane accepting typed input — and the task cites the right proof and the right row | fe:clavia/repository/RepositoryDocumentPage.tsx "mimeType={mimeFromFormat[d.fileFormat] ?? undefined}" |

Section 4's one row (same id, "needs no build") I also opened directly: the quote in `tasks.md` is a verbatim line of the live file, found with `grep -n "mimeType={mimeFromFormat"` on this branch, not copied from `today.md`'s older claim ("no viewer mounted yet") — the code has since moved; the planner's section 4 note matches the file as it stands now, not the stale `today.md` snapshot.

## 3. Send back
None: nothing to send back. One row to cover, no build needed (confirmed by reading the live file, not just trusting the note), one proof, one test task of the right kind, count and range both 1 to 1.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

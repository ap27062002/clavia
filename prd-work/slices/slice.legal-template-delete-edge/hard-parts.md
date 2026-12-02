---
id: hard-parts.slice.legal-template-delete-edge
kind: hard-parts
slice: slice.legal-template-delete-edge
change: chg.2026-11-30.legal-template-delete-edge
status: draft
---

# Hard parts: slice.legal-template-delete-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/delete.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.half-done-delete | A delete that stops part way | SharePoint may not answer; the rest must retry by itself, keep it off lists, and bring it back when it cannot finish | code.1 | fe:clavia/templates/api/list.ts "could not finish: it comes back, so Delete can be pressed again" | legal-template.delete~half-done-delete; proof: SharePoint not answering three times brings it back with a notice | kept |
| hp.gone-page-words | A page still open on a gone template | the shared refusal and the page do not say the book's words | code.2 | fe:clavia/templates/page/PageShell.tsx "TODO(shell): legal-template.r.a-deleted-templates-link-says-so" | legal-template.delete~a-page-still-open; proof: the page shows This template has been deleted. | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | hp.half-done-delete |
| nothing stored yet | does not apply here; see the backend tasks in tasks.md |

---
id: hard-parts.slice.legal-template-delete
kind: hard-parts
slice: slice.legal-template-delete
change: chg.2026-11-30.legal-template-delete
status: draft
---

# Hard parts: slice.legal-template-delete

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
| hp.undo-then-final | Undo window, then a final delete | the template must look gone at once but stay whole until the message goes; the final erase must not race an Undo | code.1 | fe:clavia/templates/api/list.ts "const finishing = new Set<string>()" | legal-template.delete~legal-template-version.l.template; proof: Undo within 10 s brings everything back | kept |
| hp.final-delete-from-the-screen | The final delete is started by the browser | a closed tab never erases; the automation must own the timer | code.2 | fe:clavia/templates/list/statusActions.tsx "onAutoClose: gone," | proof: the template is erased 10 s after Delete with the tab closed | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | hp.undo-then-final |
| nothing stored yet | does not apply here; see the backend tasks in tasks.md |

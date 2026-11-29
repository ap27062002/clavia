---
id: hard-parts.slice.legal-template-archive-edge
kind: hard-parts
slice: slice.legal-template-archive-edge
change: chg.2026-11-30.legal-template-archive-edge
status: draft
---

# Hard parts: slice.legal-template-archive-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/archive.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.late-save-race | A save from another tab racing the archive | the refusal must be on the server, not only in the screen, or a late save lands on a read-only template | code.1 | fe:clavia/templates/api/_shared.ts "export function allow(action: TemplateAction, t?: Template) {" | legal-template.archive~a-page-still-open; proof: a save sent after the archive changes nothing | kept |
| hp.word-session-faked | The Word session is faked | the real reclaim reads a SharePoint file; the build only proves the order (reclaim, then read only) | code.2 | fe:clavia/templates/api/list.ts "await reclaimIntoTheDraft(id)" | legal-template.archive~open-word-session; proof: Grace's Word typing is in the draft after Roger archives | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | hp.late-save-race |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | hp.word-session-faked |

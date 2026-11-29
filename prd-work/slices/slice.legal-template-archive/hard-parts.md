---
id: hard-parts.slice.legal-template-archive
kind: hard-parts
slice: slice.legal-template-archive
change: chg.2026-11-30.legal-template-archive
status: draft
---

# Hard parts: slice.legal-template-archive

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
| hp.undo-window | Undo for 10 seconds, with the Activity line only after it | the line must never be written first and removed; the in-memory build keeps a pending set and writes the line from the toast's close | code.1 | fe:clavia/templates/api/list.ts "const pendingArchives = new Set<string>()" | legal-template.archive~legal-template.history; proof: the line appears once after 10 s and never after Undo | kept |
| hp.in-memory-only | Nothing is stored | the archive lives in the browser store; the real automation must set status, hold the pending line server side and refuse late writes | code.2 | fe:clavia/templates/api/list.ts "This is the in-memory "server"" | proof: the archive survives a reload once the automation is built | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | hp.undo-window |
| nothing stored yet | hp.in-memory-only |

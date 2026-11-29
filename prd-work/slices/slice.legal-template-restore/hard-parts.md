---
id: hard-parts.slice.legal-template-restore
kind: hard-parts
slice: slice.legal-template-restore
change: chg.2026-11-30.legal-template-restore
status: draft
---

# Hard parts: slice.legal-template-restore

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/restore.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.who-before-read-only | Who may before read only | an Archived template is read only, so the generic allow() would refuse with the read-only words; restore checks who may first | code.1 | fe:clavia/templates/api/list.ts "who may comes first: an Archived template is read only, but restore is how it stops being so" | legal-template.restore.k.not-allowed; proof: a Commenter's restore is refused as not allowed | kept |
| hp.in-memory-only | Nothing is stored | the restore lives in the browser store | code.2 | fe:clavia/templates/api/list.ts "This is the in-memory "server"" | proof: a restore survives a reload once the automation is built | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | hp.in-memory-only |

---
id: hard-parts.slice.legal-template-restore-edge
kind: hard-parts
slice: slice.legal-template-restore-edge
change: chg.2026-11-30.legal-template-restore-edge
status: draft
---

# Hard parts: slice.legal-template-restore-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/restore.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.two-restores-at-once | Two restores at once | on a server both may read Archived; the status check and the write must be one step or two lines are written | code.1 | fe:clavia/templates/api/list.ts "changes nothing, writes no line, and is not an error" | legal-template.restore.k.two-at-once; proof: Grace and Roger restore together and Activity has one line | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | hp.two-restores-at-once |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | does not apply here; see the backend tasks in tasks.md |

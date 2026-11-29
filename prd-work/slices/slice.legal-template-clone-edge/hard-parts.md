---
id: hard-parts.slice.legal-template-clone-edge
kind: hard-parts
slice: slice.legal-template-clone-edge
change: chg.2026-11-30.legal-template-clone-edge
status: draft
---

# Hard parts: slice.legal-template-clone-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/clone.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.same-name-race | Two clones at once with one name | a uniqueness check on the name would refuse the second; the build has none, as the book wants | code.1 | fe:clavia/templates/api/list.ts "a draft may hold" | proof: two clones at once make two drafts of one name | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | hp.same-name-race |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | does not apply here; see the backend tasks in tasks.md |

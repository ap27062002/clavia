---
id: hard-parts.slice.legal-template-clone
kind: hard-parts
slice: slice.legal-template-clone
change: chg.2026-11-30.legal-template-clone
status: draft
---

# Hard parts: slice.legal-template-clone

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `part-3-templates/legal-template/clone.md` | finders/book.md (not written: done after the build) | 0 |
| code | the slice's files under app/src/clavia/templates/ | finders/code.md (not written: done after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | no read limits in the in-memory api | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.which-version-is-copied | Which version is copied | the server, not the call, must decide owner and version: the owner copies the draft, anyone else the last published version | code.1 | fe:clavia/templates/api/list.ts "the call carries only the template and the name" | proof: the server sets the owner and the version copied whatever the call says | kept |
| hp.in-memory-only | Nothing is stored | the copy lives in the browser store until the Clone automation exists | code.2 | fe:clavia/templates/api/list.ts "store().add(copy)" | proof: a clone survives a reload once the automation is built | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at the same time | does not apply: covered by a decided rule in cases.md section 7 |
| a step that fails half way | does not apply: one call, one write |
| nothing stored yet | hp.in-memory-only |

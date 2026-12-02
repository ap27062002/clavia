---
id: hard-parts.slice.legal-template-upload-build-and-reply
kind: hard-parts
slice: slice.legal-template-upload-build-and-reply
change: chg.2026-11-30.legal-template-upload-build-and-reply
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-upload-build-and-reply

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/upload-build-and-reply.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chat.ts | inline (written after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.build-once | A lost answer must not build twice | the in-memory api refuses a second answer to a settled card; the real automation must do the same across a dropped connection | code.1 | today.md t.03 | proof: proof.upload-a-lost-connection-while-building-makes-no-second-template | kept |
| hp.build-reads-back | Drafts must read back after a reload | the store is in memory, so nothing survives a reload until the backend writes legal_template | code.2 | today.md t.04 | proof: proof.upload-four-files-reads-back-after-a-reload | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | hp.build-once |
| what if the linked thing goes mid-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| what has no backend yet | hp.build-once |
| who may, checked at the server | owed to the backend automation (tasks.md section 3) |

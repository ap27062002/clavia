---
id: hard-parts.slice.legal-template-upload-read-template-files
kind: hard-parts
slice: slice.legal-template-upload-read-template-files
change: chg.2026-11-30.legal-template-upload-read-template-files
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-upload-read-template-files

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/upload-read-template-files.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chatLibrary.ts, fe:clavia/templates/api/chat.ts | inline (written after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.read-is-guessed-from-the-name | The kind of file is guessed from its name | every rule here depends on reading content (blanks, OCR, tracked changes); the build only fakes it from the name, so a test on real files will fail until the backend reads them | code.1 | today.md t.01, t.07, t.09 | proof: proof.upload-tracked-changes-are-accepted-and-comments-dropped on the real backend | kept |
| hp.read-signatures | Signatures and certificate pages must go | a filled-in copy must lose its signatures; with no real file there is nothing to remove yet | code.2 | today.md t.04 | proof: proof.upload-a-signed-copy-of-a-kept-template-recommends-a-new-one | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | does not apply here: a settled card refuses a second answer (answerTemplateCard) |
| what if the linked thing goes mid-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| what has no backend yet | hp.read-is-guessed-from-the-name |
| who may, checked at the server | owed to the backend automation (tasks.md section 3) |

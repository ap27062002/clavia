---
id: hard-parts.slice.legal-template-start-uploading
kind: hard-parts
slice: slice.legal-template-start-uploading
change: chg.2026-11-30.legal-template-start-uploading
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-start-uploading

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/start-uploading.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chat.ts, fe:clavia/templates/api/chatLibrary.ts, fe:clavia/templates/chat/UploadTemplatesDialog.tsx, fe:clavia/templates/chat/FileDialog.tsx, fe:clavia/templates/who.ts | inline (written after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.upload-file-not-read | The file is never really read | the in-memory api builds from library wording, so r.the-file-is-kept-as-it-is cannot hold until a real reader exists | code.1 | today.md t.18 | proof: proof.upload-a-blank-template-keeps-its-marked-blanks on the real backend; out of slice: slice.legal-template-upload-read-template-files | kept |
| hp.upload-server-check | The who-may check is only in the browser and the in-memory api | r.who-may asks for a refusal at the server too; there is no server yet | code.2 | today.md t.01, t.03 | proof: proof.upload-a-non-legal-person-cannot-start-upload against the automation | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | does not apply here: a settled card refuses a second answer (answerTemplateCard) |
| what if the linked thing goes mid-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| what has no backend yet | hp.upload-file-not-read |
| who may, checked at the server | hp.upload-server-check |

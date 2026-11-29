---
id: hard-parts.slice.legal-template-upload-group-and-name
kind: hard-parts
slice: slice.legal-template-upload-group-and-name
change: chg.2026-11-30.legal-template-upload-group-and-name
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-upload-group-and-name

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/upload-group-and-name.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chat.ts, fe:clavia/templates/api/chatLibrary.ts, fe:clavia/templates/chat/GroupingCard.tsx | inline (written after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.group-by-name | Upload groups by name, the book by the same four | grouping by name hides the wording question for files that differ in name; changing it changes which cards a person sees | code.1 | today.md t.01 | task:upload-group-same-four; proof: proof.upload-the-same-document-twice-and-the-wording-question | kept |
| hp.run-in-memory | The run lives only in browser memory | cards waiting mid-run are lost on reload; two people uploading the same name at once is only safe because freeName runs in one store | code.2 | today.md t.05 | proof: proof.upload-two-people-upload-the-same-name-at-once on the real backend | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | does not apply here: a settled card refuses a second answer (answerTemplateCard) |
| what if the linked thing goes mid-way | see legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| what has no backend yet | hp.group-by-name |
| who may, checked at the server | owed to the backend automation (tasks.md section 3) |

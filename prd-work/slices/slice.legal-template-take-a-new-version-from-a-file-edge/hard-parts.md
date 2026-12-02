---
id: hard-parts.slice.legal-template-take-a-new-version-from-a-file-edge
kind: hard-parts
slice: slice.legal-template-take-a-new-version-from-a-file-edge
change: chg.2026-11-30.legal-template-take-a-new-version-from-a-file-edge
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-take-a-new-version-from-a-file-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/take-a-new-version-from-a-file.md and its proofs | inline (written after the build) | 0 |
| code | fe:clavia/templates/api/chat.ts | inline (written after the build) | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | read limits in the in-memory api: none | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.gone-between-answer-and-save | The kept template can go between the answer and the save | the blanks card sits between the Existing answer and the save; the build checks only at the answer, so an archive during the blanks card still lands a version | code.1 | today.md t.04 | task:new-version-gone-at-save; proof: proof.upload-kept-template-archived-before-the-save | kept |
| hp.word-session-faked | The Word session is faked | syncing into an open Word file and keeping the Word user's paragraph needs the real Word session; the build replaces the whole draft | code.2 | today.md t.06 | task:new-version-word-sync; proof: proof.upload-new-version-while-the-kept-template-is-open-in-word | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| what if it runs twice / a lost answer | does not apply here: a settled card refuses a second answer (answerTemplateCard) |
| what if the linked thing goes mid-way | hp.gone-between-answer-and-save |
| what has no backend yet | hp.gone-between-answer-and-save |
| who may, checked at the server | owed to the backend automation (tasks.md section 3) |

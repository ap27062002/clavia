---
id: tasks.legal-template-upload-group-and-name-edge
kind: tasks
slice: slice.legal-template-upload-group-and-name-edge
change: chg.2026-11-30.legal-template-upload-group-and-name-edge
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-upload-group-and-name-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/upload-group-and-name.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 2 | part-3-templates/legal-template/upload-group-and-name.md |
| proofs | 4 | prd/proofs.md |
| build items | 2 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | nextGroupStep steps 2 and 3, groupQuestionAnswer | fe:clavia/templates/api/chat.ts "options: [{ label: 'What most of them say', recommended: true }, { label: 'The newest file' }, { label: 'Market standard' }]" | fe:clavia/templates/api/chat.ts |
| code-app: clavia/templates/chat/QuestionCard.tsx | code-app | Something else on a non-fixed card | fe:clavia/templates/chat/QuestionCard.tsx "placeholder="Something else"" | fe:clavia/templates/chat/QuestionCard.tsx |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-wording-card | the wording question offers What most of them say (Recommended) · The newest file · Market standard · Something else; skipped takes what most say (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep; clavia/templates/chat/QuestionCard.tsx | legal-template.upload-group-and-name.r.the-wording-question-in-upload | proof.upload-the-wording-question-skipped-takes-what-most-say | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-how-to-go-on-card | the how-to-go-on card shows the agreed words and four options, Apply my suggestions Recommended (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | proof.upload-a-gdpr-note-asks-how-to-go-on-and-keeps-the-file | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-wording-basis-and-tie | show each wording option with its wording and basis, and take the newest file on a tie when skipped (owed) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep | legal-template.upload-group-and-name.r.the-wording-question-in-upload | proof.upload-the-wording-question-skipped-on-a-tie-takes-the-newest | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-how-to-go-on-own-steps | add the next steps Clavia proposes from what it found, with the real count of suggestions (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities) | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | proof.upload-a-gdpr-note-asks-how-to-go-on-and-keeps-the-file | none | automation | ua:automation-agent | none: one run, a handful of files | none |
| task:test-upload-edge-cards | no unit test is named after these proofs yet (owed) | test | test: wording question skipped, tie, how-to-go-on words | legal-template.upload-group-and-name.r.the-wording-question-in-upload, legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | proof.upload-the-wording-question-skipped-takes-what-most-say, proof.upload-the-wording-question-skipped-on-a-tie-takes-the-newest | none | test | ua:test-author-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-the-wording-question-skipped-takes-what-most-say, proof.upload-the-wording-question-skipped-on-a-tie-takes-the-newest, proof.upload-the-same-document-twice-and-the-wording-question, proof.upload-a-gdpr-note-asks-how-to-go-on-and-keeps-the-file.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): none named after this slice's proofs.

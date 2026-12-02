---
id: tasks.legal-template-take-a-new-version-from-a-file-edge
kind: tasks
slice: slice.legal-template-take-a-new-version-from-a-file-edge
change: chg.2026-11-30.legal-template-take-a-new-version-from-a-file-edge
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-take-a-new-version-from-a-file-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/take-a-new-version-from-a-file.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 3 | part-3-templates/legal-template/take-a-new-version-from-a-file.md |
| proofs | 5 | prd/proofs.md |
| build items | 1 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | groupQuestionAnswer (unpublished, gone), stopOrNew, takeVersionInto, takeANewVersionFromAFile | fe:clavia/templates/api/chat.ts "if (hasUnpublishedChanges(kept)) {" | fe:clavia/templates/api/chat.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:new-version-unpublished | unpublished changes in the kept draft are asked about first, naming who made them; No keeps them and asks Make a new template · Stop here (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupQuestionAnswer, stopOrNew | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | proof.upload-over-unpublished-changes-yes-replaces-them, proof.upload-over-unpublished-changes-no-keeps-them | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:new-version-gone-at-answer | a kept template archived or deleted by the Existing answer says "<name> is no longer available." and asks again (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupQuestionAnswer | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | proof.upload-kept-template-archived-before-the-save | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-new-version-unpublished | unit tests named after the proofs pass on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | proof.upload-over-unpublished-changes-yes-replaces-them, proof.upload-over-unpublished-changes-no-keeps-them | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:new-version-gone-at-save | re-check archived and deleted at the save, with the agreed words, and ask again (owed) | frontend | code-app: clavia/templates/api/chat.ts takeVersionInto | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | proof.upload-kept-template-archived-before-the-save, proof.upload-kept-template-deleted-before-the-save | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:new-version-word-sync | sync the new version into an open Word file, keeping the Word user's paragraph, as Edit with Chat does (owed) | backend | automation: Template Word sync (new, searched: word in backend/entities) | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | proof.upload-new-version-while-the-kept-template-is-open-in-word | none | automation | ua:automation-agent | none: one run, a handful of files | none |
| task:test-new-version-gone-and-word | no unit test is named after the archived, deleted or Word proofs yet (owed) | test | test: kept template archived / deleted before the save; open in Word | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | proof.upload-kept-template-deleted-before-the-save, proof.upload-new-version-while-the-kept-template-is-open-in-word | none | test | ua:test-author-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-over-unpublished-changes-yes-replaces-them, proof.upload-over-unpublished-changes-no-keeps-them, proof.upload-kept-template-archived-before-the-save, proof.upload-kept-template-deleted-before-the-save, proof.upload-new-version-while-the-kept-template-is-open-in-word.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-over-unpublished-changes-yes-replaces-them, proof.upload-over-unpublished-changes-no-keeps-them.

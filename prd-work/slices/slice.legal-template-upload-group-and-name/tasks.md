---
id: tasks.legal-template-upload-group-and-name
kind: tasks
slice: slice.legal-template-upload-group-and-name
change: chg.2026-11-30.legal-template-upload-group-and-name
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-upload-group-and-name

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/upload-group-and-name.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 6 | part-3-templates/legal-template/upload-group-and-name.md |
| proofs | 12 | prd/proofs.md |
| build items | 3 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | groupItems, groupingCard, nextGroupStep, groupQuestionAnswer, buildGroups (note lines) | fe:clavia/templates/api/chat.ts "(flow === 'extract' || g.items[0]!.title.toLowerCase() === i.title.toLowerCase())" | fe:clavia/templates/api/chat.ts |
| code-app: clavia/templates/api/chatLibrary.ts | code-app | readFile title cleaning | fe:clavia/templates/api/chatLibrary.ts ".replace(/\s*[–-]\s*(our paper|standard terms|template|final|signed|executed)\b.*$/i, '')" | fe:clavia/templates/api/chatLibrary.ts |
| code-app: clavia/templates/chat/GroupingCard.tsx | code-app | the grouping card | fe:clavia/templates/chat/GroupingCard.tsx | fe:clavia/templates/chat/GroupingCard.tsx |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-grouping | the grouping card shows what becomes which template and what is left out; nothing is built before Build these (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupItems, groupingCard | legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload-group-and-name.r.how-upload-names-a-template | proof.upload-four-files-opens-a-chat-and-reads, proof.upload-cleans-the-file-name | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-order | after Build these each template goes new-or-version, wording, how-to-go-on, then one blanks card (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep | legal-template.upload-group-and-name.r.the-order-after-build-these, legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on | proof.upload-four-files-builds-and-replies, proof.upload-a-gdpr-note-asks-how-to-go-on-and-keeps-the-file | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-note | the note is followed for governing law, and the reply says what it did or could not (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep, buildGroups | legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be, legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did | proof.upload-the-context-note-is-the-first-message-and-is-followed | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-upload-group | the four-files unit test walks every card to the build on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.upload-group-and-name.r.the-order-after-build-these | proof.upload-four-files-builds-and-replies | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:upload-group-same-four | group by type, language, jurisdiction and side as Extract does, not by name (owed) | frontend | code-app: clavia/templates/api/chat.ts groupItems | legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups | proof.upload-the-same-document-twice-and-the-wording-question | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-note-names-and-side | follow "Name them for EMEA" and "These are our supplier templates" (owed) | frontend | code-app: clavia/templates/api/chat.ts nextGroupStep | legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be | proof.upload-a-naming-and-side-note-is-followed | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-group-automation | the backend run groups, researches the note with a real source, and keeps the run state across a reload (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities) | legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups, legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on | proof.upload-two-people-upload-the-same-name-at-once, proof.upload-a-gdpr-note-and-apply-my-suggestions | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-four-files-builds-and-replies, proof.upload-the-context-note-is-the-first-message-and-is-followed, proof.upload-the-same-document-twice-and-the-wording-question, proof.upload-two-people-upload-the-same-name-at-once, proof.upload-a-gdpr-note-asks-how-to-go-on-and-keeps-the-file, proof.upload-a-renamed-file-in-a-group-does-not-name-it, proof.upload-a-naming-and-side-note-is-followed, proof.upload-cleans-the-file-name, proof.upload-a-gdpr-note-and-apply-my-suggestions, proof.upload-a-gdpr-note-and-i-will-make-the-changes-myself, proof.upload-a-gdpr-note-and-only-replace-the-placeholders, proof.upload-cards-with-long-names-and-many-rows.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-four-files-builds-and-replies.

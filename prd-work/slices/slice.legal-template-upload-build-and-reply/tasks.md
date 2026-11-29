---
id: tasks.legal-template-upload-build-and-reply
kind: tasks
slice: slice.legal-template-upload-build-and-reply
change: chg.2026-11-30.legal-template-upload-build-and-reply
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-upload-build-and-reply

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/upload-build-and-reply.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 6 | part-3-templates/legal-template/upload-build-and-reply.md |
| proofs | 9 | prd/proofs.md |
| build items | 1 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | buildGroups, makeDraft, noneUsable, answerTemplateCard | fe:clavia/templates/api/chat.ts "flow === 'upload' ? `Made ${t.name}`" | fe:clavia/templates/api/chat.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-build | each template is built as a Draft v1 the uploader owns, shared with no one, with one building step each (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts buildGroups, makeDraft | legal-template.upload-build-and-reply.r.the-building-steps, legal-template.upload-build-and-reply.r.makes-one-draft-per-template, legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | proof.upload-four-files-builds-and-replies, proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-reply | the reply says what was made, the note line, each warning, each file left out, Things to look at, and ends as agreed; nothing usable makes nothing (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts buildGroups, noneUsable | legal-template.upload-build-and-reply.r.the-reply-of-upload, legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing, legal-template.upload-build-and-reply.r.things-to-look-at | proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-things-to-look-at-changes-nothing | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-upload-build | unit tests named after the proofs pass on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.upload-build-and-reply.r.makes-one-draft-per-template, legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing | proof.upload-four-files-builds-and-replies, proof.upload-files-that-cannot-be-used-make-nothing | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:upload-build-automation | a backend automation writes each legal_template Draft v1 with owner, details and placeholder style from the file, its version and history rows, once per answer (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities); object: legal_template | legal-template.upload-build-and-reply.r.makes-one-draft-per-template, legal-template.upload-build-and-reply.r.the-building-steps, legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added | proof.upload-four-files-reads-back-after-a-reload, proof.upload-a-lost-connection-while-building-makes-no-second-template, proof.upload-sets-details-from-the-file | none | automation | ua:automation-agent | none: one run, a handful of files | none |
| task:upload-check-automation | the check runs against market samples and the jurisdiction's law and fills Things to look at, changing nothing (owed) | backend | automation: Template Upload (new) | legal-template.upload-build-and-reply.r.things-to-look-at | proof.upload-things-to-look-at-changes-nothing | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-four-files-builds-and-replies, proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-two-people-upload-the-same-name-at-once, proof.upload-things-to-look-at-changes-nothing, proof.upload-four-files-reads-back-after-a-reload, proof.upload-sets-details-from-the-file, proof.upload-a-lost-connection-while-building-makes-no-second-template, proof.upload-a-gdpr-note-and-apply-my-suggestions, proof.tpl-upload-two-files-makes-two-drafts-the-uploader-owns-in-one-chat.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-four-files-builds-and-replies, proof.upload-files-that-cannot-be-used-make-nothing.

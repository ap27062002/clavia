---
id: tasks.legal-template-upload-sort-out-other-files
kind: tasks
slice: slice.legal-template-upload-sort-out-other-files
change: chg.2026-11-30.legal-template-upload-sort-out-other-files
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-upload-sort-out-other-files

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/upload-sort-out-other-files.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 5 | part-3-templates/legal-template/upload-sort-out-other-files.md |
| proofs | 4 | prd/proofs.md |
| build items | 2 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chatLibrary.ts | code-app | readFile: left-out reasons from the name | fe:clavia/templates/api/chatLibrary.ts "else if (/memo|policy|guide|notes|minutes|pricing|deck/i.test(words) && !amendment) r.out = 'not-a-contract'" | fe:clavia/templates/api/chatLibrary.ts |
| code-app: clavia/templates/api/chat.ts | code-app | LEFT_OUT_WORDS, BRING_BACK, sayLeftOut, groupItems, startUploading | fe:clavia/templates/api/chat.ts "was not used: it doesn't read like a contract template." | fe:clavia/templates/api/chat.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-left-out | not-a-contract, password-protected and unreadable files are left out with their words and no way back (done on templates-fe) | frontend | code-app: clavia/templates/api/chatLibrary.ts readFile; clavia/templates/api/chat.ts sayLeftOut | legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload-sort-out-other-files.r.file-password-protected, legal-template.upload-sort-out-other-files.r.file-cannot-be-opened | proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-a-german-file-and-two-bad-files | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-join-and-split | the same document twice makes one template; another language makes its own (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupItems, startUploading | legal-template.upload-sort-out-other-files.r.file-the-same-document-twice, legal-template.upload-sort-out-other-files.r.file-in-another-language | proof.upload-the-same-document-twice-and-the-wording-question, proof.upload-a-german-file-and-two-bad-files | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-upload-left-out | unit tests named after the proofs pass on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload-sort-out-other-files.r.file-password-protected | proof.upload-files-that-cannot-be-used-make-nothing | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:upload-sort-automation | the backend reader tells a non-contract, a locked or broken file, a duplicate by content and the language from the file itself (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities) | legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload-sort-out-other-files.r.file-password-protected, legal-template.upload-sort-out-other-files.r.file-cannot-be-opened, legal-template.upload-sort-out-other-files.r.file-the-same-document-twice, legal-template.upload-sort-out-other-files.r.file-in-another-language | proof.upload-the-same-document-twice-and-the-wording-question, proof.upload-a-german-file-and-two-bad-files | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-the-same-document-twice-and-the-wording-question, proof.upload-a-german-file-and-two-bad-files, proof.upload-four-files-opens-a-chat-and-reads.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-four-files-opens-a-chat-and-reads.

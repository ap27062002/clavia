---
id: tasks.legal-template-upload-read-template-files
kind: tasks
slice: slice.legal-template-upload-read-template-files
change: chg.2026-11-30.legal-template-upload-read-template-files
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-upload-read-template-files

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/upload-read-template-files.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 6 | part-3-templates/legal-template/upload-read-template-files.md |
| proofs | 6 | prd/proofs.md |
| build items | 2 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chatLibrary.ts | code-app | readFile: the canned reading of a file from its name | fe:clavia/templates/api/chatLibrary.ts "shape: filled ? 'filled' : /blank|template|\[|\{\{|_{3,}/i.test(words) ? 'blank' : 'no-blanks'" | fe:clavia/templates/api/chatLibrary.ts |
| code-app: clavia/templates/api/chat.ts | code-app | buildGroups reply warnings, nextGroupStep blanks intro | fe:clavia/templates/api/chat.ts "blanks are already marked." | fe:clavia/templates/api/chat.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-read-canned | each file is sorted as blank, no-blanks or filled, PDF, scan or tracked (from its name) and the right intro and warning lines are said (done on templates-fe) | frontend | code-app: clavia/templates/api/chatLibrary.ts readFile; clavia/templates/api/chat.ts buildGroups | legal-template.upload-read-template-files.r.file-blank-template-with-blanks, legal-template.upload-read-template-files.r.file-template-with-no-blanks, legal-template.upload-read-template-files.r.file-filled-in-or-signed, legal-template.upload-read-template-files.r.file-pdf, legal-template.upload-read-template-files.r.file-scan, legal-template.upload-read-template-files.r.file-with-tracked-changes | proof.upload-a-blank-template-keeps-its-marked-blanks, proof.upload-a-template-with-no-blanks-suggests-fields | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-upload-read | the four-files unit test checks the reply on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.upload-read-template-files.r.file-filled-in-or-signed | proof.upload-four-files-builds-and-replies | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:upload-read-automation | a backend reader opens each real file: keeps marked blanks, converts a PDF to Word, runs text recognition on a scan, accepts tracked changes and drops comments, removes signatures (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities) | legal-template.upload-read-template-files.r.file-blank-template-with-blanks, legal-template.upload-read-template-files.r.file-pdf, legal-template.upload-read-template-files.r.file-scan, legal-template.upload-read-template-files.r.file-with-tracked-changes, legal-template.upload-read-template-files.r.file-filled-in-or-signed | proof.upload-tracked-changes-are-accepted-and-comments-dropped, proof.upload-a-scan-goes-to-text-recognition-and-nothing-else | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-tracked-changes-are-accepted-and-comments-dropped, proof.upload-a-signed-copy-of-a-kept-template-recommends-a-new-one, proof.upload-a-blank-template-keeps-its-marked-blanks, proof.upload-a-template-with-no-blanks-suggests-fields, proof.upload-a-scan-goes-to-text-recognition-and-nothing-else, proof.upload-four-files-builds-and-replies.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-four-files-builds-and-replies.

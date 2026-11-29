---
id: tasks.legal-template-start-uploading
kind: tasks
slice: slice.legal-template-start-uploading
change: chg.2026-11-30.legal-template-start-uploading
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-start-uploading

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/start-uploading.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 9 | part-3-templates/legal-template/start-uploading.md |
| proofs | 9 | prd/proofs.md |
| build items | 5 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | startUploading, readFilesSteps | fe:clavia/templates/api/chat.ts "allow('describe')" | fe:clavia/templates/api/chat.ts |
| code-app: clavia/templates/api/chatLibrary.ts | code-app | fileKindOf, checkChatFiles, readFile | fe:clavia/templates/api/chatLibrary.ts "return ext === 'pdf' || ext === 'doc' || ext === 'docx' ? ext : undefined" | fe:clavia/templates/api/chatLibrary.ts |
| code-app: clavia/templates/chat/UploadTemplatesDialog.tsx | code-app | Upload Templates dialog → new chat | fe:clavia/templates/chat/UploadTemplatesDialog.tsx "if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')" | fe:clavia/templates/chat/UploadTemplatesDialog.tsx |
| code-app: clavia/templates/chat/FileDialog.tsx | code-app | the shared file dialog: Rename, Remove, Context, Upload N Files | fe:clavia/templates/chat/FileDialog.tsx "onRename={(label) => setFiles((all) => all.map((x, j) => (j === i ? { ...x, label } : x)))}" | fe:clavia/templates/chat/FileDialog.tsx |
| code-app: clavia/templates/who.ts | code-app | can(describe) | fe:clavia/templates/who.ts "action === 'describe' || action === 'take-a-new-version-from-a-file') return isLegal(p)" | fe:clavia/templates/who.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:upload-dialog | the Upload Templates dialog takes PDF/DOC/DOCX once each, Rename, Remove, Context, Upload N Files, Cancel keeps nothing (done on templates-fe) | frontend | code-app: clavia/templates/chat/UploadTemplatesDialog.tsx, clavia/templates/chat/FileDialog.tsx | legal-template.start-uploading.r.only-pdf-doc-docx, legal-template.start-uploading.r.a-renamed-file-names-its-template, legal-template.start-uploading.r.upload-opens-a-chat | proof.upload-dialog-refuses-wrong-types-and-second-copies, proof.upload-dialog-cancel-and-close-keep-nothing | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-who-may | only a Legal role starts Upload, in the dialog and in the api (done on templates-fe) | frontend | code-app: clavia/templates/who.ts, clavia/templates/api/chat.ts | legal-template.start-uploading.r.who-may | proof.upload-a-non-legal-person-cannot-start-upload | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:upload-first-message-and-steps | Upload opens a chat whose first message is the note or the default words, and shows the working steps (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts startUploading | legal-template.start-uploading.r.the-context-is-the-first-message, legal-template.start-uploading.r.the-working-steps-of-upload, legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content | proof.upload-four-files-opens-a-chat-and-reads, proof.upload-the-context-note-is-the-first-message-and-is-followed | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-upload-start | unit tests named after the proofs pass on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.start-uploading.r.who-may, legal-template.start-uploading.r.upload-opens-a-chat | proof.upload-four-files-opens-a-chat-and-reads, proof.upload-a-non-legal-person-cannot-start-upload | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:upload-start-automation | a backend automation starts the Upload run: refuses a non-Legal caller at the server, stores the chat and its first message, reads each real file (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities) | legal-template.start-uploading.r.who-may, legal-template.start-uploading.r.the-file-is-kept-as-it-is, legal-template.start-uploading.r.case-existing-template-file | proof.upload-a-non-legal-person-cannot-start-upload, proof.upload-a-blank-template-keeps-its-marked-blanks | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-four-files-opens-a-chat-and-reads, proof.upload-dialog-refuses-wrong-types-and-second-copies, proof.upload-dialog-cancel-and-close-keep-nothing, proof.upload-the-context-note-is-the-first-message-and-is-followed, proof.upload-a-non-legal-person-cannot-start-upload, proof.upload-a-renamed-single-file-names-its-template, proof.upload-dialog-long-names-and-many-files, proof.upload-a-blank-template-keeps-its-marked-blanks, proof.upload-things-to-look-at-changes-nothing.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-four-files-opens-a-chat-and-reads, proof.upload-a-non-legal-person-cannot-start-upload.

---
id: tasks.legal-template-take-a-new-version-from-a-file
kind: tasks
slice: slice.legal-template-take-a-new-version-from-a-file
change: chg.2026-11-30.legal-template-take-a-new-version-from-a-file
planned_by: slice-writer-upload (Claude Opus 5.5)
status: draft
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-take-a-new-version-from-a-file

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-upload | part-3-templates/legal-template/take-a-new-version-from-a-file.md front matter feature |
| depth | not weighed: written after the build | n/a |
| rows to cover | 7 | part-3-templates/legal-template/take-a-new-version-from-a-file.md |
| proofs | 8 | prd/proofs.md |
| build items | 2 front end files; backend automation owed | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/chat.ts | code-app | groupItems (close match), nextGroupStep (Existing), groupQuestionAnswer, takeVersionInto, takeANewVersionFromAFile | fe:clavia/templates/api/chat.ts "const close = kept.find((t) => t.type === g.type && g.type !== 'other' && (sameName(t.name, g.name)" | fe:clavia/templates/api/chat.ts |
| code-app: clavia/templates/who.ts | code-app | can(take-a-new-version-from-a-file) | fe:clavia/templates/who.ts | fe:clavia/templates/who.ts |
| automation: Template Upload | automation | the real backend for this slice; owed | new, searched: upload in backend/entities | new, searched: upload in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:new-version-question | a file matching a kept template asks Existing with the right Recommended option, once per template (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupItems, nextGroupStep | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended | proof.upload-a-signed-copy-of-a-kept-template-recommends-a-new-one | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:new-version-permission | someone who may not change the kept template gets the permission card; Stop here makes nothing and the rest go on (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts groupQuestionAnswer, stopOrNew | legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | proof.upload-no-edit-right-and-stop-here, proof.upload-a-commenter-cannot-put-in-a-new-version | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:new-version-into-draft | the file's wording goes into the kept draft as a version made by Clavia, owner and share list kept (done on templates-fe) | frontend | code-app: clavia/templates/api/chat.ts takeVersionInto, takeANewVersionFromAFile | legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay | proof.upload-an-editors-new-version-goes-into-the-draft, proof.upload-a-legal-admins-new-version-leaves-owner-and-share-list | none | code-app | ua:code-app-agent | none: one run, a handful of files | none |
| task:test-new-version | unit tests named after the proofs pass on the in-memory api (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts "Upload (LB-1501)" | legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | proof.upload-no-edit-right-and-stop-here, proof.upload-a-commenter-cannot-put-in-a-new-version | none | test | ua:test-author-agent | none: one run, a handful of files | none |
| task:new-version-automation | a backend automation writes the kept template's draft and its new version, checks the right at the server, and compares wording for a close match (owed) | backend | automation: Template Upload (new, searched: upload in backend/entities); object: legal_template, legal_template_version | legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | proof.upload-an-editors-new-version-goes-into-the-draft, proof.upload-four-files-reads-back-after-a-reload | none | automation | ua:automation-agent | none: one run, a handful of files | none |

## 4. Rows that need no build
None: every rule of this slice needs the backend automation; the front end parts are done (section 3).

## 5. Read limits
None: the in-memory api reads whole lists; the backend task names its own paging when it is planned.

## 6. Notes for the person
- The front end is done on templates-fe (PR #971) with an in-memory api; every "owed" task waits on the backend.
- Proofs of this slice: proof.upload-four-files-builds-and-replies, proof.upload-a-signed-copy-of-a-kept-template-recommends-a-new-one, proof.upload-an-editors-new-version-goes-into-the-draft, proof.upload-no-edit-right-and-stop-here, proof.upload-no-edit-right-and-make-a-new-template, proof.upload-a-legal-admins-new-version-leaves-owner-and-share-list, proof.upload-a-commenter-cannot-put-in-a-new-version, proof.upload-four-files-reads-back-after-a-reload.
- Unit tests named after proofs that pass on the in-memory api (run 2026-11-30): proof.upload-no-edit-right-and-stop-here, proof.upload-a-commenter-cannot-put-in-a-new-version, proof.upload-four-files-builds-and-replies.

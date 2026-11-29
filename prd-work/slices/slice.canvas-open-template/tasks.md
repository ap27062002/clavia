---
id: tasks.canvas-open-template
kind: tasks
slice: slice.canvas-open-template
change: chg.2026-11-30.canvas-open-template
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.canvas-open-template

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.beside-the-chat | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 6 | chg.md rules it builds |
| proofs | 6 | prd/proofs.md |
| build items | 7 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: artifact Template kind | code-app | the canvas kind | fe:clavia/artifact/types.ts "type: typeof CanvasType.Template; props: { templateId: string }" | kind.canvas.template |
| code-app: EditWithChatPanel | code-app | the frame | fe:clavia/templates/chat/EditWithChatPanel.tsx "<PageShell templateId={templateId} />" | new, searched: CanvasType.Template in app/src/clavia |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:canvas-template-kind | the canvas takes a Template kind and a template card opens it | UI | code-app: artifact | canvas.open-template.r.a-template-opens-beside-the-conversation | proof.tp-a-card-opens-the-template-beside-the-chat-on-its-draft-and-a-second-card-replaces-it | none | app/src/clavia/artifact/getArtifactState.ts | done on templates-fe |
| task:frame-draws-the-page | the frame draws the template page with the person's controls | UI | code-app: EditWithChatPanel | canvas.open-template.r.the-frame-draws-the-template-page | proof.tp-an-editor-beside-the-chat-gets-what-an-editor-may-use | task:canvas-template-kind | app/src/clavia/templates/chat/EditWithChatPanel.tsx | done on templates-fe |
| task:gone-and-hidden | deleted and no-access keep the frame open with words | UI | code-app: EditWithChatPanel | canvas.open-template.r.a-gone-template-keeps-the-frame-open, canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | proof.tp-a-card-for-a-deleted-template-keeps-the-frame-open-and-says-so, proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it | none | app/src/clavia/templates/chat/EditWithChatPanel.tsx | done on templates-fe |
| task:never-from-the-list | the list opens the page at its own address | UI | code-app: TemplatesListScreen | canvas.open-template.r.never-from-the-list | proof.tp-opened-from-the-list-it-is-the-page-at-its-own-address-not-the-canvas | none | app/src/clavia/templates/list/TemplatesListScreen.tsx | done on templates-fe |
| task:published-only-view | a person who may not see the draft gets the published version, read only | UI | code-app: PageShell | canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version | proof.tp-a-card-pressed-after-the-share-is-taken-away-opens-on-the-published-version | none | app/src/clavia/templates/page/PageShell.tsx | owed (code error) |
| task:server-read-by-role | the backend read sends nothing of a template the person may not see | BE | automation: Get Template | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it | none | backend/entities (new) | owed |
| task:canvas-tests | unit or browser tests for the six proof rows | UI | test: canvas.open-template | canvas.open-template.r.a-template-opens-beside-the-conversation | proof.tp-a-card-opens-the-template-beside-the-chat-on-its-draft-and-a-second-card-replaces-it | none | app/src/clavia/templates/chat (new) | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| canvas.open-template.r.a-gone-template-keeps-the-frame-open | fe:clavia/templates/chat/EditWithChatPanel.tsx "<p className=\"tc-beside-gone\">This template has been deleted.</p>" | open a card for a template deleted in the store | task:canvas-tests |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.tp-a-card-opens-the-template-beside-the-chat-on-its-draft-and-a-second-card-replaces-it | not run |
| proof.tp-an-editor-beside-the-chat-gets-what-an-editor-may-use | not run |
| proof.tp-a-card-pressed-after-the-share-is-taken-away-opens-on-the-published-version | not run |
| proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it | not run |
| proof.tp-a-card-for-a-deleted-template-keeps-the-frame-open-and-says-so | not run |
| proof.tp-opened-from-the-list-it-is-the-page-at-its-own-address-not-the-canvas | not run |

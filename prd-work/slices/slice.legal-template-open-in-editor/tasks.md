---
id: tasks.legal-template-open-in-editor
kind: tasks
slice: slice.legal-template-open-in-editor
change: chg.2026-11-30.legal-template-open-in-editor
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-open-in-editor

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.open-in-word | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 7 | chg.md rules it builds |
| proofs | 8 | prd/proofs.md |
| build items | 6 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/word.ts openInWord | code-app | the action | fe:clavia/templates/api/word.ts "export async function openInWord(id: string): Promise<OpenInWordResult> {" | new, searched: openInWord in app/src/clavia |
| code-app: WordButton / WordModeBanner | code-app | header button and band | fe:clavia/templates/page/word/wordLines.ts "if (live) return can('open-in-editor') ? 'open' : null" | screen.template-page.open-in-word |
| automation: Open Template in Word (owed) | automation | folder and file through the one SharePoint connection | fe:clavia/templates/api/word.ts "return { kind: 'word', url: `https://sharepoint.example/word/${encodeURIComponent(file.fileId)}`" | new, searched: open in word in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:open-in-word-api | openInWord makes the folder and file once, joins the person, writes "opened in Word" once | UI | code-app: api/word.ts | legal-template.open-in-editor.r.the-library-folder-is-made-once, legal-template.open-in-editor.r.a-templates-file-is-made-once | proof.template-first-open-in-word-makes-the-one-folder-and-the-file, proof.template-a-second-template-reuses-the-library-folder, proof.template-two-quick-opens-in-word-join-the-one-file | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:open-in-word-button | the header offers Open in Word in Word mode to who may | UI | code-app: WordButton | legal-template.open-in-editor.r.who-may-and-in-which-mode, legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode | proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter | task:open-in-word-api | app/src/clavia/templates/page/word/WordButton.tsx | done on templates-fe |
| task:fallback | no SharePoint: the open is a download | UI | code-app: api/word.ts | legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download | proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:follow-word | a change while open lands and the session stays (simulated) | UI | code-app: WordSessionSim | legal-template.open-in-editor.r.the-page-follows-word | proof.template-page-follows-a-change-made-in-word-without-a-reload | none | app/src/clavia/templates/page/word/WordSessionSim.tsx | done on templates-fe (simulated) |
| task:open-in-word-automation | the real folder and file through the one SharePoint connection, and Word for the web in a new tab | UI+BE | automation: Open Template in Word | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | none | backend/entities (new) | owed |
| task:remove-word-sim | remove the simulated Word dialog when the real session lands | UI | code-app: WordSessionSim | legal-template.open-in-editor.r.the-page-follows-word | proof.template-page-follows-a-change-made-in-word-without-a-reload | task:open-in-word-automation | app/src/clavia/templates/page/word/WordSessionSim.tsx | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.open-in-editor.r.the-library-folder-is-made-once | fe:clavia/templates/api/word.ts "if (!settings().templateLibraryFolder) {" | word.test.ts "proof.template-a-second-template-reuses-the-library-folder" | task:open-in-word-api |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-first-open-in-word-makes-the-one-folder-and-the-file | not run |
| proof.template-a-second-template-reuses-the-library-folder | not run |
| proof.template-two-quick-opens-in-word-join-the-one-file | not run |
| proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter | not run |
| proof.template-page-follows-a-change-made-in-word-without-a-reload | not run |
| proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing | not run |
| proof.template-open-in-word-button-stays-whole-with-a-long-name-at-two-widths | not run |
| proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | not run |

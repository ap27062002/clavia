---
id: tasks.legal-template-open-in-editor-edge
kind: tasks
slice: slice.legal-template-open-in-editor-edge
change: chg.2026-11-30.legal-template-open-in-editor-edge
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-open-in-editor-edge

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.open-in-word | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 5 | chg.md rules it builds |
| proofs | 6 | prd/proofs.md |
| build items | 6 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: wordLines.wordButtonKind | code-app | hidden, not greyed | fe:clavia/templates/page/word/wordLines.ts "if (live) return can('open-in-editor') ? 'open' : null" | screen.template-page.open-in-word |
| code-app: who.ts open-in-editor | code-app | read only and role | fe:clavia/templates/who.ts "const change = mayChangeRole(t, p) && !ro" | n/a: foundation file |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:hide-from-commenter | Open in Word is hidden from a Commenter and refused by allow() | UI | code-app: WordButton | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter | none | app/src/clavia/templates/page/word/wordLines.ts | done on templates-fe |
| task:not-read-only | no Open in Word on an Archived template or an older version | UI | code-app: who.ts | legal-template.open-in-editor.r.not-for-a-read-only-template | proof.template-no-open-in-word-on-an-archived-template-or-an-older-version | none | app/src/clavia/templates/who.ts | done on templates-fe |
| task:fallback-no-activity | the fallback writes no Activity line | UI | code-app: api/word.ts | legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:marks-in-the-word-file | the Word file carries every waiting suggestion as a tracked change under its author | UI+BE | automation: Open Template in Word | legal-template.open-in-editor.r.whose-marks-the-word-file-holds | proof.template-word-file-shows-every-waiting-suggestion-to-two-people-in-it, proof.template-a-tracked-and-an-untracked-change-reach-clavia-live | none | backend/entities (new) | owed |
| task:settle-in-word | an accept or reject in Word settles the suggestion and writes its line | UI+BE | automation: editor connector | legal-template.open-in-editor.r.accept-or-reject-in-word | proof.template-accept-and-reject-in-word-settle-the-suggestion-in-clavia | task:marks-in-the-word-file | backend/entities (new) | owed |
| task:server-refuses-commenter | the server refuses an open in Word from a Commenter | BE | automation: Open Template in Word | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter | none | backend/entities (new) | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.open-in-editor.r.not-for-a-read-only-template | fe:clavia/templates/who.ts "export const isReadOnly = (t: Template, viewingOlder = false) => t.status === 'archived'" | word.test.ts "proof.template-no-open-in-word-on-an-archived-template-or-an-older-version" | task:not-read-only |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter | not run |
| proof.template-no-open-in-word-on-an-archived-template-or-an-older-version | not run |
| proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing | not run |
| proof.template-word-file-shows-every-waiting-suggestion-to-two-people-in-it | not run |
| proof.template-a-tracked-and-an-untracked-change-reach-clavia-live | not run |
| proof.template-accept-and-reject-in-word-settle-the-suggestion-in-clavia | not run |

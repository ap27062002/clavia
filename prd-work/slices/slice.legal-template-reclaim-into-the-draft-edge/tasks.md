---
id: tasks.legal-template-reclaim-into-the-draft-edge
kind: tasks
slice: slice.legal-template-reclaim-into-the-draft-edge
change: chg.2026-11-30.legal-template-reclaim-into-the-draft-edge
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-reclaim-into-the-draft-edge

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.back-into-the-draft | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 2 | chg.md rules it builds |
| proofs | 2 | prd/proofs.md |
| build items | 3 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/word.ts parseNames / reclaim | code-app | names and comments | fe:clavia/templates/api/word.ts "f = { key, name, example: '' }" | new, searched: parseNames in app/src/clavia |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:names-from-word | names typed in brackets make placeholders and fields | UI | code-app: api/word.ts | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | proof.template-names-in-brackets-and-word-comments-come-back-from-word | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:comments-and-failed-read | Word comments come back as threads; an unreadable file keeps the session open | UI | code-app: api/word.ts | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | proof.template-an-unreadable-word-file-keeps-the-session-open-for-the-next-try, proof.template-names-in-brackets-and-word-comments-come-back-from-word | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:edge-reclaim-automation | the backend reclaim reads names and comments from the real .docx and retries an unreadable file | BE | automation: Reclaim Template Session | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word, legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | proof.template-an-unreadable-word-file-keeps-the-session-open-for-the-next-try | none | backend/entities (new) | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | fe:clavia/templates/api/word.ts "if (fromWord.unreadable) {" | word.test.ts "proof.template-an-unreadable-word-file-keeps-the-session-open-for-the-next-try" | task:comments-and-failed-read |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-names-in-brackets-and-word-comments-come-back-from-word | not run |
| proof.template-an-unreadable-word-file-keeps-the-session-open-for-the-next-try | not run |

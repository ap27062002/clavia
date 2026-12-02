---
id: tasks.legal-template-download-edge
kind: tasks
slice: slice.legal-template-download-edge
change: chg.2026-11-30.legal-template-download-edge
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-download-edge

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.download | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 3 | chg.md rules it builds |
| proofs | 3 | prd/proofs.md |
| build items | 4 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: WordButton / wordLines | code-app | header button | fe:clavia/templates/page/word/wordLines.ts "if (live) return can('open-in-editor') ? 'open' : null" | screen.template-page.open-in-word |
| code-app: api/word.ts wordingToDownload | code-app | version choice | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | new, searched: wordingToDownload in app/src/clavia |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:header-download | the header shows Download in Clavia mode to everyone who may download | UI | code-app: WordButton | legal-template.download.r.the-header-download-in-clavia-mode | proof.template-header-download-in-clavia-mode-gives-each-their-version | none | app/src/clavia/templates/page/word/WordButton.tsx | done on templates-fe |
| task:accepted-text-only | the file holds blocks only, no suggestion, no comment | UI | code-app: api/word.ts | legal-template.download.r.what-a-download-holds | proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:never-published | a never-published template downloads as its draft | UI | code-app: api/word.ts | legal-template.download.r.when-there-is-no-version-for-them | proof.template-download-of-a-never-published-draft-gives-lena-its-accepted-wording | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:edge-download-automation | the same three rules in the backend Download automation | BE | automation: Download Template | legal-template.download.r.what-a-download-holds, legal-template.download.r.when-there-is-no-version-for-them | proof.template-download-of-a-never-published-draft-gives-lena-its-accepted-wording | none | backend/entities (new) | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.download.r.what-a-download-holds | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {" | word.test.ts "a download holds accepted text only" | task:accepted-text-only |
| legal-template.download.r.when-there-is-no-version-for-them | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | word.test.ts "proof.template-download-of-a-never-published-draft-gives-lena-its-accepted-wording" | task:never-published |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-header-download-in-clavia-mode-gives-each-their-version | not run |
| proof.template-download-of-a-never-published-draft-gives-lena-its-accepted-wording | not run |
| proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter | not run |

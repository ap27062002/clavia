---
id: tasks.legal-template-download
kind: tasks
slice: slice.legal-template-download
change: chg.2026-11-30.legal-template-download
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-download

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.download | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 3 | chg.md rules it builds |
| proofs | 5 | prd/proofs.md |
| build items | 6 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/word.ts downloadTemplate | code-app | the action | fe:clavia/templates/api/word.ts "export async function downloadTemplate(id: string): Promise<{ fileName: string; blob: Blob }> {" | new, searched: downloadTemplate in app/src/clavia |
| code-app: list row ⋯ Download | code-app | the row control | fe:clavia/templates/list/TemplatesListScreen.tsx "if (can('download', t, viewer))" | screen.templates-list.row-download |
| automation: Download Template (owed) | automation | serve the file and the version from the server | fe:clavia/templates/api/word.ts "export async function downloadTemplate(id: string): Promise<{ fileName: string; blob: Blob }> {" | new, searched: download in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:download-api | downloadTemplate gives the draft or the published version as a .docx | UI | code-app: api/word.ts | legal-template.download.r.who-may, legal-template.download.r.who-gets-which-version, legal-template.download.r.a-docx-with-placeholders-in-the-style | proof.template-download-gives-priya-the-published-version-in-its-style, proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:row-download | the row ⋯ offers Download to everyone who may see the template | UI | code-app: TemplatesListScreen | legal-template.download.r.who-may | proof.template-download-of-a-draft-nora-may-not-see-is-refused | task:download-api | app/src/clavia/templates/list/TemplatesListScreen.tsx | done on templates-fe (message missing, see decisions-review.md) |
| task:download-tests | unit tests named after the proof ids pass | UI | test: word.test.ts Download | legal-template.download.r.who-may, legal-template.download.r.who-gets-which-version | proof.template-download-and-open-in-word-on-a-deleted-template-say-so, proof.template-download-a-long-name-in-the-list-fits-at-two-widths | task:download-api | app/src/clavia/templates/api/word.test.ts | done on templates-fe (24/24 passed 2026-11-30) |
| task:row-download-message | the row Download says "Downloading <name>.docx" | UI | code-app: TemplatesListScreen | legal-template.download.r.a-docx-with-placeholders-in-the-style | proof.template-download-gives-priya-the-published-version-in-its-style | none | app/src/clavia/templates/list/TemplatesListScreen.tsx | owed |
| task:download-automation | a backend automation replaces downloadTemplate: checks who may on the server and serves the version | BE | automation: Download Template | legal-template.download.r.who-may, legal-template.download.r.who-gets-which-version | proof.template-download-of-a-draft-nora-may-not-see-is-refused | none | backend/entities (new) | owed |
| task:download-proofs-on-qa | run the proof rows on QA once the backend lands | BE | test: proofs | legal-template.download.r.who-may | proof.template-download-gives-priya-the-published-version-in-its-style | task:download-automation | prd/proofs.md | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.download.r.who-may | fe:clavia/templates/who.ts "case 'download':" | word.test.ts "proof.template-download-of-a-draft-nora-may-not-see-is-refused" | task:download-tests |
| legal-template.download.r.who-gets-which-version | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | word.test.ts "proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter" | task:download-tests |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-download-gives-priya-the-published-version-in-its-style | not run |
| proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter | not run |
| proof.template-download-of-a-draft-nora-may-not-see-is-refused | not run |
| proof.template-download-a-long-name-in-the-list-fits-at-two-widths | not run |
| proof.template-download-and-open-in-word-on-a-deleted-template-say-so | not run |

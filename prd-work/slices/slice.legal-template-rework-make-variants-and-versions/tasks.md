---
id: tasks.legal-template-rework-make-variants-and-versions
kind: tasks
slice: slice.legal-template-rework-make-variants-and-versions
change: chg.2026-11-30.legal-template-rework-make-variants-and-versions
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-rework-make-variants-and-versions

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 5 | the page's rules in this slice |
| proofs | 5 | prd/proofs.md |
| unit tests named after a proof | 1 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-rework-make-variants-and-versions-built-1 | api: reworkTurn country, language, variant; reworkAnswer; translateInto | frontend | fe:clavia/templates/api/chat.ts | legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction, legal-template.rework-make-variants-and-versions.r.case-translation, legal-template.rework-make-variants-and-versions.r.case-split-into-variants | proof.tec-make-this-work-for-germany-changes-this-one, proof.tec-french-beside-the-english-clause-by-clause | done on templates-fe |
| task:legal-template-rework-make-variants-and-versions-built-2 | test: unit test named after the proof | test | fe:clavia/templates/api/chat.test.ts | legal-template.rework-make-variants-and-versions.r.case-translation | proof.tec-french-beside-the-english-clause-by-clause | done on templates-fe |
| task:legal-template-rework-make-variants-and-versions-owed-1 | api: split into variants asks what drives the split (fix d.01) | frontend | new | legal-template.rework-make-variants-and-versions.r.case-split-into-variants | proof.tec-split-into-variants-asks-what-drives-the-split | owed |
| task:legal-template-rework-make-variants-and-versions-owed-2 | agent + api: case 15 companion document | backend | new | legal-template.rework-make-variants-and-versions.r.case-companion-document | proof.tec-a-companion-document-asks-which-wins-and-shares-terms | owed |
| task:legal-template-rework-make-variants-and-versions-owed-3 | agent + api: case 17 plain-English rewrite | backend | new | legal-template.rework-make-variants-and-versions.r.case-plain-english | proof.tec-a-plain-english-rewrite-keeps-a-map-of-every-clause | owed |
| task:legal-template-rework-make-variants-and-versions-owed-4 | agent: real translation and jurisdiction research | backend | new | legal-template.rework-make-variants-and-versions.r.case-translation, legal-template.rework-make-variants-and-versions.r.case-another-jurisdiction | proof.tec-french-beside-the-english-clause-by-clause, proof.tec-make-this-work-for-germany-changes-this-one | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 case-split-into-variants; d.02 case-companion-document; d.03 case-translation (today.md section 6). The book stands; the owed tasks fix the code.

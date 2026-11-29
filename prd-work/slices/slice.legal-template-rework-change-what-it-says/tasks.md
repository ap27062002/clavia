---
id: tasks.legal-template-rework-change-what-it-says
kind: tasks
slice: slice.legal-template-rework-change-what-it-says
change: chg.2026-11-30.legal-template-rework-change-what-it-says
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-rework-change-what-it-says

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 6 | the page's rules in this slice |
| proofs | 6 | prd/proofs.md |
| unit tests named after a proof | 0 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-rework-change-what-it-says-built-1 | api: rework seam reused (startReworkingWithChat, landed) | frontend | fe:clavia/templates/api/chat.ts | legal-template.rework-change-what-it-says.r.case-precedent-plus-changes | proof.tec-a-consultancy-version-settles-stays-and-changes-first | done on templates-fe |
| task:legal-template-rework-change-what-it-says-owed-1 | agent + api: case 7 precedent plus changes | backend | new | legal-template.rework-change-what-it-says.r.case-precedent-plus-changes | proof.tec-a-consultancy-version-settles-stays-and-changes-first | owed |
| task:legal-template-rework-change-what-it-says-owed-2 | agent + api: case 9 change clauses | backend | new | legal-template.rework-change-what-it-says.r.case-change-clauses | proof.tec-change-clauses-asks-scope-and-names-knock-ons | owed |
| task:legal-template-rework-change-what-it-says-owed-3 | agent + api: case 10 health check | backend | new | legal-template.rework-change-what-it-says.r.case-health-check | proof.tec-a-health-check-only-reports-with-a-source-for-each-point | owed |
| task:legal-template-rework-change-what-it-says-owed-4 | agent + api: case 11 change in the law | backend | new | legal-template.rework-change-what-it-says.r.case-change-in-the-law | proof.tec-a-change-in-the-law-asks-which-law-and-names-the-affected | owed |
| task:legal-template-rework-change-what-it-says-owed-5 | agent + api: case 12 side flipped | backend | new | legal-template.rework-change-what-it-says.r.case-side-flipped | proof.tec-a-flipped-side-rewrites-each-clause-not-the-names | owed |
| task:legal-template-rework-change-what-it-says-owed-6 | agent + api: case 13 short or long form | backend | new | legal-template.rework-change-what-it-says.r.case-short-or-long-form | proof.tec-a-short-form-keeps-liability-ip-data-and-law | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 case-precedent-plus-changes (today.md section 6). The book stands; the owed tasks fix the code.

---
id: tasks.legal-template-set-placeholder-style
kind: tasks
slice: slice.legal-template-set-placeholder-style
change: chg.2026-11-29.legal-template-set-placeholder-style
planned_by: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
status: draft
---

# Tasks: slice.legal-template-set-placeholder-style

The front-end tasks are done on `templates-fe` (in-memory backend, decided by Harshal on 29 Nov). The backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.placeholder-style | legal-template.set-placeholder-style front matter |
| rows to cover | 2 | chg.md |
| proofs | 2 | prd/proofs.md |
| build items | 4 | section 2 |
| layers | 2 (front end, automation) | section 2 |
| data moves | 0 | none |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/editor.ts (setPlaceholderStyle) | frontend | the action's in-memory backend | fe:clavia/templates/api/editor.ts "allow('set-placeholder-style', t)" | fe:clavia/templates/api/editor.ts |
| code-app: PlaceholderStylePicker.tsx | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/placeholders/PlaceholderStylePicker.tsx |
| code-app: chips.ts | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/placeholders/chips.ts |
| automation: legal-template.set-placeholder-style | automation | the real save and server check | none yet | new, searched: legal-template.set-placeholder-style in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-set-placeholder-style | setPlaceholderStyle in api/editor.ts does the main rules with allow(), the refusals and touch/logActivity | frontend | code-app: api/editor.ts | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-set-placeholder-style-placeholderstylepicker | PlaceholderStylePicker.tsx shows the control only when can() holds and calls the api | frontend | code-app: PlaceholderStylePicker.tsx | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | task:api-set-placeholder-style | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-set-placeholder-style-chips | chips.ts shows the control only when can() holds and calls the api | frontend | code-app: chips.ts | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | task:api-set-placeholder-style | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-set-placeholder-style | editor.test.ts (describe LB-1466) checks the rules against the in-memory api, test names after proof ids | test | test: LB-1466 vitest | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | task:api-set-placeholder-style | test | ua:automation-agent | none | none | done on templates-fe (41/41 passed 2026-11-30, in memory only) |
| task:be-set-placeholder-style | a real automation does legal-template.set-placeholder-style: the server check (who may, Word mode, read only), one save of the template row, the Activity line | backend | automation: legal-template.set-placeholder-style | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | none | automation | ua:automation-agent | none: one template row | none | owed |
| task:test-be-set-placeholder-style | the proof rows run against the real automation, with evidence | test | test: legal-template.set-placeholder-style on QA | legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses, proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx | task:be-set-placeholder-style | test | ua:test-author-agent | none | none | owed |

## 4. Rows that need no build
None: every row was built in this slice (front end) or is owed (backend).

## 5. Read limits
None: one template's fields and paragraphs are read whole.

## 6. Notes for the person
- The backend task is a one-way door (stored data shape); it waits for the Templates backend plan.

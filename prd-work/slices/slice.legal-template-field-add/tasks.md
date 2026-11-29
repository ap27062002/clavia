---
id: tasks.legal-template-field-add
kind: tasks
slice: slice.legal-template-field-add
change: chg.2026-11-29.legal-template-field-add
planned_by: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
status: draft
---

# Tasks: slice.legal-template-field-add

The front-end tasks are done on `templates-fe` (in-memory backend, decided by Harshal on 29 Nov). The backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.placeholders | legal-template-field.add front matter |
| rows to cover | 5 | chg.md |
| proofs | 6 | prd/proofs.md |
| build items | 4 | section 2 |
| layers | 2 (front end, automation) | section 2 |
| data moves | 0 | none |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/editor.ts (addField) | frontend | the action's in-memory backend | fe:clavia/templates/api/editor.ts "allow('field-add', t)" | fe:clavia/templates/api/editor.ts |
| code-app: WordingEditor.tsx | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/editor/WordingEditor.tsx |
| code-app: chips.ts | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/placeholders/chips.ts |
| automation: legal-template-field.add | automation | the real save and server check | none yet | new, searched: legal-template-field.add in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-field-add | addField in api/editor.ts does the main rules with allow(), the refusals and touch/logActivity | frontend | code-app: api/editor.ts | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-add-wordingeditor | WordingEditor.tsx shows the control only when can() holds and calls the api | frontend | code-app: WordingEditor.tsx | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-add | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-add-chips | chips.ts shows the control only when can() holds and calls the api | frontend | code-app: chips.ts | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-add | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-field-add | editor.test.ts (describe LB-1468) checks the rules against the in-memory api, test names after proof ids | test | test: LB-1468 vitest | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:api-field-add | test | ua:automation-agent | none | none | done on templates-fe (41/41 passed 2026-11-30, in memory only) |
| task:be-field-add | a real automation does legal-template-field.add: the server check (who may, Word mode, read only), one save of the template row, the Activity line | backend | automation: legal-template-field.add | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | none | automation | ua:automation-agent | none: one template row | none | owed |
| task:test-be-field-add | the proof rows run against the real automation, with evidence | test | test: legal-template-field.add on QA | legal-template-field.add.r.who-may, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.add.r.the-field-list-opens-on-a-bracket, legal-template-field.add.r.clavia-and-the-blanks-card-add-fields, legal-template-field.add.r.an-editors-field-goes-into-the-draft | proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style, proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only, proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere, proof.tp-a-fast-typed-64-character-field-name-is-kept-whole, proof.tp-clavia-adds-a-field-with-a-made-up-example-never-a-deal-value, proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses | task:be-field-add | test | ua:test-author-agent | none | none | owed |

## 4. Rows that need no build
None: every row was built in this slice (front end) or is owed (backend).

## 5. Read limits
None: one template's fields and paragraphs are read whole.

## 6. Notes for the person
- The backend task is a one-way door (stored data shape); it waits for the Templates backend plan.

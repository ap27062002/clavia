---
id: tasks.legal-template-field-rename-edge
kind: tasks
slice: slice.legal-template-field-rename-edge
change: chg.2026-11-29.legal-template-field-rename-edge
planned_by: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
status: draft
---

# Tasks: slice.legal-template-field-rename-edge

The front-end tasks are done on `templates-fe` (in-memory backend, decided by Harshal on 29 Nov). The backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.fields | legal-template-field.rename front matter |
| rows to cover | 3 | chg.md |
| proofs | 5 | prd/proofs.md |
| build items | 4 | section 2 |
| layers | 2 (front end, automation) | section 2 |
| data moves | 0 | none |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/editor.ts (renameField) | frontend | the action's in-memory backend | fe:clavia/templates/api/editor.ts "allow('field-rename', t)" | fe:clavia/templates/api/editor.ts |
| code-app: FieldsTab.tsx | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/fields/FieldsTab.tsx |
| code-app: PlaceholderBox.tsx | frontend | the screen control that starts it | see today.md section 3 | fe:clavia/templates/page/placeholders/PlaceholderBox.tsx |
| automation: legal-template-field.rename | automation | the real save and server check | none yet | new, searched: legal-template-field.rename in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-field-rename | renameField in api/editor.ts does the edge rules with allow(), the refusals and touch/logActivity | frontend | code-app: api/editor.ts | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-rename-fieldstab | FieldsTab.tsx shows the control only when can() holds and calls the api | frontend | code-app: FieldsTab.tsx | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-field-rename | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-field-rename-placeholderbox | PlaceholderBox.tsx shows the control only when can() holds and calls the api | frontend | code-app: PlaceholderBox.tsx | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-field-rename | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-field-rename | editor.test.ts (describe LB-1465) checks the rules against the in-memory api, test names after proof ids | test | test: LB-1465 vitest | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-field-rename | test | ua:automation-agent | none | none | done on templates-fe (41/41 passed 2026-11-30, in memory only) |
| task:be-field-rename | a real automation does legal-template-field.rename: the server check (who may, Word mode, read only), one save of the template row, the Activity line | backend | automation: legal-template-field.rename | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | none | automation | ua:automation-agent | none: one template row | none | owed |
| task:test-be-field-rename | the proof rows run against the real automation, with evidence | test | test: legal-template-field.rename on QA | legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.rename.r.a-taken-or-empty-name, legal-template-field.rename.r.read-only-names-stay | proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name, proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work, proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once, proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:be-field-rename | test | ua:test-author-agent | none | none | owed |

## 4. Rows that need no build
None: every row was built in this slice (front end) or is owed (backend).

## 5. Read limits
None: one template's fields and paragraphs are read whole.

## 6. Notes for the person
- The backend task is a one-way door (stored data shape); it waits for the Templates backend plan.

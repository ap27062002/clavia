---
id: tasks.legal-intake-settings-set-template-edit-mode-edge
kind: tasks
slice: slice.legal-intake-settings-set-template-edit-mode-edge
change: chg.2026-11-30.legal-intake-settings-set-template-edit-mode-edge
planned_by: slice-writer (Opus 5.5 agent)
status: draft
---

# Tasks: slice.legal-intake-settings-set-template-edit-mode-edge

Written after the build: the front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library.scope.edit-in-word-or-in-clavia | prd/features.md |
| depth | not weighed: written after the build | n/a |
| rows to cover | 4 | the rules in chg.md |
| rows that need no build | 0 | section 4 |
| rows to build | 4 | rows to cover |
| proofs | 3 | prd/proofs.md rows named by this slice's tests |
| build items | 4 | section 2 |
| layers | 2 (frontend, automation) | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | not weighed | n/a |
| range | not weighed | n/a |
| first range | not weighed | n/a |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/publish.ts | frontend | the in-memory setTemplateEditMode | fe:clavia/templates/api/publish.ts "allow(" | fe |
| code-app: TemplateEditModeSection.tsx | frontend | the screen for this action | fe:clavia/templates/settings/TemplateEditModeSection.tsx "export default function TemplateEditModeSection() {" | fe |
| code-app: SettingsTabs.tsx | frontend | the screen for this action | fe:clavia/settings/SettingsTabs.tsx "<TemplateEditModeSection />" | fe |
| automation: Legal Intake | Save Settings (template edit mode column on the company's settings row) | automation | the real write that replaces the in-memory function | n/a | new, searched: setTemplateEditMode in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-edit-mode | the in-memory API does legal-intake-settings.set-template-edit-mode with its refusals | frontend | code-app: api/publish.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia, proof.settings-word-mode-needs-sharepoint, proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-TemplateEditModeSection | TemplateEditModeSection draws the action as the book says | frontend | code-app: TemplateEditModeSection.tsx | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia, proof.settings-word-mode-needs-sharepoint, proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | task:api-edit-mode | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-SettingsTabs | SettingsTabs draws the action as the book says | frontend | code-app: SettingsTabs.tsx | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia, proof.settings-word-mode-needs-sharepoint, proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | task:api-edit-mode | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-settings-with-no-mode-set-templates-are-edited-in-clavia | a vitest test checks proof.settings-with-no-mode-set-templates-are-edited-in-clavia | test | test: api/publish.test.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia | task:api-edit-mode | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-settings-word-mode-needs-sharepoint | a vitest test checks proof.settings-word-mode-needs-sharepoint | test | test: api/publish.test.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-word-mode-needs-sharepoint | task:api-edit-mode | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-settings-switching-while-someone-is-in-word-or-typing-in-cla | a vitest test checks proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | test | test: api/publish.test.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | task:api-edit-mode | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-legal-intake-settings.set-template-edit-mode.x.no-sharepoint | a vitest test checks legal-intake-settings.set-template-edit-mode.x.no-sharepoint-no-word-mode | test | test: page/details/details.dom.test.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia | task:api-edit-mode | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-legal-intake-settings.set-template-edit-mode.x.nobody-set-it | a vitest test checks legal-intake-settings.set-template-edit-mode.x.nobody-set-it | test | test: page/details/details.dom.test.ts | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia | task:api-edit-mode | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-settings-a-failed-save-keeps-the-mode-and-the-later-pick-win | a test checks proof.settings-a-failed-save-keeps-the-mode-and-the-later-pick-wins | test | test: proof.settings-a-failed-save-keeps-the-mode-and-the-later-pick-wins | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-a-failed-save-keeps-the-mode-and-the-later-pick-wins | task:api-edit-mode | test | ua:code-app-agent | none | none | owed |
| task:backend-edit-mode | automation: Legal Intake | Save Settings (template edit mode column on the company's settings row) does what the in-memory function does, function for function | backend | automation: Legal Intake | Save Settings (template edit mode column on the company's settings row) | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia, proof.settings-word-mode-needs-sharepoint, proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | task:api-edit-mode | automation | ua:automation-agent | none: one template per call | none | owed |
| task:test-backend-edit-mode | the proofs run against the real automation on QA | test | test: legal-intake-settings.set-template-edit-mode on QA | legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it, legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save | proof.settings-with-no-mode-set-templates-are-edited-in-clavia, proof.settings-word-mode-needs-sharepoint, proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia | task:backend-edit-mode | test | ua:automation-agent | none | none | owed |

## 4. Rows that need no build
None: every rule needed code on this branch.

## 5. Read limits
None: no read limit in the slice's code.

## 6. Notes for the person
- The backend automation (automation: Legal Intake | Save Settings (template edit mode column on the company's settings row)) is owed; until then a reload loses every change (in-memory store).
- The Templates section is in the menu on this branch, but every write stays in the browser.
- No test yet: proof.settings-a-failed-save-keeps-the-mode-and-the-later-pick-wins (no test: the in-memory save never fails except for no SharePoint, and two admins cannot press at once in one browser)

---
id: tasks.legal-template-restore-a-version
kind: tasks
slice: slice.legal-template-restore-a-version
change: chg.2026-11-30.legal-template-restore-a-version
planned_by: slice-writer (Opus 5.5 agent)
status: draft
---

# Tasks: slice.legal-template-restore-a-version

Written after the build: the front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.versions | prd/features.md |
| depth | not weighed: written after the build | n/a |
| rows to cover | 2 | the rules in chg.md |
| rows that need no build | 0 | section 4 |
| rows to build | 2 | rows to cover |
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
| code-app: api/publish.ts | frontend | the in-memory restoreAVersion | fe:clavia/templates/api/publish.ts "allow(" | fe |
| code-app: VersionBand.tsx | frontend | the screen for this action | fe:clavia/templates/page/versions/VersionBand.tsx "export default function VersionBand() {" | fe |
| code-app: versionsEntries.tsx | frontend | the screen for this action | fe:clavia/templates/page/versions/versionsEntries.tsx "versionsEntries" | fe |
| automation: Restore template version into the draft (draft, suggestion marks, Activity in one transaction; SharePoint file sync) | automation | the real write that replaces the in-memory function | n/a | new, searched: restoreAVersion in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-restore | the in-memory API does legal-template.restore-a-version with its refusals | frontend | code-app: api/publish.ts | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing, proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses, proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-VersionBand | VersionBand draws the action as the book says | frontend | code-app: VersionBand.tsx | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing, proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses, proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-versionsEntries | versionsEntries draws the action as the book says | frontend | code-app: versionsEntries.tsx | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing, proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses, proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-tp-restore-this-version-writes-it-into-the-draft-and-publish | a vitest test checks proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | test | test: api/publish.test.ts | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-restore-a-version.r.writes-the-version-into-the-draft | a vitest test checks restore-a-version.r.writes-the-version-into-the-draft | test | test: api/publish.test.ts | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-tp-an-editor-sees-no-restore-this-version-and-the-server-ref | a vitest test checks proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses | test | test: api/publish.test.ts | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses | task:api-restore | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-tp-restore-this-version-writes-it-into-the-draft-and-publish | a vitest test checks proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | test | test: page/versions/versions.test.ts | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:backend-restore | automation: Restore template version into the draft (draft, suggestion marks, Activity in one transaction; SharePoint file sync) does what the in-memory function does, function for function | backend | automation: Restore template version into the draft (draft, suggestion marks, Activity in one transaction; SharePoint file sync) | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing, proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses, proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:api-restore | automation | ua:automation-agent | none: one template per call | none | owed |
| task:test-backend-restore | the proofs run against the real automation on QA | test | test: legal-template.restore-a-version on QA | legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft | proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing, proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses, proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing | task:backend-restore | test | ua:automation-agent | none | none | owed |

## 4. Rows that need no build
None: every rule needed code on this branch.

## 5. Read limits
None: no read limit in the slice's code.

## 6. Notes for the person
- The backend automation (automation: Restore template version into the draft (draft, suggestion marks, Activity in one transaction; SharePoint file sync)) is owed; until then a reload loses every change (in-memory store).
- The Templates section is in the menu on this branch, but every write stays in the browser.

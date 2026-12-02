---
id: tasks.legal-template-version-publish
kind: tasks
slice: slice.legal-template-version-publish
change: chg.2026-11-30.legal-template-version-publish
planned_by: slice-writer (Opus 5.5 agent)
status: draft
---

# Tasks: slice.legal-template-version-publish

Written after the build: the front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library.scope.publish | prd/features.md |
| depth | not weighed: written after the build | n/a |
| rows to cover | 3 | the rules in chg.md |
| rows that need no build | 0 | section 4 |
| rows to build | 3 | rows to cover |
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
| code-app: api/publish.ts | frontend | the in-memory publish, lookAgain | fe:clavia/templates/api/publish.ts "allow('publish', t)" | fe |
| code-app: PublishBox.tsx | frontend | the screen for this action | fe:clavia/templates/page/publish/PublishBox.tsx "const box = publishBoxOf(t, suggestions)" | fe |
| code-app: lookAgain.ts | frontend | the screen for this action | fe:clavia/templates/page/publish/lookAgain.ts "export async function lookAgain(" | fe |
| automation: Publish template version (version row, status, name check and Activity in one transaction) | automation | the real write that replaces the in-memory function | n/a | new, searched: publish in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-publish | the in-memory API does legal-template-version.publish with its refusals | frontend | code-app: api/publish.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number, proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting, proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-PublishBox | PublishBox draws the action as the book says | frontend | code-app: PublishBox.tsx | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number, proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting, proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | task:api-publish | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-lookAgain | lookAgain draws the action as the book says | frontend | code-app: lookAgain.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number, proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting, proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | task:api-publish | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-publish-puts-clavias-v3-in-use-with-no-new-number | a vitest test checks proof.publish-puts-clavias-v3-in-use-with-no-new-number | test | test: api/publish.test.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number | task:api-publish | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-publish-v2-takes-accepted-wording-and-leaves-three-suggestio | a vitest test checks proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting | test | test: api/publish.test.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting | task:api-publish | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-p | a vitest test checks proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | test | test: api/publish.test.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | task:api-publish | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-a-first-publish-sets-the-template-Published-and-writes-one-l | a vitest test checks a first publish sets the template Published and writes one line | test | test: api/publish.test.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number | task:api-publish | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-Publish-v5-puts-v5-in-use-and-closes | a vitest test checks Publish v5 puts v5 in use and closes | test | test: page/publish/PublishBox.dom.test.ts | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number | task:api-publish | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-publish-first-time-puts-clavias-v1-in-use-and-intake-offers- | a test checks proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it | test | test: proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it | task:api-publish | test | ua:code-app-agent | none | none | owed |
| task:backend-publish | automation: Publish template version (version row, status, name check and Activity in one transaction) does what the in-memory function does, function for function | backend | automation: Publish template version (version row, status, name check and Activity in one transaction) | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number, proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting, proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | task:api-publish | automation | ua:automation-agent | none: one template per call | none | owed |
| task:test-backend-publish | the proofs run against the real automation on QA | test | test: legal-template-version.publish on QA | legal-template-version.publish.r.who-may, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published | proof.publish-puts-clavias-v3-in-use-with-no-new-number, proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting, proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish | task:backend-publish | test | ua:automation-agent | none | none | owed |

## 4. Rows that need no build
None: every rule needed code on this branch.

## 5. Read limits
None: no read limit in the slice's code.

## 6. Notes for the person
- The backend automation (automation: Publish template version (version row, status, name check and Activity in one transaction)) is owed; until then a reload loses every change (in-memory store).
- The Templates section is in the menu on this branch, but every write stays in the browser.
- No test yet: proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it (no test by that name; the unnamed first-publish test covers the template side, not Intake offering it)

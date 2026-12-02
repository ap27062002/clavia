---
id: tasks.legal-template-version-open-publish-box
kind: tasks
slice: slice.legal-template-version-open-publish-box
change: chg.2026-11-30.legal-template-version-open-publish-box
planned_by: slice-writer (Opus 5.5 agent)
status: draft
---

# Tasks: slice.legal-template-version-open-publish-box

Written after the build: the front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-library.scope.publish | prd/features.md |
| depth | not weighed: written after the build | n/a |
| rows to cover | 3 | the rules in chg.md |
| rows that need no build | 0 | section 4 |
| rows to build | 3 | rows to cover |
| proofs | 2 | prd/proofs.md rows named by this slice's tests |
| build items | 4 | section 2 |
| layers | 2 (frontend, automation) | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | not weighed | n/a |
| range | not weighed | n/a |
| first range | not weighed | n/a |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/publish.ts | frontend | the in-memory openPublishBox, publishBoxOf, publishButtonState, publishHover | fe:clavia/templates/api/publish.ts "allow(" | fe |
| code-app: PublishButton.tsx | frontend | the screen for this action | fe:clavia/templates/page/header/PublishButton.tsx "export default function PublishButton() {" | fe |
| code-app: PublishBox.tsx | frontend | the screen for this action | fe:clavia/templates/page/publish/PublishBox.tsx "const box = publishBoxOf(t, suggestions)" | fe |
| automation: template read (template, its versions and waiting suggestions for the page) | automation | the real write that replaces the in-memory function | n/a | new, searched: openPublishBox in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-open-box | the in-memory API does legal-template-version.open-publish-box with its refusals | frontend | code-app: api/publish.ts | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box, proof.publish-typing-saves-no-version-and-cancel-changes-nothing | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-PublishButton | PublishButton draws the action as the book says | frontend | code-app: PublishButton.tsx | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box, proof.publish-typing-saves-no-version-and-cancel-changes-nothing | task:api-open-box | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-PublishBox | PublishBox draws the action as the book says | frontend | code-app: PublishBox.tsx | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box, proof.publish-typing-saves-no-version-and-cancel-changes-nothing | task:api-open-box | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-publish-the-button-reads-each-state-and-a-press-only-opens-t | a vitest test checks proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box | test | test: api/publish.test.ts | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box | task:api-open-box | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-publish-typing-saves-no-version-and-cancel-changes-nothing | a vitest test checks proof.publish-typing-saves-no-version-and-cancel-changes-nothing | test | test: api/publish.test.ts | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-typing-saves-no-version-and-cancel-changes-nothing | task:api-open-box | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-legal-template-version.open-publish-box.x.nothing-to-publish | a vitest test checks legal-template-version.open-publish-box.x.nothing-to-publish | test | test: page/publish/PublishBox.dom.test.ts | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box | task:api-open-box | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-Cancel-closes-the-box-and-changes-nothing | a vitest test checks Cancel closes the box and changes nothing | test | test: page/publish/PublishBox.dom.test.ts | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box | task:api-open-box | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:backend-open-box | automation: template read (template, its versions and waiting suggestions for the page) does what the in-memory function does, function for function | backend | automation: template read (template, its versions and waiting suggestions for the page) | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box, proof.publish-typing-saves-no-version-and-cancel-changes-nothing | task:api-open-box | automation | ua:automation-agent | none: one template per call | none | owed |
| task:test-backend-open-box | the proofs run against the real automation on QA | test | test: legal-template-version.open-publish-box on QA | legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box, proof.publish-typing-saves-no-version-and-cancel-changes-nothing | task:backend-open-box | test | ua:automation-agent | none | none | owed |

## 4. Rows that need no build
None: every rule needed code on this branch.

## 5. Read limits
None: no read limit in the slice's code.

## 6. Notes for the person
- The backend automation (automation: template read (template, its versions and waiting suggestions for the page)) is owed; until then a reload loses every change (in-memory store).
- The Templates section is in the menu on this branch, but every write stays in the browser.

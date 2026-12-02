---
id: tasks.legal-template-set-detail-edge
kind: tasks
slice: slice.legal-template-set-detail-edge
change: chg.2026-11-30.legal-template-set-detail-edge
planned_by: slice-writer (Opus 5.5 agent)
status: draft
---

# Tasks: slice.legal-template-set-detail-edge

Written after the build: the front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-page.scope.details | prd/features.md |
| depth | not weighed: written after the build | n/a |
| rows to cover | 2 | the rules in chg.md |
| rows that need no build | 0 | section 4 |
| rows to build | 2 | rows to cover |
| proofs | 2 | prd/proofs.md rows named by this slice's tests |
| build items | 5 | section 2 |
| layers | 2 (frontend, automation) | section 2 |
| data moves | 0 | section 2 |
| rows per task at most | not weighed | n/a |
| range | not weighed | n/a |
| first range | not weighed | n/a |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/publish.ts | frontend | the in-memory setDetail | fe:clavia/templates/api/publish.ts "allow(" | fe |
| code-app: DetailsTab.tsx | frontend | the screen for this action | fe:clavia/templates/page/details/DetailsTab.tsx "export default function DetailsTab() {" | fe |
| code-app: SearchPick.tsx | frontend | the screen for this action | fe:clavia/templates/page/details/SearchPick.tsx "SearchPick" | fe |
| code-app: lists.ts | frontend | the screen for this action | fe:clavia/templates/page/details/lists.ts "// PM: the book names no exact list" | fe |
| automation: Set template detail (type, jurisdiction, language; Activity line) | automation | the real write that replaces the in-memory function | n/a | new, searched: setDetail in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-detail | the in-memory API does legal-template.set-detail with its refusals | frontend | code-app: api/publish.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | none | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-DetailsTab | DetailsTab draws the action as the book says | frontend | code-app: DetailsTab.tsx | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-detail | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-SearchPick | SearchPick draws the action as the book says | frontend | code-app: SearchPick.tsx | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-detail | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:screen-lists | lists draws the action as the book says | frontend | code-app: lists.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-detail | frontend | ua:code-app-agent | none: one template | none | done on templates-fe |
| task:test-tp-two-detail-changes-at-once-keep-the-later-a-cleared-juris | a vitest test checks proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared | test | test: api/publish.test.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared | task:api-detail | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-set-detail.r.read-only-details-take-no-change | a vitest test checks set-detail.r.read-only-details-take-no-change | test | test: api/publish.test.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared | task:api-detail | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-legal-template.set-detail.x.old-msa-details-are-read-only | a vitest test checks legal-template.set-detail.x.old-msa-details-are-read-only | test | test: page/details/details.dom.test.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared | task:api-detail | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:test-tp-an-older-version-on-show-is-read-only-and-back-to-latest- | a vitest test checks proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | test | test: page/details/details.dom.test.ts | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-detail | test | ua:code-app-agent | none: seed data | none | done on templates-fe |
| task:backend-detail | automation: Set template detail (type, jurisdiction, language; Activity line) does what the in-memory function does, function for function | backend | automation: Set template detail (type, jurisdiction, language; Activity line) | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:api-detail | automation | ua:automation-agent | none: one template per call | none | owed |
| task:test-backend-detail | the proofs run against the real automation on QA | test | test: legal-template.set-detail on QA | legal-template.set-detail.r.read-only-details-take-no-change, legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail | proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared, proof.tp-an-older-version-on-show-is-read-only-and-back-to-latest-takes-typing-again | task:backend-detail | test | ua:automation-agent | none | none | owed |

## 4. Rows that need no build
None: every rule needed code on this branch.

## 5. Read limits
None: no read limit in the slice's code.

## 6. Notes for the person
- The backend automation (automation: Set template detail (type, jurisdiction, language; Activity line)) is owed; until then a reload loses every change (in-memory store).
- The Templates section is in the menu on this branch, but every write stays in the browser.

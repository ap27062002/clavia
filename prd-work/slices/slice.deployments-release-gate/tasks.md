---
id: tasks.deployments-release-gate
kind: tasks
slice: slice.deployments-release-gate
change: chg.2026-11-24.deployments-release-gate
planned_by: planner-deployments-release-gate
status: draft
---

# Tasks: slice.deployments-release-gate

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-channels | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 2 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | object, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 8 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 6 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| object: legal_intake_settings | object | adds the optional `features` column with `deployments`, so a tenant's row may hold the switch | be:entities/ENTITY_TYPE/legal_intake_settings_24.json "legalAccess" | legal-intake-settings |
| code-app: clavia | page | the account menu reads the switch and shows Deployments only where it is on | fe:clavia/RailUser.tsx "const deployments = admin && switchOn" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-intake-settings.f.features  (chg.md changed)
     legal-intake-settings.r.deployments-shows-only-where-switched-on  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.deployments-shows-only-where-the-tenant-switch-is-on  proves: legal-intake-settings.r.deployments-shows-only-where-switched-on
     proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails  proves: legal-intake-settings.r.deployments-shows-only-where-switched-on
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:settings-features-column | add the optional `features` object (`deployments` boolean) to legal_intake_settings on QA and orbit UAT, changing no other field, and set QA's row keyed default to `features: {deployments: true}`; writers: 6afa18a6e8190f4d6232ac95 no change, it sets `properties.company` field by field and keeps `features`; writers: 6adca356a9322f77ca4a336b no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6ae307518ca2527ac1dab5bb no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6af4cb85b9a14c13dd4ff411 no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6afb41035d7fcf7766b33e57 no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6afb410b5d7fcf7766b33ff9 no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6afb41105d7fcf7766b34258 no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6afc40367be01c18daea091a no change, it only increments or decrements `properties.nextNumber` on the row, field by field; writers: 6adde3a9fabd1f57db8a6177 no change, it writes the parts of `design` through updateFields and keeps the other columns | backend | object: legal_intake_settings | legal-intake-settings.f.features, legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-shows-only-where-the-tenant-switch-is-on | none | object | ua:fde-agent | none: one settings row per tenant | none |
| task:menu-reads-the-switch | `featureSwitches.ts`: `deploymentsSwitchOn` reads `features` as an object or JSON text and is true only for `deployments === true` (loading, error, missing, other values and bad text are off), `useDeploymentsSwitch` reads it from the shared settings query; RailUser shows Deployments only for a legal admin with the switch on, Settings, Log Out and the modal mount unchanged; callers: useDeploymentsModal and DeploymentsModal in app/src, only RailUser.tsx | frontend | code-app: clavia | legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-shows-only-where-the-tenant-switch-is-on, proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | task:settings-features-column | page | ua:code-app-agent | none: the settings read returns the one row keyed default | none |
| task:test-switch-on-and-off-screen | a screen test runs proof.deployments-shows-only-where-the-tenant-switch-is-on on QA as actor.legal-admin | test | test: Deployments shows only where the switch is on (screen) | legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-shows-only-where-the-tenant-switch-is-on | task:menu-reads-the-switch | test | ua:test-author-agent | none: the proof's own setup, one settings row | none |
| task:test-switch-values-stored | a backend test run writes each switch value of proof.deployments-shows-only-where-the-tenant-switch-is-on straight to the settings row, reads it back, and restores the row's `features` after | test | test: the switch values are written and restored (stored) | legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-shows-only-where-the-tenant-switch-is-on | task:menu-reads-the-switch | test | ua:automation-agent | none: the proof's own setup, one settings row | none |
| task:test-hidden-while-read-runs-or-fails | a screen test runs proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails on QA as actor.legal-admin, failing and holding the settings reads | test | test: Deployments stays hidden while the settings read runs or fails | legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | task:menu-reads-the-switch | test | ua:test-author-agent | none: the proof's own setup, one settings row | none |
| task:test-hidden-switch-stored | a backend test run writes `features: {deployments: true}` straight to the settings row for proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails, reads it back, and restores the row's `features` after | test | test: the switch is set and restored around the failed and held reads (stored) | legal-intake-settings.r.deployments-shows-only-where-switched-on | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | task:menu-reads-the-switch | test | ua:automation-agent | none: the proof's own setup, one settings row | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
None: every row to cover has a build task.

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 100 | fe:data/intakeRecords.ts:2799 | unknown | left out: another read (activity or lists); this change reads only the one settings row keyed default |
| 200 | fe:data/intakeRecords.ts:3027 | unknown | left out: another read (activity or lists); this change reads only the one settings row keyed default |
| 200 | fe:data/intakeRecords.ts:3036 | unknown | left out: another read (activity or lists); this change reads only the one settings row keyed default |
| 100 | fe:data/intakeRecords.ts:3146 | unknown | left out: another read (activity or lists); this change reads only the one settings row keyed default |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- T1 was done by the lead on 2026-11-24 (QA object v27, orbit UAT object v8, QA row v863); the QA object export into backend/entities is still owed.
- The switch is set by hand on each tenant's row; nothing keeps it off on UAT or production but the people who set the rows.
- P12 stays at 1: the rule's feature, feat.intake-channels (full, in part-4-requests), owns the channel connect actions, whose pages sit in part-9-settings (connect-slack, disconnect-channel). The two part-9 features, feat.settings-intake and feat.settings-app, have no depth yet (q.settings-depth, q.settings-app-depth), so none can take the rule.

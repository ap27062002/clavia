---
id: chg.2026-11-24.deployments-release-gate
kind: change
title: Deployments shows only where the tenant turns it on
slice: slice.deployments-release-gate
status: open
---

# Deployments shows only where the tenant turns it on

## 1. Why
Harshal Kotti decided on 2026-11-24 (Atlas LB-1048) that Deployments in the account menu stays on
QA for testing and is hidden on every other tenant until the deploy flow is finished
(dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). The switch is
`features.deployments` on each tenant's own settings row, since a changeset does not carry the
row's data. The code must follow the rows the book change gave.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.f.features | changed | part-9-settings/legal-intake-settings/00-about.md | target text kept from chg.2026-11-24.deployments-release-gate; the code must read it; why: d.03 |
| legal-intake-settings.r.deployments-shows-only-where-switched-on | changed | part-9-settings/legal-intake-settings/00-about.md | target text kept from chg.2026-11-24.deployments-release-gate; the code must follow it; why: d.01 |
| screen.rail.account-deployments | changed | screens/part-1-chat.md | the code must follow it; why: d.01 |
| screen.deployments | changed | screens/part-9-settings.md | the code must follow it; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.deployments-release-gate
why: Deployments showed to every legal admin on every tenant; it now shows only where the tenant's settings switch features.deployments is on
decisions: [dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on]
added: []
changed: [legal-intake-settings.f.features, legal-intake-settings.r.deployments-shows-only-where-switched-on, screen.rail.account-deployments, screen.deployments]
removed: []
```


The rows keep the text chg.2026-11-24.deployments-release-gate gave them; the code follows it.

### part-9-settings/legal-intake-settings/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.features | feature switches | `features` | json | no | no | n/a: keys are deployments, which holds a true or a false and is not an id | release switches for screens that are not finished, set by hand on each tenant's own row and never by a screen. Its one key today is `deployments`: true shows Deployments in the account menu (screen.rail.account-deployments) to a legal admin on that tenant; missing, false, anything else, a row still being read or a read that failed hides it. The app reads it as an object or as JSON text of one. The settings row's data does not travel in a changeset, so each tenant keeps its own switch: on for QA, off everywhere else until the deploy flow is finished (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). The column is declared on the store, optional, since 2026-11-24 (QA object version 27, orbit UAT version 8), and QA's row holds `deployments: true` | fe:data/featureSwitches.ts "export function deploymentsSwitchOn(" |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.account-deployments | Deployments | ours: the second row of the menu screen.rail.account opens, under Settings, as the design draws it. Until the deploy flow is finished it shows only where this tenant's settings row turns `features.deployments` on (legal-intake-settings.f.features), so on QA and nowhere else; missing, off, still loading or unreadable hides it (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). Whether it is there or a Channels tab in Settings, and who sees it, is q.legal-intake-settings-where-channels-are-connected | no action: opens screen.deployments on Slack | actor.legal-admin | pm:request-2026-11-21-channel-deploy.md "The account menu: Settings, Deployments." |

### screens/part-9-settings.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.deployments | Deployments | ours: not built yet. Opened by screen.rail.account-deployments. It can be opened only where this tenant's settings switch `features.deployments` is on, because its menu row shows only there (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). A list of channels down the left, Slack then Gmail, each with its tile and a mark when it is on; beside it the open channel, with its name, its line and a switch in its header. Where it lives and who sees it is q.legal-intake-settings-where-channels-are-connected | pm:request-2026-11-21-channel-deploy.md "Deployments, Slack: Let your team send requests to Clavia from Slack." |

### part-9-settings/legal-intake-settings/00-about.md, 9. Always-true rules

#### legal-intake-settings.r.deployments-shows-only-where-switched-on · Deployments shows only where the tenant's settings switch is on
**While** this tenant's settings row does not hold `features.deployments` as true, **the system shall** leave Deployments out of the account menu, even for a legal admin.

```rule
id: legal-intake-settings.r.deployments-shows-only-where-switched-on
ears: state
feature: feat.intake-channels.scope.four-channels
uses: [legal-intake-settings.f.features]
cases: [state]
states: []
status: decided
decision: dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on
questions: []
examples: [legal-intake-settings.x.deployments-switch-on-and-off]
proofs: []
sources:
  - fe:data/featureSwitches.ts "return (value as Record<string, unknown>).deployments === true"
  - fe:clavia/RailUser.tsx "const deployments = admin && switchOn"
```

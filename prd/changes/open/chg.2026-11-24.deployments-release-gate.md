---
id: chg.2026-11-24.deployments-release-gate
kind: change
title: Deployments shows only where the tenant turns it on
status: open
---

# Deployments shows only where the tenant turns it on

## 1. Why
Harshal Kotti decided on 2026-11-24 that Deployments in the account menu stays visible on QA for
testing and is hidden on every other tenant until the deploy flow is finished, Atlas LB-1048
(dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). The switch lives on each
tenant's own settings row, because a changeset does not carry the row's data.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on | added | decisions/dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on.md | the release gate; why: Harshal's decision |
| legal-intake-settings.f.features | added | part-9-settings/legal-intake-settings/00-about.md | the settings row's feature switches, `deployments` first; why: Harshal's decision |
| legal-intake-settings.r.deployments-shows-only-where-switched-on | added | part-9-settings/legal-intake-settings/00-about.md | the rule the menu follows; why: Harshal's decision |
| screen.rail.account-deployments | changed | screens/part-1-chat.md | shown only where the switch is on; why: Harshal's decision |
| screen.deployments | changed | screens/part-9-settings.md | opened only where the switch is on; why: Harshal's decision |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.deployments-release-gate
why: Harshal Kotti decided to keep Deployments on QA only until the deploy flow is finished
decisions: [dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on]
added: [legal-intake-settings.f.features, legal-intake-settings.r.deployments-shows-only-where-switched-on]
changed: [screen.rail.account-deployments, screen.deployments]
removed: []
```

The rows are written in the book as this change gives them.

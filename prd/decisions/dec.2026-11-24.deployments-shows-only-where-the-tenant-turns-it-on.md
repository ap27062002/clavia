---
id: dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on
kind: decision
title: Deployments shows only where the tenant's settings switch turns it on
status: agreed
---

# Deployments shows only where the tenant's settings switch turns it on

> **Replaced on 2026-12-02 by [dec.2026-12-02.plugins-under-connections](dec.2026-12-02.plugins-under-connections.md).**

## 1. Question
The deploy flow behind Deployments (connect Slack and Gmail) is not finished. Where may a legal
admin see Deployments in the account menu until it is, Atlas LB-1048?

## 2. Choice

```decision
id: dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on
question: Where does Deployments show in the account menu until the deploy flow is finished?
options: [on every tenant, as today | only where the tenant's settings row has features.deployments set to true, so on QA and nowhere else | nowhere until the flow is finished]
chosen: only where the tenant's settings row has features.deployments set to true, so on QA and nowhere else
reason: Harshal 2026-11-24 chat: hide Deployments outside QA until the deploy flow is done. A changeset carries the app build and the settings object's definition but not the settings row's data, so a switch on the row stays with each tenant. It is a release gate only. Who may connect channels and where stays q.legal-intake-settings-where-channels-are-connected, which this does not answer.
door: one-way
decided_by: Harshal Kotti
date: 2026-11-24
answers: []
changes: [legal-intake-settings.r.deployments-shows-only-where-switched-on, screen.rail.account-deployments, screen.deployments, legal-intake-settings.f.features]
may_change_if: the deploy flow is finished and the PM answers q.legal-intake-settings-where-channels-are-connected; then the switch and this gate are taken out
```

## 3. Why
Testers need Deployments on QA to try the deploy flow, and nobody elsewhere should meet a screen
that does not work yet. The menu row keeps its legal admin test and adds the switch: a legal admin
sees it only where the tenant's settings row holds `features.deployments: true`, as an object or as
JSON text. A missing key, false, any other value, a row still being read, or a read that failed
hides it. Settings and Log Out do not change.

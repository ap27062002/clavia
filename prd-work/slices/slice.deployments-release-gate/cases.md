---
id: cases.deployments-release-gate
kind: cases
slice: slice.deployments-release-gate
change: chg.2026-11-24.deployments-release-gate
status: draft
---

# Cases: slice.deployments-release-gate

## 1. What changes
Deployments showed to every legal admin on every tenant; it now shows only where the tenant's settings switch features.deployments is on

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

None: no action is touched. `features` is set by hand on each tenant's row and never by a screen, and the one automation that writes the settings row, Legal Intake | Save Settings, sets `properties.company` field by field and keeps `features` (review-cases r1.01).

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.

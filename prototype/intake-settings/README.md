# Intake settings design

`settings.html` is the Intake settings design of 8 Dec 2026 (the Clavia Fields prototype, version 149, made by Hitansh Chandra). It is kept whole, exactly as it was made: never edit it by hand. To take a newer version, replace the file and run `python3 intake-settings/build.py`, which writes `../src/intake-settings-frame.js` (`window.IS_HTML`).

The app shows it in Settings (`src/intake-settings.js`). Each of these sidebar items opens its page in a frame, with the design's own settings sidebar hidden:

| Settings sidebar | Page in the design |
|---|---|
| Workspace › Fields | `#settings/fields/ik` |
| Intake › Legal capacity | `#settings/intake/lawyers` |
| Intake › Request Form | `#settings/intake/forms` |
| Intake › Intake properties | `#settings/intake/props` |
| Intake › Routing rules | `#settings/intake/rules` (replaces the earlier Routing rules page) |
| Intake › Request size | `#settings/intake/complexity` |
| Intake › SLA | `#settings/intake/sla` |
| Intake › Approvals | `#settings/approvals` |
| Obligations › Obligation rules | `#settings/ob-rules` |
| Obligations › Obligation properties | `#settings/ob-props` |
| Templates › Template properties | `#settings/templates/props` |
| Repository › Repository properties | `#settings/repository/props` |

Intake › Channels stays the app's own page. Intake › Request details is removed from the sidebar: the PM decided the Request Form replaces it (its code stays, unreachable).

## What the book says about these screens

- **Intake settings** (Fields, the Intake pages, Template properties and Repository properties): the PM's description is `prd-work/pm/request-2026-12-08-intake-settings.md`, and the book's pages come from it.
- **Obligations settings** (Obligation rules, Obligation properties): **UI only, waiting for a PM.** These screens show the design; nothing in the book describes their behaviour yet (`feat.obligations.scope.settings-rules-and-properties` is out, under `dec.2026-12-05.obligations-pending-areas-are-out`). The PM who specs them answers every question about them first.

The design keeps its clicks in this browser, in its own local storage keys (`clavia-cf-v7`, `clavia-rules-v3`, `clavia-size-v3`, `clavia-sla-v11`, `clavia-wl-v1`, `clavia-approvals-v2`, `clavia-obx-v2`). Sample data in it is never a rule.

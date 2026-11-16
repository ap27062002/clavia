---
id: tasks.settings-connector-levels
kind: tasks
slice: slice.settings-connector-levels
change: chg.2026-11-16.settings-connector-levels
planned_by: lb-connector-levels-builder
status: done
---

# Tasks: slice.settings-connector-levels

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.settings-app | feat.settings-app.scope.connectors |
| rows to cover | 9 | cases.md section 4 and 7 |
| proofs | 6 | prd/proofs.md |
| build items | 6 | section 2 |
| layers | 2 | page and automation |
| data moves | 0 | the settings row's `outlook.mode` reads person on UAT (backend) |

## 2. Build items
| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | `LB \| Organization connection status` v2 answers `sharepoint`; `LB \| SharePoint connection token` v2 always uses the organization's connection; `Legal Email \| Create` per-person branch, refusing `outlook-not-connected` | BE | c.04, c.06, c.07, c.09 | proof.repository-sharepoint-picks-through-the-organization-connection, proof.email-outlook-draft-goes-to-roger-own-mailbox | 1 |
| T2 | connectors.ts levels; ConnectorsTab: Outlook from useOwnConnection with Connect, SharePoint and DocuSign from the status; the pointed row | UI | c.04, c.05 | proof.connectors-sharepoint-and-docusign-ask-the-admin-outlook-offers-connect, proof.connectors-ana-connects-her-own-outlook | 2 |
| T3 | ownConnection.ts and useOwnConnection: the lookup and connect popup for any app | UI | c.05, c.08 | proof.connectors-ana-connects-her-own-outlook | 2 |
| T4 | useSharePoint and useSharePointToken on the organization's connection; Connect SharePoint opens Settings › Connectors on SharePoint (settingsStore row) | UI | c.06, c.07, c.02 | proof.chat-connect-sharepoint-opens-settings-on-the-sharepoint-row, proof.repository-sharepoint-picks-through-the-organization-connection | 3 |
| T5 | Email with Outlook buttons off with a tooltip; the modal's words for `outlook-not-connected` | UI | c.08, c.09, c.03 | proof.email-outlook-is-off-until-roger-connects-his-own, proof.email-outlook-draft-goes-to-roger-own-mailbox | 4 |
| T6 | Unit and DOM tests: connectors, ownConnection, sharePoint row, settings store, ConnectorsTab, useSharePoint, Repository Upload | UI | all of the above | n/a: unit tests beside the proofs | 5 |

T1 was done by the backend agent on UAT (exports and docs under backend/ in this PR). T2 to T6 are done in this PR.

## 3. Follow-up, 2026-11-17 (chg.2026-11-17.outlook-not-connected-snackbar)
| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T7 | emailOutlookButton: on with click 'offer-connect' for none; useEmailOutlookButton: the snackbar with Connect opening Settings › Connectors on Outlook; both Email with Outlook buttons use it; the tooltip-on-disabled goes for none | UI | c.10, c.11, c.13 | proof.email-outlook-is-off-until-roger-connects-his-own | 1 |
| T8 | useOwnConnection shares a connection just made with every reader (query cache, kept until reload) | UI | c.12 | proof.email-outlook-is-off-until-roger-connects-his-own | 1 |
| T9 | Unit and DOM tests: ownConnection, useEmailOutlookButton, useOwnConnection | UI | c.10 to c.13 | n/a: unit tests beside the proofs | 2 |

T7 to T9 are done in the follow-up PR; no backend change.

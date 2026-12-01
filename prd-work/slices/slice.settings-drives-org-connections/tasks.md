---
id: tasks.settings-drives-org-connections
kind: tasks
slice: slice.settings-drives-org-connections
change: chg.2026-12-01.settings-drives-org-connections
planned_by: lb-1562-org-drives-builder
status: done
---

# Tasks: slice.settings-drives-org-connections

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.settings-app, feat.chat-composer | feat.settings-app.scope.connectors |
| rows to cover | 10 | cases.md sections 4 and 7 |
| proofs | 0 new | proofs owed: write-proofs for the new rule |
| build items | 5 | section 2 |
| layers | 3 | object, automation, page |
| data moves | 0 | no row names a drive connection yet |

## 2. Build items
| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | QA object legal_intake_settings: three optional object fields googleDrive, oneDrive, dropbox, each {connectionId} | BE | c.04, c.05 | n/a | 1 |
| T2 | `LB \| Organization connection status` answers googleDrive, oneDrive, dropbox (admin API, yes or no), logging off | BE | c.04, c.05, c.06 | n/a | 2 |
| T3 | `LB \| Cloud List Files` and `LB \| Cloud Copy File` use the settings row's connection, ignore the browser's id, refuse an anonymous caller | BE | c.09, c.10, c.02 | n/a | 2 |
| T4 | connectors.ts: three organization rows; ConnectorsTab shows them; OrganizationStatus keys | UI | c.04, c.05, c.06 | n/a | 3 |
| T5 | cloudDrives.ts / useCloudDrives: row state from the organization status, Connect opens Settings on the drive's row, no connection id sent; unit tests | UI | c.07, c.08, c.01 | n/a | 3 |

All tasks are done in this PR (Atlas LB-1562).

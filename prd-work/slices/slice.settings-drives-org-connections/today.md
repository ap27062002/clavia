---
slice: slice.settings-drives-org-connections
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1562-org-drives-builder
made_at: 2026-12-01T12:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-01.settings-drives-org-connections
---

# Today: the + menu's drives are each person's own, and Settings › Connectors does not list them

Read on origin/main 70eb5d9d7, before this PR.

## 1. The ask

> whatever new connectors we are showing there in new chat plus sign add menu please add those connectors also in also in settings and all of this will be org level connections for now

Harshal Kotti, 2026-12-01 (prd-work/pm/request-2026-12-01-org-drive-connectors.md, word for word there;
q.settings-app-cloud-drives-are-the-organizations in prd-work/pm/answers.md). Atlas LB-1562. No gap row:
the book rows are written first in this PR (dec.2026-12-01.the-drives-are-the-organizations-connections).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.settings-app.scope.connectors | part-9-settings/feature-settings-app.md | changes | seed: three more organization rows | t.01 |
| screen.settings.connectors-connected | screens/part-9-settings.md | changes | the tick for the three drives | t.01 |
| screen.settings.connectors-not-connected | screens/part-9-settings.md | changes | Ask your admin for the three drives | t.01 |
| screen.composer.drive-row | screens/part-1-chat.md | changes | Connect <drive> opens Settings on that row | t.03 |
| chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | part-1-chat/chat-thread/attach-context.md | adds | list, recent and copy through the organization's connection | t.02, t.04, t.05 |
| legal-intake-settings.f.google-drive, .f.one-drive, .f.dropbox | part-9-settings/legal-intake-settings/00-about.md | adds | where the organization's connection id is kept | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/connectors.ts | n/a | n/a | yes | the Connectors rows and their levels |
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | ConnectorsTab |
| fe:data/organizationConnections.ts | n/a | n/a | yes | reads `LB \| Organization connection status` |
| fe:data/cloudDrives.ts | n/a | n/a | yes | the three drive calls, with the person's own connection |
| fe:clavia/chat/useCloudDrives.ts | n/a | n/a | yes | each drive row's state and Connect |
| fe:clavia/chat/Composer.tsx, DriveSubmenu.tsx, CloudFilePicker.tsx | n/a | n/a | yes | the + menu rows, the submenu and the picker |
| be:QA 6afb01241a8e6965e9e8573d (deployed v4) | 4 | 6 | yes | Organization connection status: docusign, outlook, sharepoint only |
| be:QA 6b0d2c6f9e14ed1e16e3c1dd, 6b0d2c789e14ed1e16e3c4f7, 6b0d2b689e14ed1e16e380cd | deployed | same | yes | Cloud List Files, Copy File, Connections: the caller's own connection (oUId = run user) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Connectors has three rows, Outlook, SharePoint and DocuSign. | feat.settings-app.scope.connectors | fe:data/connectors.ts "{ key: 'docusign', name: 'DocuSign', icon: 'docusign', level: 'organization' }," | no |
| t.02 | The drive rows' state comes from the person's own connections. | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | fe:data/cloudDrives.ts "Only the caller's own connections are read" | no |
| t.03 | Connect <drive> opens Settings › Connectors with no row pointed at. | screen.composer.drive-row | fe:clavia/chat/useCloudDrives.ts "if (state === 'connect') openSettings('connectors')" | no |
| t.04 | List Files picks the caller's own newest active connection, or the id the browser names if it is the caller's. | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | be:QA 6b0d2c6f… "eq(\"oUId\", RUN.userId)" | no |
| t.05 | Copy File does the same. | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | be:QA 6b0d2c78… "eq(\"oUId\", RUN.userId)" | no |
| t.06 | The settings row has no field for a drive connection; its store refuses undeclared keys. | legal-intake-settings.f.google-drive | QA object legal_intake_settings v35 fields list (no googleDrive, oneDrive, dropbox) | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the settings row's `sharepoint.connectionId`, read by Organization connection status and SharePoint connection token | 1 |
| used-by | grep for `useCloudConnections(`, `useCloudCopyFile(`, `useRecentCloudFiles(`, `useOrganizationConnections(` | 1 |
| history | none of the reads writes history | 0 |
| timer | none | 0 |
| shared-code | `useOrganizationConnections` serves Connectors, the + menu's SharePoint row and the Repository's Upload menu | 1 |
| copy | a picked file is copied into chat storage (unchanged) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | the three drive calls | the organization's drive connections | legal_intake_settings googleDrive / oneDrive / dropbox .connectionId | the browser must never name one; the automations find it | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | fe:data/cloudDrives.ts "Only the caller's own connections are read" |
| h.02 | shared-code | the status read | Connectors, + menu, Repository Upload | organization-connections query | three new keys in one answer; old callers ignore them | feat.settings-app.scope.connectors | fe:data/organizationConnections.ts "export function useOrganizationConnections(enabled: boolean)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | feat.settings-app.scope.connectors | six rows, the drives the organization's | three rows | missing |
| d.02 | t.02, t.04, t.05 | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | the organization's connection | the person's own | wrong-fact |
| d.03 | t.03 | screen.composer.drive-row | Settings opens on the drive's row | Settings opens on Connectors with no row | missing |
| d.04 | t.06 | legal-intake-settings.f.google-drive | a declared field | none | missing |

## 7. Already true?
Answer: no

## 8. Open points for decide-cases
None that block the build. The privacy effect is decided by Harshal Kotti and written for Apoorva Ankit to confirm (prd-work/findings/part-1-chat.md).

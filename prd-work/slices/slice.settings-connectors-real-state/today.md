---
slice: slice.settings-connectors-real-state
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-settings-connectors
made_at: 2026-11-16T13:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.settings-connectors-book
---

# Today: Settings › Connectors draws a fixed list, and no row reads a connection

The tab was read on origin/main 9ed891df (LB-478 merged), before this PR.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.settings.connectors-connected.always-on | rule-differs | screen.settings.connectors-connected | Microsoft SharePoint Graph is drawn as connected whatever the workspace holds; no row reads a connection |
| rule-differs:screen.settings.connectors-connect.does-nothing | rule-differs | screen.settings.connectors-connect | Connect shows on Outlook, SharePoint and DocuSign and does nothing |

> I will have an organization level connections for DocuSign and Outlook, so if that is connected here it should come as connected, if it is not connected then it should show not connected, with a small description that ask admin to set this, something like this text, and for user level like SharePoint, if it is connected then it should show connected or it should show an button to connect. And remove the Microsoft SharePoint graph I think only SharePoint is required. Check in PRD whichever is.

Seeds given to find_touched.py: the two gap rows' book ids. The request is Harshal Kotti's of 2026-11-16,
prd-work/pm/request-2026-11-16-settings-connectors.md, and the book rows were written first in this PR
(feat.settings-app.scope.connectors, q.settings-app-the-other-eight-connectors,
q.settings-app-connectors-what-each-row-shows, q.settings-app-who-may-connect).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.settings.connectors-connected | screens/part-9-settings.md | changes | seed and gap row: the tick shows only for a real connection | t.01, t.03 |
| screen.settings.connectors-connect | screens/part-9-settings.md | changes | seed and gap row: Connect on SharePoint only, opening the LB-478 connect page | t.02, t.04 |
| screen.settings.connectors-not-connected | screens/part-9-settings.md | changes | added by reader: the Not connected words of an organization row | t.03 |
| screen.settings.connectors-checking | screens/part-9-settings.md | changes | added by reader: the row while its state is read, and when the read fails | t.03 |
| feat.settings-app.scope.connectors | part-9-settings/feature-settings-app.md | changes | added by reader: the scope row the PM's answer of 2026-11-16 rewrites | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | the fixed CONNECTORS list and ConnectorsTab |
| fe:clavia/chat/useSharePoint.ts | n/a | n/a | yes | added by reader: the person's own SharePoint connection and the connect popup (LB-478) |
| fe:data/sharePoint.ts | n/a | n/a | yes | added by reader: the own-connection lookup and `connectUrl` |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: the settings row type, whose `outlook.connectionId` names the organization's Outlook connection |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The tab lists four rows from a fixed list, and the first, Microsoft SharePoint Graph, is drawn connected from the list itself. | screen.settings.connectors-connected | fe:clavia/settings/SettingsTabs.tsx "Access SharePoint data via Microsoft Graph." | no |
| t.02 | Outlook, SharePoint and DocuSign each show a Connect button with no click handler. | screen.settings.connectors-connect | fe:clavia/settings/SettingsTabs.tsx "{ name: 'DocuSign', icon: 'docusign' }," | no |
| t.03 | The person's own SharePoint connection is already read by the + menu: only their own active connections, page after page. | screen.settings.connectors-connected | fe:data/sharePoint.ts "{ field: 'appName', op: 'EQUAL', values: [SHAREPOINT_APP_NAME] }," | yes |
| t.04 | The + menu's Connect SharePoint opens the platform's connect page on the app's own route. | screen.settings.connectors-connect | fe:data/sharePoint.ts "url.searchParams.append('runTimeConnection', JSON.stringify({ name: appName, authType: 'OAUTH' }))" | yes |
| t.05 | The organization's connections are named on the settings row, but no screen reads whether they exist: the browser's CONNECTION lookup finds only connections the person owns. | screen.settings.connectors-connected | fe:data/intakeRecords.ts "outlook?: { name?: string; mailbox?: string; connectionId?: string; mode?: string }" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the settings row's `outlook.connectionId` and `signing.docusign.connectionId`; read only, never written by this change | 1 |
| used-by | grep for `useSharePoint(` in app/src: Composer and now ConnectorsTab; the same as shared-code h.02 | 0 |
| history | the tab writes no history row | 0 |
| timer | none | 0 |
| shared-code | `useSharePoint` is shared with the + menu; the new `token: false` option is off by default, so the + menu is as it was | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | the organization rows | the settings row's connection ids | legal_intake_settings key default | a connection id the row names that is deleted or inactive on the platform must read Not connected, never Connected | screen.settings.connectors-connected | fe:data/intakeRecords.ts "outlook?: { name?: string; mailbox?: string; connectionId?: string; mode?: string }" |
| h.02 | shared-code | ConnectorsTab | the + menu | useSharePoint.ts | the + menu must still read the token; Settings reads only whether a connection exists | screen.settings.connectors-connect | fe:clavia/chat/useSharePoint.ts "export function useSharePoint(" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.05 | screen.settings.connectors-connected | a row is Connected only when its connection is really there | one row is always connected, the others never read | wrong-fact |
| d.02 | t.02 | screen.settings.connectors-connect | Connect only on SharePoint, opening the LB-478 connect page | Connect on three rows, doing nothing | wrong-fact |

## 7. Already true?
Answer: no
- The tab is a fixed list (t.01, t.02). The person's own SharePoint state and the connect page already exist (t.03, t.04) and are reused. Nothing in the browser can read whether the organization's connections exist (t.05), so a new automation answers yes or no for each.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open that blocks the build. Whether a legal admin should read other words than Ask your admin to set this up. is
q.settings-app-connectors-what-an-admin-sees, a two-way question with the same words for everyone as its default.

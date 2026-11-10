---
id: chg.2026-11-10.playbook-create-screen-sharepoint-own-connection
kind: change
title: Connect SharePoint finds the person's own connection, and never makes another one when no token comes back
slice: slice.playbook-create-screen-sharepoint-own-connection
status: open
---

# Connect SharePoint finds the person's own connection, and never makes another one when no token comes back

## 1. Why
LB-478: Connect SharePoint on Build with AI (and the playbook chat) looped; each click made another SharePoint
connection on the platform. The book had no row for the + menu's SharePoint control, so it was written first, in
the same PR (screen.playbook-create-screen.add-from-sharepoint; prd-work/findings.md
f.sharepoint-own-connection-never-found).

The fix touches app/src only: `fe:data/sharePoint.ts` (the connection query names the signed-in person as owner and
reads page after page; a no-token connection is its own row state), `fe:data/composerPlatform.ts` (`lookupAnswer`,
the answer as it comes; `lookup()` is kept for ENTITY reads, h.01), `fe:clavia/chat/useSharePoint.ts` and
`fe:clavia/chat/Composer.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-create-screen.add-from-sharepoint | changed | screens/part-2-playbooks.md | target text kept; the code must follow it; why: rule-differs:screen.playbook-create-screen.add-from-sharepoint.own-connection, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.playbook-create-screen-sharepoint-own-connection
why: the + menu never found the person's own SharePoint connection, and each Connect SharePoint click made another one
decisions: []
added: []
changed: [screen.playbook-create-screen.add-from-sharepoint]
removed: []
```

The row keeps the text this PR gave it.

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-create-screen.add-from-sharepoint | Add from SharePoint; Connect SharePoint when the person has no active SharePoint connection of their own; greyed SharePoint isn’t available when their own connection gives no token; greyed SharePoint connection is misconfigured when its domain is no SharePoint tenant | the ask box's + menu, after Upload folder, only where the platform's connection-auth automation is deployed | no action: Add from SharePoint opens Microsoft's file picker on the person's tenant and attaches the picked files to the box; Connect SharePoint opens the platform's connect popup, which makes a connection on the platform and writes nothing of this app's. Only the person's own active connections are looked up, however many the tenant holds | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" · fe:data/sharePoint.ts "{ field: 'oUId', op: 'EQUAL', values: [/^\d+$/.test(userId) ? Number(userId) : userId] }," |

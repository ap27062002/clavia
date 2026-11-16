---
id: chg.2026-11-16.settings-connectors-real-state
kind: change
title: Settings › Connectors shows each connection as it really is
slice: slice.settings-connectors-real-state
status: open
---

# Settings › Connectors shows each connection as it really is

## 1. Why
Harshal Kotti asked on 2026-11-16 (prd-work/pm/request-2026-11-16-settings-connectors.md) that Connectors
show the real state: Outlook and DocuSign, the organization's, Connected or Not connected with a line to ask
the admin; SharePoint, the person's own, Connected or a Connect button. Microsoft SharePoint Graph goes.

The browser reads two things: the person's own SharePoint connection, as the + menu already reads it
(`useSharePoint`, now with `token: false` so no token is read here), and a new automation,
`LB | Organization connection status` (6afb01241a8e6965e9e8573d, data source e_6afb019428ac06493f1d47a8),
which reads the two connection ids from the settings row itself and answers only yes or no for each.
Connect reuses the LB-478 connect page; no second connect flow.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.settings-app.scope.connectors | changed | part-9-settings/feature-settings-app.md | target text kept from chg.2026-11-16.settings-connectors-book; the code must follow it; why: request, d.01, d.02 |
| screen.settings.connectors-connected | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.connectors-connected.always-on, d.01 |
| screen.settings.connectors-connect | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: rule-differs:screen.settings.connectors-connect.does-nothing, d.02 |
| screen.settings.connectors-not-connected | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: t.05, h.01 |
| screen.settings.connectors-checking | changed | screens/part-9-settings.md | target text kept; the code must follow it; why: t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.settings-connectors-real-state
why: Connectors drew a fixed list; it now shows each connection's real state, and SharePoint's Connect opens the connect page
decisions: []
added: []
changed: [feat.settings-app.scope.connectors, screen.settings.connectors-connected, screen.settings.connectors-connect, screen.settings.connectors-not-connected, screen.settings.connectors-checking]
removed: []
```

The rows keep the text chg.2026-11-16.settings-connectors-book gave them; the code follows it.

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.connectors-connected | Connected (the aria-label), a tick | Connectors, at the right end of the row Outlook or DocuSign when the organization's connection the settings row names exists and is active, as `LB \| Organization connection status` answers; and of the row SharePoint when the signed-in person has an active SharePoint connection of their own. Until 2026-11-16 the tab had a first row, Microsoft SharePoint Graph, drawn as connected whatever was there; it is gone | no action: a mark only | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "aria-label={CONNECTOR_TEXT.connected}" · fe:data/connectors.ts "return read.answer[key] === true ? 'connected' : 'ask-admin'" |
| screen.settings.connectors-not-connected | Not connected, and Ask your admin to set this up. under the name | Connectors, on the row Outlook or DocuSign when the organization's connection is missing or not active. No button: nobody connects these here (q.settings-app-who-may-connect) | no action: words only | actor.lawyer, actor.legal-admin, actor.requester | fe:data/connectors.ts "askAdmin: 'Ask your admin to set this up.'," |
| screen.settings.connectors-connect | Connect | Connectors, on the row SharePoint, only when the lookup answered that the signed-in person has no active SharePoint connection of their own; a lookup that failed offers no Connect, so no second connection is made | no action: opens the platform's connect page for SharePoint, the one Connect SharePoint opens from the + menu (Atlas LB-478); it makes the connection on the platform and writes nothing of this app's. Once made, the row reads Connected | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "onConnect={c.key === 'sharepoint' ? sp.connect : undefined}" · fe:data/connectors.ts "if (s.connection === 'none') return 'connect'" |
| screen.settings.connectors-checking | a small spinner where the mark or button goes (its label for a screen reader is Checking…), then the row's state; or Couldn’t check this connection. Try again later. under the name, with no mark and no button, when the read fails | Connectors, on each row while its state is read, and when it could not be read | no action: words only | actor.lawyer, actor.legal-admin, actor.requester | fe:data/connectors.ts "failed: 'Couldn’t check this connection. Try again later.'," |

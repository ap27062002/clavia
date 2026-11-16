---
id: chg.2026-11-16.settings-connectors-book
kind: change
title: Settings › Connectors shows each connection as it really is (the book)
status: done
---

# Settings › Connectors shows each connection as it really is (the book)

## 1. Why
Harshal Kotti, on the PM team, said on 2026-11-16 what Connectors shows (pm:request-2026-11-16-settings-connectors.md). It answers q.settings-app-the-other-eight-connectors (only SharePoint, Outlook and DocuSign stay; Microsoft SharePoint Graph goes), q.settings-app-connectors-what-each-row-shows and q.settings-app-who-may-connect. Whether a legal admin should read other words is left as q.settings-app-connectors-what-an-admin-sees, a two-way question at edge level. The shared q.settings-app-who-may-change-each-tab stays open. The build is slice.settings-connectors-real-state.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.settings-app.scope.connectors | changed | part-9-settings/feature-settings-app.md | three rows and what each shows; why: request |
| feat.settings-app.step.connect-my-sharepoint | added | part-9-settings/feature-settings-app.md | the user step; why: request |
| screen.settings.connectors-connected | changed | screens/part-9-settings.md | the tick only for a real connection; why: request |
| screen.settings.connectors-connect | changed | screens/part-9-settings.md | Connect on SharePoint only, opening the connect page; why: request |
| screen.settings.connectors-not-connected | added | screens/part-9-settings.md | Not connected and the ask-your-admin line; why: request |
| screen.settings.connectors-checking | added | screens/part-9-settings.md | the row while its state is read, and when the read fails; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.settings-connectors-book
why: Harshal Kotti asked on 2026-11-16 that Connectors show each connection's real state
decisions: []
added: [feat.settings-app.step.connect-my-sharepoint, screen.settings.connectors-not-connected, screen.settings.connectors-checking]
changed: [feat.settings-app.scope.connectors, screen.settings.connectors-connected, screen.settings.connectors-connect]
removed: []
```

The rows are written in the book as this change gave them.

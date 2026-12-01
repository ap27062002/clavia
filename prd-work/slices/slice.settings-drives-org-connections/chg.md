---
id: chg.2026-12-01.settings-drives-org-connections
kind: change
title: Google Drive, OneDrive and Dropbox are in Settings › Connectors, as the organization's connections
slice: slice.settings-drives-org-connections
status: open
---

# Google Drive, OneDrive and Dropbox are in Settings › Connectors, as the organization's connections

## 1. Why
Harshal Kotti, on the PM team, said on 2026-12-01 that the drives New Chat's + menu offers are listed
in Settings too, all as organization connections for now (pm:request-2026-12-01-org-drive-connectors.md,
q.settings-app-cloud-drives-are-the-organizations). dec.2026-12-01.the-drives-are-the-organizations-connections
carries it; who may connect is copied from SharePoint's row (dec.2026-11-16.connector-levels). Atlas LB-1562.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.settings-app.scope.connectors | changed | part-9-settings/feature-settings-app.md | six rows; the drives the organization's; why: request |
| feat.settings-app.step.connect-my-outlook | changed | part-9-settings/feature-settings-app.md | names the six rows; why: request |
| screen.settings.connectors-connected | changed | screens/part-9-settings.md | the tick for the drives; why: request |
| screen.settings.connectors-not-connected | changed | screens/part-9-settings.md | Ask your admin for the drives, pointed from the + menu; why: request |
| screen.settings.connectors-connect | changed | screens/part-9-settings.md | the drives never show Connect; why: request |
| screen.composer.drive-row | changed | screens/part-1-chat.md | Connect opens Settings on that row; why: request |
| chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | changed | part-1-chat/chat-thread/attach-context.md | the organization's connection; why: request |
| chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | added | part-1-chat/chat-thread/attach-context.md | list, recent, copy through it; why: request |
| legal-intake-settings.f.sharepoint | added | part-9-settings/legal-intake-settings/00-about.md | the field the book was missing; why: brother |
| legal-intake-settings.f.google-drive | added | part-9-settings/legal-intake-settings/00-about.md | the organization's Google Drive connection id; why: request |
| legal-intake-settings.f.one-drive | added | part-9-settings/legal-intake-settings/00-about.md | the same for OneDrive; why: request |
| legal-intake-settings.f.dropbox | added | part-9-settings/legal-intake-settings/00-about.md | the same for Dropbox; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.settings-drives-org-connections
why: Harshal Kotti said on 2026-12-01 that Google Drive, OneDrive and Dropbox are listed in Settings › Connectors and are the organization's connections for now
decisions: [dec.2026-12-01.the-drives-are-the-organizations-connections]
added: [chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections, legal-intake-settings.f.sharepoint, legal-intake-settings.f.google-drive, legal-intake-settings.f.one-drive, legal-intake-settings.f.dropbox]
changed: [feat.settings-app.scope.connectors, feat.settings-app.step.connect-my-outlook, screen.settings.connectors-connected, screen.settings.connectors-not-connected, screen.settings.connectors-connect, screen.composer.drive-row, chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse]
removed: []
```

The rows are written in the book in this PR; the code follows them.

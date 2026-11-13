---
id: dec.2026-11-12.one-company-connection
kind: decision
title: One company connection to SharePoint and Google Drive, connected by the platform team
status: agreed
---

# One company connection to SharePoint and Google Drive, connected by the platform team

## 1. Question
The request named the company's SharePoint and Google Drive connections, and also a dialog asking the person to connect. Whose connection is used when someone adds files, and who connects it?

## 2. Choice

```decision
id: dec.2026-11-12.one-company-connection
question: Whose SharePoint or Google Drive connection is used when someone adds files, and who connects it the first time?
options: [one company connection, connected by the platform team, so the Upload menu lists only the sources already connected; each person's own connection, with a connect dialog the first time]
chosen: one company connection, connected by the platform team, so the Upload menu lists only the sources already connected
reason: Hitansh Chandra answered on question cards in chat on 2026-11-12, pm:request-2026-11-12-repository.md "One company connection", and pm:request-2026-11-12-repository.md "This would be handled by us from the platform".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-import-whose-connection]
changes: [feat.repository-add.scope.connect, legal-repository-import.r.files-come-through-the-one-company-connection, legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection, screen.repository-upload-menu.sharepoint, screen.repository-upload-menu.google-drive, legal-repository-import.add-from-connection.t.sharepoint, legal-repository-import.add-from-connection.t.google-drive]
may_change_if: people must be kept from files they cannot open in SharePoint or Google Drive themselves
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: permissions and privacy. No person connects a source in the app. Files are picked in Microsoft's or Google's own picker, signed in as the company account, so any Legal user can reach whatever that account can open. What that account reaches is the platform team's choice.

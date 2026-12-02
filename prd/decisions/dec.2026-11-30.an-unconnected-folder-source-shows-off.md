---
id: dec.2026-11-30.an-unconnected-folder-source-shows-off
kind: decision
title: SharePoint and Google Drive with no company connection show off, and the platform team connects them
status: agreed
---

# SharePoint and Google Drive with no company connection show off, and the platform team connects them

## 1. Question
SharePoint or Google Drive with no company connection, in the Add files menu and on the Create page.

## 2. Choice

```decision
id: dec.2026-11-30.an-unconnected-folder-source-shows-off
question: SharePoint or Google Drive with no company connection, in the Add files menu and on the Create page.
options: [the item shows, off, with the request’s words; its hover says the platform team connects it until Settings can; the 12 Nov decision stands for who connects | a Legal Admin connects SharePoint and Google Drive in Settings (a new Settings page) | an unconnected source is not listed at all]
chosen: the item shows, off, with the request’s words; its hover says the platform team connects it until Settings can; the 12 Nov decision stands for who connects
reason: Hitansh Chandra at the plan check, 2026-11-30: pm:request-2026-11-30-review-tables.md "Show off, platform connects (Recommended)": the item shows, off; its hover says the platform team connects it until Settings can; dec.2026-11-12.one-company-connection stands.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off, screen.review-add-files-menu.sharepoint, screen.review-add-files-menu.google-drive, screen.review-create-page.sharepoint, screen.review-create-page.google-drive, feat.review-table-documents.scope.pickers, legal-review-row.add-from-a-folder-service.t.connect-in-settings, legal-review-row.add-from-a-folder-service.t.the-platform-team-connects-it]
may_change_if: Settings gets a page where a Legal Admin connects SharePoint and Google Drive
```

## 3. Why
An outside connection and who sets it up is a one-way door. Review tables differs from the Repository and Templates here on purpose: they hide a source that is not connected.

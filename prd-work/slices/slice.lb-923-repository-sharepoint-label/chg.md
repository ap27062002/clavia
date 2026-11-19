---
id: chg.2026-11-19.lb-923-repository-sharepoint-label
kind: change
title: The Repository's Upload menu reads "SharePoint" from the moment it opens
slice: slice.lb-923-repository-sharepoint-label
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The Repository's Upload menu reads "SharePoint" from the moment it opens

## 1. Why
LB-923. The book was right; the code read the chat's "Add from SharePoint" while the connection loaded. The code now follows the row.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.repository-upload-menu.sharepoint | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:screen.repository-upload-menu.sharepoint.loading-label, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-923-repository-sharepoint-label
why: the Upload menu's SharePoint row reads SharePoint while its connection is read, not the chat's Add from SharePoint
decisions: []
added: []
changed: [screen.repository-upload-menu.sharepoint]
removed: []
```

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-upload-menu.sharepoint | SharePoint; greyed SharePoint isn’t available when the organization's connection gives no token or its state could not be read | ours: the Upload menu, under the label Add from | no action: with the organization's SharePoint connected, opens screen.repository-sharepoint-picker on that one connection; with none, opens Settings › Connectors on the SharePoint row (screen.settings.connectors-not-connected) and never a connect page (dec.2026-11-16.connector-levels) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "then one item per connected source:" · pm:request-2026-11-16-connector-levels.md "Whenever I click on connect SharePoint, I should be instead navigated to that settings page" · fe:clavia/repository/RepositoryListScreen.tsx "if (sp.row === 'connect') sp.connect()" |

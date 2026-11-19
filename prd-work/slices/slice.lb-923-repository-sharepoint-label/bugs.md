---
id: bugs.lb-923-repository-sharepoint-label
slice: slice.lb-923-repository-sharepoint-label
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.lb-923-repository-sharepoint-label

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.sharepoint-row-reads-add-from-while-loading | S1 | while the organization's connection was read, the Upload menu's SharePoint row read the chat's "Add from SharePoint", greyed, then jumped to "SharePoint" | request | code | book is right: screen.repository-upload-menu.sharepoint; missed by dev-loop test: LB-731's DOM test asserted the loading row's words from the shared chat constant, not the book row, so it locked the bug in | n/a | todo.137896 |

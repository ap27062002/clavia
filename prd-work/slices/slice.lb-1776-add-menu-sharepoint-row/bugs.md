---
slice: slice.lb-1776-add-menu-sharepoint-row
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.sharepoint-row-never-passed | S1 | The three template Add menus draw the upload row and the Repository only: no caller passes sharePoint to sourceMenu, so the SharePoint row it is built to draw appears nowhere, though the company's connection to it is there | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "sourceMenu({ upload: { label: 'Upload files'" | code | book is right: legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | n/a | n/a |

---
finder: code
slice: slice.lb-1779-new-upload-line-no-word-files
angle: by code
kind_of_miss: a screen line copied the prototype over a decided book row
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The menu's row is one object in a three-object array, and the row's NAME is read elsewhere while its line is not: only `desc` may change. | `templateChat.ts` matches the thread title against the exact words "Upload templates", so renaming the row would stop a started chat being retitled to the template it makes; the line has no other reader. | fe:clavia/templates/chat/templateChat.ts "(New template\|Upload templates\|Extract templates)" |
| code.2 | WaysMenu draws the rows and takes every name and line from its caller, so this line has exactly one home. | A second copy of the line would keep telling the wrong words; grep of app/src for "existing templates" finds only this one file, so the change is complete when this file changes. | fe:clavia/shared/Menus.tsx "export function WaysMenu({" |
| code.3 | The dialog the row opens already accepts PDF, so the line and the input it leads to disagree today. | The line is the only place a person is told what the dialog takes before it opens. | fe:clavia/templates/chat/FileDialog.tsx "accept=" |

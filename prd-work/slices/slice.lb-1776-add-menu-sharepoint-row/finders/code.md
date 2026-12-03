---
finder: code
slice: slice.lb-1776-add-menu-sharepoint-row
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `sourceMenu` (marks.tsx) already draws the SharePoint row, and its place follows the `rule` its caller gives: after the upload row for 'after-upload', after the Repository for 'after-repository', last for false | redrawing the menu would move the Repository row, whose place the book also fixes | fe:clavia/templates/chat/marks.tsx "if (rule === 'after-repository') return [...up, repo, ...(apps.length" |
| code.2 | FileDialog.tsx draws both the Upload and the Extract dialog, and its two Add menus are one ternary on `n` (files in the list or not) | a change to one branch would leave one of the four menus short of the row | fe:clavia/templates/chat/FileDialog.tsx "sourceMenu({ upload: { label: 'From Computer'" |
| code.3 | the row must be offered only while the company's SharePoint connection is there, and only while a menu is open: `useSharePoint(enabled)` reads it and answers 'add' only when it is connected | drawing it for any other state offers a source the company does not have, or a Connect path the book forbids | fe:clavia/chat/useSharePoint.ts "const connected = !status.loading && organization === 'connected'" |
| code.4 | `useSharePoint` is shared with the chat composer's Add menu and the Repository's Upload menu, whose own rows must not move | editing it would move the chat's four drive rows or the Repository's Add from row | fe:clavia/repository/RepositoryListScreen.tsx "const sp = useSharePoint(!!anchor)" |
| code.5 | the picked files must land in the flow's own file list through the dialog's own `add` (so PDF, DOC and DOCX are checked) and carry the source mark | a pick that bypassed `add` would skip the file-type rule, or list without its SharePoint mark | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "const r = checkChatFiles(have, adding)" |

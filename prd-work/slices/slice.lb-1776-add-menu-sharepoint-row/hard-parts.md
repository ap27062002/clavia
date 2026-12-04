---
id: hard-parts.slice.lb-1776-add-menu-sharepoint-row
kind: hard-parts
slice: slice.lb-1776-add-menu-sharepoint-row
change: chg.2026-12-02.lb-1776-add-menu-sharepoint-row
status: done
---

# Hard parts: slice.lb-1776-add-menu-sharepoint-row

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.two-rows-already | `sourceMenu` already draws the SharePoint row, and its place follows the `rule` its caller gives: after the upload row for 'after-upload', after the Repository for 'after-repository', last for false | redrawing the menu would move the Repository row, whose place the book also fixes | code.1 | fe:clavia/templates/chat/marks.tsx "if (rule === 'after-repository') return [...up, repo, ...(apps.length" | c.menus | kept |
| hp.shared-dialog | FileDialog.tsx draws both the Upload and the Extract dialog, and its two Add menus are one ternary on `n` (files in the list or not) | a change to one branch would leave one of the four menus short of the row | code.2 | fe:clavia/templates/chat/FileDialog.tsx "sourceMenu({ upload: { label: 'From Computer'" | c.menus | kept |
| hp.connection-only-when-connected | the row must be offered only while the company's SharePoint connection is there, and only while a menu is open: `useSharePoint(enabled)` reads it and answers 'add' only when it is connected | drawing it for any other state offers a source the company does not have (or a Connect path the book forbids) | code.3 | fe:clavia/chat/useSharePoint.ts "const connected = !status.loading && organization === 'connected'" | c.not-connected, c.empty | kept |
| hp.no-connect-dialog | the picker opens on the company's one connection with no step for the person | a Connect or Settings path would offer a source the person may not connect (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection) |  | fe:clavia/chat/Composer.tsx "getAccessToken={sp.refetchToken}" | c.picker | kept |
| hp.shared-use-sharepoint | `useSharePoint` is shared with the chat composer's Add menu and the Repository's Upload menu, whose own rows must not move | editing it would move the chat's four drive rows or the Repository's Add from row | code.4 | fe:clavia/repository/RepositoryListScreen.tsx "const sp = useSharePoint(!!anchor)" | proof: the nearest tests of both menus still pass (Composer.plus-menu.dom.test.ts, RepositoryListScreen.sharepoint.dom.test.ts) | kept |
| hp.pick-lands-in-the-list | the picked files must land in the flow's own file list through the dialog's own `add` (so PDF/DOC/DOCX is checked) and carry the source mark | a pick that bypassed `add` would skip the file-type rule, or list without its SharePoint mark | code.5 | fe:clavia/templates/chat/FileDialog.tsx "const r = checkChatFiles(have, adding)" | proof: a unit test that a SharePoint pick is added through the dialog's own add, and the files carry source 'sharepoint' | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing is stored or read back; the pick only adds to the dialog's own file list |
| Scale and read limits | does not apply: the picker lists no app-side rows; its own cap is MAX_FILES, unchanged |
| Abuse | does not apply: the picker's access is Microsoft's, on the company's one connection, and the app adds no path of its own |
| Who may do it | hp.shared-use-sharepoint; the three menus are Legal-roles-only, unchanged, and the row is offered to whoever may open the menu |
| How it reaches people | does not apply: nothing is sent; the files go with the chat's first message exactly as a Repository pick or a computer pick does |
| Links to other things | hp.two-rows-already; code.4 for the shared hook, whose other callers must not move |
| History that must survive a delete | does not apply: a pick writes no history row of its own |
| People part way through | does not apply: a menu row holds nobody part way; a menu open when the connection drops simply offers no row on the next open |
| Different behaviour per kind | hp.two-rows-already; the SharePoint row is placed by the same `rule` the Repository row already uses, in both dialogs |
| Two things at the same time | does not apply: an open picker is one port; two menus cannot be open at once |
| A trigger or timer that runs twice | does not apply: the picker is opened once per row press and closes itself |
| Old data and the move to the new rule | does not apply: no stored row changes; earlier picks (a computer file, a Repository document) list exactly as before |

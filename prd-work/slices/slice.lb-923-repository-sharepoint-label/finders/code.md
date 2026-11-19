---
finder: code
slice: slice.lb-923-repository-sharepoint-label
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `SHAREPOINT_ROW_TEXT` is shared by the Repository's Upload menu and the chat's "+" menu | changing its `loading` words would also change the chat, whose row has no "Add from" head and rightly reads "Add from SharePoint"; the fix picks the label in the Repository only | fe:data/sharePoint.ts "loading: SHAREPOINT_TEXT.add," · fe:clavia/chat/Composer.tsx "import { SHAREPOINT_ROW_TEXT } from '@/data/sharePoint'" |
| code.2 | the loading row must stay greyed even though it now reads like the clickable row | a click while the connection is read must do nothing; `disabled` still holds `loading`, and `run` acts only on `connect` and `add` | fe:clavia/repository/RepositoryListScreen.tsx "disabled: sp.row === 'loading' \|\| sp.row === 'unavailable'" · fe:clavia/repository/RepositoryListScreen.tsx "else if (sp.row === 'add') setSpOpen(true)" |

1 row on tests: RepositoryListScreen.sharepoint.dom.test.ts's loading case asserted "Add from SharePoint"; it now asserts "SharePoint", greyed, and that "Add from SharePoint" never shows.

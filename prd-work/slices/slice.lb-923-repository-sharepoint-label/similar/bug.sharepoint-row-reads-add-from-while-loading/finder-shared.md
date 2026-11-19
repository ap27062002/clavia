---
slice: slice.lb-923-repository-sharepoint-label
bug: bug.sharepoint-row-reads-add-from-while-loading
finder: finder-shared
angle: by shared words
kind_of_miss: a control's words in a loading or in-between state differ from the book row's words for that control, so the label jumps once the state settles
---

| place | why it may be the same miss |
|---|---|
| screen.repository-upload-menu.sharepoint | The Upload menu row still takes its unavailable and misconfigured words from the chat's table: fe:clavia/repository/RepositoryListScreen.tsx "label: sp.row === 'add' \|\| sp.row === 'connect' \|\| sp.row === 'loading' ? 'SharePoint' : SHAREPOINT_ROW_TEXT[sp.row]". The book names the control "SharePoint" (greyed reason apart), so the label can jump from "SharePoint" to "SharePoint isn’t available" or "SharePoint connection is misconfigured" once the state settles, and the book is silent on misconfigured. |
| screen.playbook-create-screen.add-from-sharepoint | The ask box's + menu draws the row from the shared table: fe:clavia/chat/Composer.tsx "<span className=\"nmm\">{SHAREPOINT_ROW_TEXT[sp.row]}</span>". The book row gives words for add, connect, unavailable and misconfigured but none for the connection-read (loading) state, where the code borrows "Add from SharePoint" from SHAREPOINT_TEXT.add. |
| screen.composer.app-toggle | The same chat composer carries a SharePoint name in the Apps cascade and a SharePoint row in its + menu, both of which read the one connection state; the book's one row for the five app names says nothing of what the SharePoint name reads while the connection is read, so it could read different words from the + menu row. |
| screen.repository-upload-menu.google-drive | The Google Drive row's reason is a local constant, fe:clavia/repository/RepositoryListScreen.tsx "const NEXT = 'Not available yet.'", and its row is greyed with that reason; the book row gives the name "Google Drive" and says it shows only while the platform has it connected, and names no greyed words, so a greyed state's words are not in the book. |
| screen.composer.deep-research | The tool's words come from a shared table: fe:data/composerAttachments.ts "deepResearch: { menu: 'Deep Research', pill: 'Research' }". The book names the control "Deep research" and the chip as the same name, so the menu row, the chip and the remove title (fe:clavia/chat/Composer.tsx "title={TOOL_LABEL[k].menu}") can read different words from the book's row. |
| screen.composer.pill-remove | Its title takes the chip's label from the shared TOOL_LABEL table (fe:clavia/chat/Composer.tsx "aria-label={`Remove ${TOOL_LABEL[k].menu}`}") while the chip itself reads TOOL_LABEL[k].pill, so the chip's words and the remove control's words differ ("Research" against "Deep Research"). |
| screen.composer.upload-file | The book names the first add-menu item "Upload file"; the code draws "Add photos & files" and "Upload folder" in the same menu from inline words (fe:clavia/chat/Composer.tsx "row('attach', 'Add photos & files'"), so it may differ from the book's row, in a state where the upload is a stub. |

---
finder: code
slice: slice.repository-row-menu-keys
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | PopMenu is shared by 16 screens (chat, history, intake, playbooks, projects, repository). | An arrow key taken by the menu could steal one a screen needs, such as a caret move in a text box that opened a menu. | fe:clavia/chat/PopMenu.tsx "export default function PopMenu({" | closed: the keys act only while the focus is on the opener or inside the menu; every opener found is a button (grep of `<PopMenu`); a test proves an arrow with the focus elsewhere does nothing |
| code.2 | The menu is drawn in a portal at the end of the page, and its items unmount on close. | A close from inside the menu would drop the focus on the page body. | fe:clavia/chat/PopMenu.tsx "return createPortal(" | closed: Escape from inside the menu calls `anchor.focus()`; checked in the browser (focus back on the row's ⋯) |
| code.3 | React events from a portal bubble to the row, whose Enter opens the document. | Enter on a menu item could also open the row. | fe:clavia/repository/RepositoryListScreen.tsx "if (e.key === 'Enter' && e.target === e.currentTarget) onOpen(r)" | closed: the row acts only when the row itself has the focus; Enter on View details opened that one document's page once |

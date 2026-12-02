---
finder: code
slice: slice.repository-end-date-menu-keys
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | usePopover is shared by 8 menus (WaysMenu, ChoiceMenu, AddMenu, PeopleMenu, FilterPop, ListFrom, Popover, TextMenu) across intake, repository and playbooks. | An arrow key taken from the opener could steal one a screen needs, such as a caret move in a text box that opened a list. | fe:clavia/shared/Menus.tsx "function usePopover(" | closed: the opener's arrows act only when the opener is a button and has the focus, and nothing else took the key; a test proves arrows in a text box stay its own |
| code.2 | The End date card holds a calendar whose days move with the arrow keys. | A card-wide arrow handler could fight the day grid's own. | fe:clavia/repository/RepositoryListScreen.tsx "const arrows = (e: React.KeyboardEvent<HTMLDivElement>) => {" | closed: Popover's arrows act only while a row has the focus; checked in the browser: Right and Down moved 28 Nov to 29 Nov to 6 Dec |
| code.3 | The card is drawn in a portal and unmounts on close. | A close from inside would drop the focus on the page body. | fe:clavia/shared/Menus.tsx "return createPortal(" | closed: Escape from inside calls `anchor.focus()`; checked on End date, Source, Group and Intake's Status and Assigned to |

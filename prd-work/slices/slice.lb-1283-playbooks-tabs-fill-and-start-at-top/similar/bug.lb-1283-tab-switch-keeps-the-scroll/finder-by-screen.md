---
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
bug: bug.lb-1283-tab-switch-keeps-the-scroll
finder: lb-1283-finder-by-screen
angle: by screen
kind_of_miss: a tab, view or filter narrows a list to other rows, and the book never says what the chosen control looks like or where the list stands after it is pressed.
---

# Places the same miss may hide, read by screen

| place | why it may be the same miss |
|---|---|
| screen.templates-list | The Templates list's screens rows name its status view, its filters and its table and carry no row for a tab at all, though the code draws four from the shared list: fe:clavia/templates/TemplatesListScreen.tsx "tabs={tabs}". A control the person presses with no rows saying what it looks like or where the list lands. |
| screen.intake-list | The Intake list's screen rows carry Clear filters and a column sort, and no row says what the chosen view or sort button looks like, nor where the list stands after either is pressed. |
| screen.repository-list | The Repository list's rows name Group By and its chips; nothing says the chosen chip's look or where the list stands after a group, a chip or the search narrows it. |
| screen.playbooks-list-screen.tab-yours | The chosen-tab row itself: "Yours, with its count", the tabs above the table, and nothing about the chosen look. |
| screen.playbooks-list-screen.tab-shared | Same hole on the other owner tab. |
| screen.playbooks-list-screen.status-filter | The status filter narrows the same list; the row says the button reads the chosen view and never where the list stands after the pick. |
| screen.playbooks-list-screen.search | The search box narrows the same list: "narrows the table by name, owner and description, in the browser", and nothing says where the list stands once its rows are narrower — the same unwritten place as a tab switch. |

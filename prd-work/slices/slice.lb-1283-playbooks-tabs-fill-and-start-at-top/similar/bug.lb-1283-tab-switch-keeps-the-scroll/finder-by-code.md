---
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
bug: bug.lb-1283-tab-switch-keeps-the-scroll
finder: lb-1283-finder-by-code
angle: by code
kind_of_miss: a tab, view or filter narrows a list to other rows, and the book never says what the chosen control looks like or where the list stands after it is pressed.
---

# Places the same miss may hide, read from the code

| place | why it may be the same miss |
|---|---|
| feat.templates-list.scope.layout | The Templates list draws the same shared tabs (Agreements, Addenda, Order Forms, Letters) and the same shared card: fe:clavia/templates/TemplatesListScreen.tsx "tabs={tabs}". No onTabChange is passed and the shared list keeps its own key, so no handler exists that could take the page's scroller to the top, and the feature row writes the toolbar, the filters and the table and never where the list stands after a tab is pressed. |
| feat.intake-list.scope.paging | The Intake list narrows to other rows on a sort as well as a view: fe:clavia/intake/IntakeListScreen.tsx "const setSort = (s: RequestSort) => setParams((p) => writeListSort(p, s))" moves the address and nothing else, and the feature row says "A new view, filter or search starts again at the top" and never names the sort. Its own rule legal-request.r.the-intake-list-loads-in-three-reads does name Clear filters and the address, so the sort is the one narrowing change the book leaves. |
| screen.settings.tab | A chosen tab's look is written loosely: the cell says "the open tab is marked" for the side list, and the code marks it with a class: fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}". The same looseness as the Playbooks tabs, though this control is a side list and not a list's narrowing control. |
| screen.deployments.channel-tab | The cell says "the open channel is marked" and nothing more: prd/screens/part-9-settings.md "the open channel is marked". Same looseness. |
| screen.intake-list.column-sort | The Intake list's column headings sort the rows and the cell says "sorts the table in the browser"; where the list then stands is unwritten, as here. |
| screen.playbooks-list-screen.sort | The Playbooks list's own column headings narrow it the same way: the cell says "sorts the table in the browser; it starts on Last updated, newest first" and never where the table stands after a press. |

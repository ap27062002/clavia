---
finder: code
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The page's scroller is the Shell's section with class `view`, outside the screen, and the Playbooks page owns no ref to reach it. | `closest('.view')` needs an element inside the screen tree; the page had no ref on its root, and the shared `ListPage` drew the root itself. The fix adds an optional `rootRef` to `ListPage` and passes one, rather than reaching for `document` (which a second list on the page, or the artifact panel, could match first). | fe:clavia/Shell.tsx "<section className=\"view\">" · fe:clavia/intake/IntakeListScreen.tsx "rootRef.current?.closest('.view')?.scrollTo({ top: 0 })" | closed: `ListPage` takes an optional `rootRef` and the page passes one; the scroll runs on the page's own root as the Intake list's does |
| code.2 | The chosen tab's look is CSS, not markup: the shared list still computes the sliding bar and draws `.pb-tab-bar`, and the list's own look hides it. | Reading the component alone says a line slides under the tab; only `clavia.css` says it is `display: none` and the chosen tab takes `background: var(--bg-sunk)`. The book's sentence has to say the pill and no line, and the stale comments claiming a sliding line had to go with it or the next reader believes the wrong one. | fe:clavia/clavia.css ".pb-tab-bar { display: none; }" · fe:clavia/clavia.css ".pb-tab[aria-selected=\"true\"] { background: var(--bg-sunk);" | closed: the shape is stated as a pill with no line and the stale comments on the shared component are gone |
| code.3 | Other lists draw their tabs from the same shared component, so the shape is shared and the behaviour is not. | The Templates, Contracts and Projects lists pass `tabs` and no `onTabChange`, so the shared list keeps its own key; the Playbooks page is the only one with a handler. Changing `ListPage`'s tab behaviour to scroll would change every list at once, which this ticket does not ask for. | fe:clavia/templates/TemplatesListScreen.tsx "tabs={tabs}" · fe:clavia/shared/ListPage.tsx "const setTab = (key: string) => (onTabChange ? onTabChange(key) : setOwnTab(key))" | open, not blocking: the other lists keep today's behaviour and are another ticket (today.md o.02) |

---
finder: code
slice: slice.repository-list-loading-is-loading-only
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `FilterPop` (`Menus.tsx`) is shared by `RepositoryListScreen.tsx` and `IntakeListScreen.tsx` | the fix must not change what either caller's options list draws when there is no note; only the note's own wrapper changes | fe:clavia/intake/IntakeListScreen.tsx "note={(key === 'assignees' \|\| key === 'submitters') && people.loading ? 'Loading people…' : undefined}" |
| code.2 | the "Nothing matches" text is CSS-only, a `::after` pseudo-element keyed on `.mx-fpop-secs` having no `.mx-fpop-sec` descendant — there is no component code path that "shows" it, so the fix has to change the DOM shape under a note, not add a conditional | fe:clavia/clavia.css ".mx-fpop-secs:not(:has(.mx-fpop-sec))::after { content: 'Nothing matches'; ...}" |
| code.3 | `EndDateMenu`'s calendar view (`view === 'calendar'`) must keep working unchanged; only the `view === 'list'` branch gets a loading/non-loading split | fe:clavia/repository/RepositoryListScreen.tsx "const [view, setView] = useState<'list' \| 'calendar'>('list')" |

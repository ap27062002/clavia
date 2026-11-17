---
finder: code
slice: slice.repository-list-group-header-pinned
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the header must pin exactly under the column titles, whose height the page does not know ahead | the list's fit pass already measures the page title and the bar for the column titles' own sticky offset (--stk2); it now also adds the column titles' height as --stk3, so the header sits on their bottom edge | fe:clavia/shared/ListPage.tsx "where a list's group header pins (LB-909)" |
| code.2 | the next header must replace the pinned one, not stack under it | each header and its rows are siblings in one table body, so every header sticks for the whole body and a later header paints over an earlier one at the same place | fe:clavia/repository/repository.css "a later header paints over an earlier one" |
| code.3 | a table that scrolls sideways is its own scroll box, where a pinned header would stick to the table, not the page | the header is left unpinned then, as the column titles already are (LB-358) | fe:clavia/repository/repository.css "Not while the table scrolls sideways in its own box" |

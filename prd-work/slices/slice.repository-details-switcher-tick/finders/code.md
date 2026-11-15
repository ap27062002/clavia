---
finder: code
slice: slice.repository-details-switcher-tick
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the row was a column (name over sub line), so a tick at its end needed the two lines wrapped | the text sits in its own flex column that truncates at the popover's edge, and the tick sits after it, so a long name never pushes the tick out | fe:clavia/repository/RepositoryDocumentPage.tsx "just a tick mark at the end of selected document would suffice" |
| code.2 | picking the open row must still only close the switcher | the click handler is unchanged: it opens another document only when the row is not the open one | fe:clavia/repository/RepositoryDocumentPage.tsx "just a tick mark at the end of selected document would suffice" |

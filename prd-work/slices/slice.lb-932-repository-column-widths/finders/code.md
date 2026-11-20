---
finder: code
slice: slice.lb-932-repository-column-widths
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | A switch from one grouping to another (Type to Counterparty) shows the held groups with the new columns while the table is still fitted for the old ones | Type and Counterparty grouping both hide one column, so the two sets have the same count but different columns; copying the old tracks would put each heading over the wrong cells. The held groups copy the tracks only when the grouping is the same, and otherwise keep the plain `--pb-cols` start | fe:clavia/repository/RepositoryListScreen.tsx "const heldFits = keepGroups && heldGroup === group" |
| code.2 | The ResizeObserver change is in the shared hook, so it reaches every ListPage list | before, any width change refit, including 0 (hidden) and back; now a table shown again at the width it was last fitted at keeps its columns. A list whose rows change while hidden would keep the old fit; no ListPage list hides its table while its rows change, and a real resize still refits | fe:clavia/shared/ListPage.tsx "if (now === 0 \|\| now === width) return" |

Checked and no row: a value longer than the first rows held is cut with an ellipsis by the cells' existing CSS, as Intake already does. A window resize still refits (1280 to 1500px checked in the browser). Scroll loads (25 to 50 rows) keep the widths. The fit's requestAnimationFrame is cancelled and the observer disconnected on every deps change, and each effect run starts with width -1, so a fit that bailed while hidden runs when the table first shows.

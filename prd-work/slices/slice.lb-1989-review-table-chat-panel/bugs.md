---
id: bugs.lb-1989-review-table-chat-panel
slice: slice.lb-1989-review-table-chat-panel
---

# Bugs found during slice.lb-1989-review-table-chat-panel

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-beside-table-is-absent | S1 | The app has no chat column beside a review table: the table route at /review-tables/:tableId draws a back link, the table's name and a document count, where the book names the chat on the left of the table, its ask box, its answers with cited cells, its suggestions and its reading row, and this ticket builds them | fe:clavia/reviewTables/ReviewTablePage.tsx "const { tableId = '' } = useParams()" | code | book is right: legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names the chat column,
its answers, its suggestions and its reading row. Grepped `app/src` for the other places a Review Tables screen
is named and not built (`LB-1988`, `LB-1989`, `LB-1990`, `LB-1991`, `opens with LB-`): the list's row Open and
Edit with Chat (`ReviewTablesListScreen.tsx`) and its Delete item name LB-1988, and this ticket's own placeholder
is the table page. Each is the later tickets' entry point, not a brother of this miss.

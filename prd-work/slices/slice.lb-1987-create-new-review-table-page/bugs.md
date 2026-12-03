---
id: bugs.lb-1987-create-new-review-table-page
slice: slice.lb-1987-create-new-review-table-page
---

# Bugs found during slice.lb-1987-create-new-review-table-page

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.create-review-page-is-absent | S1 | The app has no Create New Review Table page: no route, no back link, no heading, no ask box, no chips and no + menu, where the book names the page and its ten controls and this ticket builds them; the list's own New review table menu answers with a toast that the page comes with LB-1987 | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "Start from a template opens the Create page with LB-1987." | code | book is right: screen.review-create-page | chg.2026-12-02.lb-1987-create-review-page (the rows keep their text; the code follows them) | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names the page and its
controls. Grepped `app/src` for other places a Review Tables screen is named and not built
(`LB-1988`, `LB-1989`, `LB-1990`, `LB-1991`, `opens with LB-`): the list's row Open and Edit with Chat
(`ReviewTablesListScreen.tsx:497`, `:529`) and its Delete item (`:543`) name LB-1988, and this ticket's own
toast named LB-1987. Those are the later tickets' entries, not a brother of this miss: each is a screen another
ticket of LB-1985 owns, and each keeps its menu item with the book's words.

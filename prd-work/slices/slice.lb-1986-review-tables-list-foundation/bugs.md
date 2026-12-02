---
id: bugs.lb-1986-review-tables-list-foundation
slice: slice.lb-1986-review-tables-list-foundation
---

# Bugs found during slice.lb-1986-review-tables-list-foundation

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.review-tables-list-is-absent | S1 | The app has no Review Tables surface at all: no rail item after the Repository, no /review-tables route and no list page, where the book names the rail item, the page and its controls and the ticket builds them | fe:clavia/railNav.ts "{ to: '/projects', label: 'Projects', icon: 'projects' }," | code | book is right: feat.review-tables-list.scope.menu-item | chg.2026-12-02.lb-1986-review-tables-list (only the column order and Start in chat's second line, where the book differed from the prototype) | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names the rail item,
the page and its controls. Grepped `app/src` for other places that would show or hide a Legal-only section
(`inLegalOnlySection`, `LegalOnly`): the Repository is the only one, and the new item joins the same list, so
there is no brother.

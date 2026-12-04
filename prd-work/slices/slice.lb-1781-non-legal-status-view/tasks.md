---
id: tasks.lb-1781-non-legal-status-view
kind: tasks
slice: slice.lb-1781-non-legal-status-view
change: chg.2026-12-02.lb-1781-non-legal-status-view
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1781-non-legal-status-view

`start.py` counted 1 row to cover and 3 proofs; `weigh.py` stops with `feature 'feat.<name>': depth not in
features.md`, because this slice's row is an always-true rule of the legal-template thing rather than an action on a
feature page (the same stop the merged slice.lb-1711-extract-context-hint meets). The tasks below are cut by hand in
the shape of that slice's `tasks.md`. Vinay Khatri's four answers on 2026-12-02 added Q2 (the toolbar
icon buttons' padding) and Q3 (the fall back to All Status), so their rows are tasks 4 to 6.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/clavia/templates/list/listModel.ts`: `viewChoices(legal, counts)` returns All Status first, then the statuses in order, a Legal person getting all three and everyone else Published plus Draft or Archived only while the server's count for that row is above 0 | UI | legal-template.r.the-status-view-counts | proof.list-status-view-counts-and-all-status (its screen part reads the menu); proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were (the Non-legal menu's counts) | this PR |
| task.2 | `app/src/clavia/templates/list/TemplatesListScreen.tsx`: the open status menu builds its rows from `viewChoices(list.me?.legal, counts)`, keeping each row's mark, its server count and the button's words | UI | screen.templates-list.status-option | proof.list-status-view-counts-and-all-status | this PR |
| task.3 | `app/src/clavia/templates/list/statusViewMenu.dom.test.ts`: four dom tests — a Non-legal person with nothing shared reads All Status and Published only; a shared draft puts the Draft row back at its count with no Archived row; a Legal person reads all four with their marks and counts; a pick leaves the button reading it with All Status the default | test | legal-template.r.the-status-view-counts, screen.templates-list.status-option | the three proof rows above (the part a browser check needs is their `screen:` step; the dev-loop test agent re-checks the control's words) | this PR |

| task.4 | `app/src/clavia/templates/list/templatesList.css`: the toolbar's icon buttons — Search templates, Group By, Columns and the row ⋯ — take the prototype's 1px 6px padding (Q2, option 1) | UI | screen.templates-list.status-option | proof.list-the-toolbars-icon-buttons-take-the-prototypes-padding; proof.list-the-status-menu-search-box-is-named-search-status (its aria-label check names the search box's accessible name) | this PR |
| task.5 | `app/src/clavia/templates/list/TemplatesListScreen.tsx`: a person left on a view whose row is no longer offered falls back to All Status, once the may-see read has answered (Q3, option 1); while it has not answered, every row stays (Q4) | UI | legal-template.r.the-status-view-counts, screen.templates-list.status-option | proof.list-a-view-whose-row-is-gone-falls-back-to-all-status; proof.list-the-status-view-before-the-first-read-answers-and-after-a-failed-one | this PR |
| task.6 | `app/src/clavia/templates/list/statusViewMenu.dom.test.ts`: two more dom tests — a Non-legal person on `?view=draft` when no draft is shared reads All Status and no Draft row; a Legal person there keeps the view the address names | test | legal-template.r.the-status-view-counts | proof.list-a-view-whose-row-is-gone-falls-back-to-all-status (its screen step), proof.list-the-status-view-before-the-first-read-answers-and-after-a-failed-one | this PR |

Notes: the Status cell's own change menu and the Details Status row are not tasks — the ticket's parent request's
"yes raise" is a separate ticket from the same request, marked `out` by decide. No build item is an object,
automation, AI agent or page on the tenant, so section 2 of `start.py`'s template is empty and the change is one
code app.

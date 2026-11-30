# Findings: part-10-review-tables

- **code** f.review-tables-no-code · No backend object, automation or screen does Review tables: the inventory of 2026-11-30 has no thing, action or control about it, so every action page of part-10 is `ours: no-code-yet` and every feat.review-table* row waits on a build.
- **book** f.review-tables-prototype-not-in-the-book-branch · `proto:` quotes cannot resolve: the prototype folder for Review tables (`prototype/review-tables/`, `prototype/src/review-tables.js`) is on another branch and missing in this worktree, so screen words are quoted from the request only until it is merged.
- **book** f.rail-row-leaves-out-the-repository · `screen.rail` on screens/part-1-chat.md listed New Chat, Playbooks, Templates and Intake and left out the Repository, which part-6 says is a rail item after Intake; feat.review-tables-list.scope.menu-item puts Review Tables after the Repository (rt-crosspart fixes the row, plan §10 row 1).
- **book** f.review-tables-menu-item-needs-an-area · product-book.json `area_by_part` had no part-10, so tickets for part-10 had no Atlas Area (coordinator, plan §10 row 24).

# rt-screens-writer (Review tables run, wave 3, 2026-11-30)

Wrote `prd/screens/part-10-review-tables.md` (new), from the request only: every `where` starts `ours:`,
every source is a `pm:request-2026-11-30-review-tables.md` quote (one line each, no `"`, no ` · `), no `proto:`.
No screen text rows here (screens pages hold none); the writers' `.t.` rows keep `match: n/a: no code yet`.

## Counts
- 29 screens (plan §5.1, exactly).
- 306 controls: every id of plan §16.1 for this page (209 with the screens), every id of §5.1, and every
  `screen.review-*` id cited on part-10 pages and conventions/review-*.md (script-checked: 0 missing).
- 268 screen-case rows: the 8 asked of every screen, the 4 piece cases on the three screens that load in
  pieces (list, table, document view), and new kinds where a screen has more to say (empty-status,
  empty-filters, empty-search, deleted-link, no-access, archived, changed-while-open, nothing-matches,
  review-with-no-rows, read-only, draft-kept, history-order, who-opens, queue, stopped, waiting,
  export-rows, undo-time).

## Ids added beyond plan §5.1 (for the change note)
- `screen.review-cell-card.verified` → legal-review-answer.unverify; `.flagged` → legal-review-answer.remove-flag;
  `screen.review-document-view.entry-verified` → .unverify; `.entry-flagged` → .remove-flag (rt-answer-writer's
  pressed-state ids, so K12 tells the actions apart).
- `screen.review-toast.open` → legal-review-chat.open-a-table: Open on the message `<table> is ready.`.

## Choices made (reviewer, please check)
- `screen.review-create-page.send`: `legal-review-chat.send-from-the-create-page, legal-review-table.start-from-a-template or legal-review-row.add` (coordinator's ruling; row-writer kept row.add in its started_from).
- `screen.review-toast.undo` names the 26 acts with Undo (one `or` list): answer verify, unverify, edit,
  choose-an-answer, restore, verify-all, change-from-chat, reread, accept-rerun; row remove, remove-from-chat,
  assign, assign-from-chat, unassign; column remove, add-first-columns, add-from-chat, change-from-chat; view
  hide-column, change-from-chat; comment resolve, reopen, delete; table archive, rename; template create. It is
  in no action's `started_from` (K12).
- `screen.review-column-menu.remove` and `screen.review-column-card.close` name legal-review-column.discard-preview
  (their `started_from`); the words cell says that on a column not in preview Remove opens the dialog first.
- `screen.review-column-card.name` names legal-review-column.rename (column-writer's start).
- `screen.review-repository-picker.add` names legal-review-row.add; the where cell says that from New Review
  Table it makes the Create page chip and the add runs on Send.
- `screen.review-assign-menu.person` names legal-review-row.assign; a person without Review opens the Give Review
  ask first (its confirm is the other start).
- Speed rows name the feature's `q.feat-<slug>-load-and-cost` (front-pages' pattern) until targets exist.
- Words that hold `e.g.` in the request are written `for example` in the words cells: K03 reads `e.g` as an id.
- The chat-reply buttons rt-chat-writer listed (Start review, Review your N, Show all N, Go to the column, a cell
  chip, a clause link, a document name or value in the dates table) get no part-10 id: the page says they are
  part 1's reply parts (conv.review-table-chat.r.the-chats-own-parts-are-part-1s). Open on `<table> is ready.` got
  `screen.review-toast.open`.

## Ids I could not define
None. Part-1's `screen.composer.*`, `screen.question-card.*`, `screen.bot-turn.*` are cited, not defined here.

## Requests to other owners
| to | request |
|---|---|
| rt-crosspart | `screen.question-card.option` (part-1) action cell should add the part-10 actions started from it: legal-review-table.start-from-a-search, legal-review-row.add-from-chat, .remove-from-chat, .assign-from-chat, legal-review-view.change-from-chat, legal-review-column.add-first-columns, .change-from-chat, legal-review-answer.change-from-chat, legal-review-chat.answer-which-ones, .open-a-table, legal-review-reading.rerun-after-an-instruction. `screen.question-card.next` adds legal-review-column.offer-from-a-question. `screen.composer.send` may add the part-10 chat starts (K13 is met by their started_from). `screen.bot-turn.artifact-card` adds legal-review-chat.open-a-table (§10 row 6). `canvas.set-width`'s started_from adds `screen.review-table.divider` (§10 row 5; R35 reports canvas.set-width now, as the divider names it). |
| rt-reading-writer | `legal-review-reading.start.t.table-is-ready` names `screen.review-toast.undo` as its screen; point it at `screen.review-toast.open` (the message has Open, not Undo). |
| rt-chat-writer | optional: add `screen.review-toast.open` to legal-review-chat.open-a-table's `started_from` (its control row already names the action). |
| rt-front-pages | the speed rows name q.feat-review-table-share-and-export-load-and-cost and q.feat-review-table-templates-load-and-cost too (with the 15 others); when the goals page has targets for the list, the table and the document view, tell the integrator so the speed rows can name them. |
| integrator | the 5 ids above go in the change note's `added`; run build.py so the generated "What happens when you press it" block is made. |

## Check state
`check.py prd --changed prd/screens/part-10-review-tables.md`: no line names this page. K13, K14, K44 (screen
ids), K72, K83, K87, K89, K90, K92, K95, K104, K107, K24 and K42 are clear on it. What still blocks is other
owners' (K03/K44 actor.folder-watcher and feature scope rows, K42 on feature pages, K54 canvas ripple rows, K68,
K78, J3/J4/J9 journeys).

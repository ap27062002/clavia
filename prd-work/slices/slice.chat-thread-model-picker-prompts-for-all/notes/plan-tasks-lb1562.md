# Notes: plan-tasks-lb1562

## Rows sent back to decide-cases (not added by the planner)

1. **Dropbox recent reads one page.** `LB | Cloud List Files | Dropbox | Inner` answers `recent` from the first page
   of a recursive root listing, sorted by modified time (be:docs/features/chat-input/automations/cloud-list-files-dropbox-inner.ts
   "Recent: one page of the whole Dropbox (newest picked in Normalise)"). In a large Dropbox the newest files can sit past
   that page, so the submenu may not show "the 3 files of that account changed most recently"
   (chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse). limits.md did not list it because no
   book page cites this file. Ask for a read-cap case row on chat-thread.attach-context for the recent read.
2. **LB | Prompt Share is not named by the server check.** chat-thread.use-the-prompt-library.k.server-check and
   r.every-signed-in-person-has-the-library name list, save, pin, delete and the offer, but not share; the gate change
   also reached LB | Prompt Share (018671ce5). r.a-shared-copy-replaces-the-house-prompt-for-its-readers covers the
   sharer, so the plan holds, but the k row should name share too.
(Checked and not a row: the Dropbox inner's ops carry a design-time connection id, but the parent passes the caller's own
connection, be:docs/features/chat-input/automations/cloud-list-files.ts "dropbox: checkTheConnectionAnd.result.connectionId".)

## Why P06 still blocks

The six LB | Prompt automations, LB | Cloud List Files and its Dropbox inner run on QA (ids in
backend/docs/features/chat-input/ledger-library.json and ledger-cloud.json), but backend/entities/WORKFLOW_DEFINITION holds
no export of them, so prd-work/inventory.json has no entry and P06 refuses their ids. The brief forbids sync_items.py and
the Headless CLI in this worktree, and writing "new" would be false (they exist), so the ids stay as they are. Fix: export
the eight automations into backend/entities/ from the main checkout, run write-prd's code reader, run check.py again.

## Skill problem to file (not filed: the brief limits edits to this slice folder)

- plan-tasks P06: an automation whose source lives only in backend/docs (a TypeScript automation and a ledger) and not in
  backend/entities can never pass, though it runs on the tenant; the card's only ways out are a tenant sync or a false
  "new". Smallest fix: let P06 accept an automation id found in a ledger file the source path sits beside, or tell the
  planner to report it as owed export.

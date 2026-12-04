# rt-planner-s2 notes: slice.legal-review-chat-answer-dates-and-order-edge

## Rows I think are missing (back to decide-cases; not added here)
- hard-parts hp.preview-column-fallback (status kept, "becomes: proof"): with no column, sort or condition asked, the v6 fallback
  `cols.find { it.preview != true && it.deleted != true }` reads `preview`, a field the column read does not load, so the link can
  name a preview column read for only a few rows. cases.md section 7 has no row for it (light slice, no hard-part judge). It may be
  a code error in v6, not only a missing row.
- hard-parts hp.which-column-of-several (kept, "becomes: proof"): with several asked columns every name opens at the first asked
  column; cases.md has no row saying which column wins. The agreed proof covers one asked column per reply only.

## Checks I could not pass honestly
- P06 (3 blocking): prd-work/inventory.json has no entry for automation 6b11a0c052d0f03f2988afd0, and the two AI agent items
  (skill e_6b11a29c0b62907895780251, agent e_6b113846592ad16c7bbb8757) have no saved <id>_<version>.json in the backend copy; their
  exports are be:docs/features/review-tables/. The ids are the real QA ids from the ledgers. Fix: a sync from a checkout where the
  Headless CLI may write (not this worktree), then re-run write-prd's code reader.
- P15: tasks-review.md needs a fresh size checker (not run by the planner).

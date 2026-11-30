# Split of legal-review-table.archive: not done (2026-11-30)

Check R39 lists legal-review-table.archive with 11 main rules (12 in all, one edge rule
only-an-active-table-is-archived); one ticket may reach 10 (levels.TICKET_RULES_CAP). R39 is a report, not a
blocking check. The split step asks for one action per trigger. This action has no honest split, so the book
is not changed. A person decides.

## Why there is no seam

1. **One trigger.** started_from is only screen.review-tables-list.row-archive; started_by is empty.
2. **One feature row and one step.** feat.review-table-lifecycle.scope.archive is the only scope row for it, and
   feat.review-table-lifecycle.step.archive is its only step. Restore (scope.restore, both its controls) is already
   its own action, legal-review-table.restore.
3. **No second control on it.** screen.review-table.archived-note shows text (t.archived-note); it starts nothing.
   Its Restore button (screen.review-table.archived-restore) belongs to legal-review-table.restore. The link and
   chat line "This review table is archived." is legal-review-chat.open-a-table.t.archived.
4. **The only line inside the rules is act vs. state.** Six rules are what the press does (owner-and-legal-admins-only,
   list-row-owner-legal-admins-only, leaves-everyone-elses-list, stops-watching-folders,
   keeps-answers-comments-history-sharing, only-an-active-table-is-archived). Six are "while Archived" state rules
   (archived-table, read-only-owner-legal-admins-only, read-only-and-only-owner-and-admins-see-it,
   leaves-everyone-else-list-link-place, can-still-exported-owner-legal-admins, chat-stays-asked-change-anything-clavia).
   A state is not a trigger, and the book has no feature row or kind for "an archived table". A split-off action
   would have no trigger (verb domain) and no journey of its own: every journey step that cites these rules runs
   legal-review-table.archive itself (journeys.md: Roger's step 20, Grace's steps 18 and 21, Matt's steps 7, 22 and
   26), and the comment journey's step 19 is a legal-review-comment.delete step. J9 would block the new action
   unless a journey step were reworded or added, which the split may not do.

11 against a cap of 10 is a small overshoot. A contrived split would add a page, a verb row and case rows with
no new behaviour.

## Choices for a person

- **Accept 11.** Leave the page as it is; the ticket for it carries 11 main rules.
- **Raise the cap** (levels.TICKET_RULES_CAP in unify-apps/product-book, not here) if 11 fits one Headless plan.
- **Decide a seam.** For example, move the six "while Archived" rules to the thing page as table-wide rules
  (legal-review-table.r.*, next to is-read-only and may-see) or mark one of them `level: edge`. Either changes
  rule ids or levels, so a person picks it first.

# Split of legal-review-table.share: not done (2026-11-30)

Check R39 lists legal-review-table.share with 11 main rules; one ticket may reach 10 (levels.TICKET_RULES_CAP).
R39 is a report, not a blocking check. The split step asks for one action per trigger. This action has no
honest split, so the book is not changed. A person decides.

## Why the two kinds of trigger are not a seam

1. **The side-effect triggers own no rule on this page.** started_from is only screen.review-share-box.done.
   started_by is legal-review-comment.add, legal-review-row.assign and legal-review-row.assign-from-chat. What
   those starts do (ask "Share with <name>?" and give View; ask "Give Review and assign" and give Review; give
   Review from the chat card) is written on their own pages:
   legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, the give-Review rule on
   legal-review-row.assign, and the Assign rule on legal-review-row.assign-from-chat. Each names
   legal-review-table.share as the step that gives the role. None of the 11 rules here is theirs alone.
2. **The rules that a side-effect share uses are the shared ones.** who-shares, only-legal-people-legal-teams-can
   and people-with-access-and-their-roles hold for every share, whoever starts it. The other eight are about the
   box and Done: add-people-teams-role-new-people, while-typing-legal-people-teams-whose, picked-people-become-chips,
   general-access, done-saves-people-roles-and-general-access, removing-person-takes-table-off-list,
   removing-a-review-person-unassigns-their-rows and copy-link-says-the-setting-chosen-in-the-box. A "share as a
   side effect" action would hold no rule of its own, or copies of the three shared rules, which the split may
   not do.
3. **Journeys run both forms as this one action.** journeys.md steps on legal-review-table.share: Grace's step 15
   (Done, Lee with View), Matt's step 6 (Done, Grace as Edit), Grace's step 16 (Done, Matt and Dana), Grace's
   step 26 (started by Give Review; cites people-with-access-and-their-roles), the chat card's step 15 (started by
   the card; cites the same rule) and Grace's step 18 (Done, removes Priya). The two side-effect steps cite only a
   shared rule, so a split-off action would be run by a journey that checks a rule it does not own.
4. **The feature scope rows are not triggers either.** feat.review-table-share-and-export has share-tab,
   general-access, after-done and copy-link, but all except copy-link are saved by the one Done. Copy link is
   already declared no action: feat.review-table-share-and-export.step.copy-link says "n/a: it copies the address
   and writes nothing", and screen.review-share-box.copy-link is `no action`. Making it an action would change the
   feature and screen pages and needs a journey step that no journey has, so J9 would block it.

11 against a cap of 10 is a small overshoot. A contrived split would add a page and case rows with no new
behaviour.

## Choices for a person

- **Accept 11.** Leave the page as it is; its ticket carries 11 main rules.
- **Raise the cap** (levels.TICKET_RULES_CAP in unify-apps/product-book, not here) if 11 fits one plan.
- **Decide a seam.** For example: move copy-link-says-the-setting-chosen-in-the-box to the Share box screen page
  (it writes nothing; its control is `no action`), or mark while-typing-legal-people-teams-whose or
  picked-people-become-chips `level: edge` or move them to the screen page, since they are box behaviour before
  anything is saved. Each changes rule ids or levels, so a person picks it first.

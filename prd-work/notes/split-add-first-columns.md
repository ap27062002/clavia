# Split of legal-review-column.add-first-columns (2026-11-30)

Change note: prd/changes/open/chg.2026-11-30.split-add-first-columns.md. Things a reviewer should look at:

1. **Split line.** By trigger alone, the three table starts (started_by) share all rules, and the question-card
   option (started_from) owns only the pick rules. The page is split along the feature page's own two scope rows
   (feat.review-table-start.scope.first-columns and .first-columns-card), which match those two triggers. The rule
   that opens the table with rows and no columns and shows the card
   (legal-review-column.add-first-columns-from-the-card.r.request-doesnt-say-exactly-find-clavia) is reached by a
   table start, but it sits on the card page because the feature row scopes it there. Same for the card's display
   and suggestion rules, which run before any pick. If a reviewer wants the start-run rules on the request page,
   moving request-doesnt-say back gives 7 and 9 main rules; both stay under 10.
2. **Card page has no started_by.** Naming the three starts in its started_by would need a journey running each
   start then the card back to back (J4). Only one journey reaches the card, and a row.add step sits between.
   Adding journey steps would be new content, so started_by is left empty. Open: should the journeys get those steps?
3. **Request page verb is `domain`.** It has no screen control (started_from is empty), and K12 needs every
   same-verb action on a thing to have its own started_from. It still writes the column fields. Its row in
   legal-review-column's actions table reads "add the first columns the request asks for".
4. **Rows added to the card page**, copied from the old page: 4 ripple rows (same links, same answers) and 13 case
   rows. Its k.time names the-card-asks-again-until-skip-or-3, which offers Undo, because the old time row named
   the Thoughts rule, and that rule moved to the request page.
5. **Mentions that cover both halves** (the topic rows in kinds-review-column-topic, the reading kind, the table
   starts' prose, the Undo toast, the first-columns summary) now name both actions with "or" or a list. Mentions
   that clearly fit one half name only that one.

# rt-integrator notes (Review tables run, 2026-11-30)

## Wave 0: the change note
- Wrote `prd/changes/open/chg.2026-11-30.review-tables-feature.md` from `prd-work/plan-review-tables.md`
  (§A, §1.1, §1.2, §2, §2.2, §2.3, §4.1, §5.1, §5.2, §5.3, §6, §7.2, §7.3, §10, §16.1), in the shape of
  `chg.2026-11-26.templates-feature` (still in `changes/open/`) and the change-note template.
- Counts: 1905 added, 22 changed, 0 removed, 1905 later (every added id; waves 1 to 4 write them).
  Added by kind: 714 rule, 301 control, 197 scope row, 157 kind, 151 screen text, 99 action, 97 field,
  38 question, 29 screen, 19 condition, 18 link, 17 feature page, 16 kinds list, 15 decision, 13 state,
  11 thing, 6 example, 2 conventions page, 2 ripple row, 1 actor, 1 screens page, 1 screen case.
- Shorthand expanded: §2.2 `.f.`/`.s.`/`.c.`/`.l.` cells onto their thing; §5.1 control suffixes onto
  their screen id; §5.3 kind values onto `kind.<list>.<value>` where the plan lists them.
- Added beyond §16.1 because the plan names them elsewhere: `conv.review-reading.r.reads-only-that-file`,
  `conv.review-reading.r.reasoning-says-what-where-and-how`, `conv.review-table-chat.r.thoughts-only-state-what-happened`
  (§4.3), `legal-review-table.start-from-sent-documents.t.files-left-out` (§A Q3).
- Moved from added to changed (already defined): `screen.rail`, `canvas.set-width` (they are in §16.1).
- K85 repoints found by grep for `dec.2026-11-27.the-daily-digest-ships-with-requests-only` on live pages:
  `legal-request.send-daily-digest.r.obligations-coming-up` (its `decision:`), `feat.intake-channels.scope.daily-digest`,
  and the prose of `legal-request.send-daily-digest` and `feat.intake-channels`. No part-9 or actors row cites it,
  though plan §10 row 12 says "part-4, part-9, actors". Listed under changed for rt-crosspart.

## Could not turn into a row (no id in the plan)
- §16.1 lists `kinds-legal-review-answer-type`, `kinds-legal-review-rerun-outcome`, `kinds-legal-review-share-role`,
  `kinds-legal-review-source`, `kinds-review-chat-change`, `kinds-review-column-topic`, `kinds-review-home-message`,
  `kinds-review-table-message`, `kinds-review-thoughts-step` as ids: those are file names. Dropped; the book's
  kinds page id is `kind.<list>` (as `kind.legal-template-editor`), which the note lists.
- Wildcards with no named rows: `legal-review-answer.history.*` (one per `kind.legal-review-answer-event`),
  the rows of `kind.legal-review-filter-condition` (conditions per field kind) and of the kinds lists the plan
  describes by count only beyond §16.1. The writers name them; they join the note from their notes files.
- §10 row 19 glossary words, §10 row 21 targets, §12.2 journeys: no ids fixed in the plan.
- §10 row 11's second half ("check the question card rules say ... Recommended ... add it if not") is
  conditional; no row is listed until rt-crosspart says whether it changes one.
- §10 row 22 README note and §10 row 18 overview main-flow line: no ids (book.* pages, as the Templates note).

## For other owners
- Every writer: an id you add beyond the plan, drop, rename or merge goes in your notes file, so the note follows.
- rt-crosspart: the 22 changed rows are yours except the actors (rt-front-pages, §10 row 20).

## Check
`check.py prd --changed prd/changes/open/chg.2026-11-30.review-tables-feature.md`: exit 0, every block 0.
R34 reports `check-crashed` (a report line, not this note's; R34 reads source quotes against deployed definitions).

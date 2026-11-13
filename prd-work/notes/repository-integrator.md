# repository-integrator notes (run of 2026-11-12)

## Wave 0: the change note

Wrote `prd/changes/open/chg.2026-11-12.repository-part.md`. Nothing else. build.py and check.py
not run yet (wave 4).

- added: 274 ids, every one an id `prd-work/plan-repository.md` fixes by name (§1.1, §1.2, §2,
  §2.2, §4, §4.4, §5.1, §5.2, §5.3, §6, §7.1, §7.2, §7.3, §10 request 4). None of them is defined
  in the book today, so K65 reads the note as not started.
- changed: 3 ids, all defined today: `screen.rail` (plan §10 request 1), `actor.requester` and
  `actor.link-guesser` (plan §6: front-pages adds one sentence to each).
- removed: [] (plan §10 request 10).
- The change block was parsed with the book's own `md.fenced`, `md.as_list` and
  `parse.shape_of_page`: no shape fault, one block, every id matches the id grammar.

## What every writer must know (K65)

From the moment the first added id lands (wave 1's thing pages), K65 blocks until **every** added
id is defined. So:
- A writer who renames or drops a plan id must say so in their notes file. The integrator then
  takes it out of the note's `added`, or adds the new id. Never leave the note naming an id no page
  defines.
- Ids a writer adds beyond the plan do not break K65. They are not listed in the note.

## Relays this note depends on (sent after their wave)

| id in the note | owner of its page | when |
|---|---|---|
| screen.rail (changed) | part-1, chat-screens-writer | after wave 3 |
| actor.requester, actor.link-guesser (changed) | repository-front-pages | wave 3 |
| legal-template.update~legal-repository-document.l.type (added) | part-3, templates owner | after wave 2; answer keep |

## Ids the plan left unclear

1. `q.feat-repository-add-load-and-cost`: plan §1.1 says front-pages writes "one main question
   each" for load and cost and names only this one. It is in `added`. The other three feature
   pages' questions are not named, so they are not listed. It is also outside the plan's count of
   41 question blocks (§11).
2. `book.screens-part-6-vault` and `kind.legal-repository-source`: the plan names the files and
   the kind values, not the page ids. Both follow the book's pattern (`book.screens-part-<n>-...`,
   `kind.<list>`).
3. The 5 ripple rows in `added`: the erase's three are named in §4.4. The delete's two
   (`legal-repository-document.delete~legal-repository-field.l.document`, `~legal-repository-import.l.document`)
   are named only through `dec.2026-11-12.a-deleted-document-is-gone-for-good`'s `changes` (§7.3) and K54.
4. `legal-repository-import.l.started-by`: §2.2 fixes the id but says "n/a: a platform user". If
   the thing writer finds a link row to no record has no place, it leaves; tell the integrator.
5. `q.legal-repository-route-and-rail-place` and `q.legal-repository-no-ask-clavia` do not start
   with a thing id (SKILL.md shared id rule 6). Kept as the plan writes them.
6. Not listed, because the plan fixes no id: screen cases, writers' own rules and examples,
   glossary words, journeys, the rule on legal-repository-field/00-about.md about the highlight,
   and `kinds-legal-repository-history.md` (only if the erase-trace question is answered "a row").
7. The Playbooks run's whole-part note (`chg.2026-11-02.playbooks-part`, named in
   `prd-work/plan-playbooks.md` §10 item 7) is not in `prd/changes/done/`. The house style for a
   whole part was taken from `chg.2026-10-29.chat-is-the-master-surface` instead.

## Round 1 (2026-11-13): change note, build, check

### The change note now passes K65
Read every repository-* notes file and plan §A.1. `chg.2026-11-12.repository-part`:
- **Dropped from `added`** (never landed): legal-repository-document.l.type and its two ripple rows
  (`~erase-after-retention`, `legal-template.update~`), dec.2026-11-12.the-counterparty-list-is-the-names-in-use,
  screen.repository-connect-dialog with .connect and .cancel. `timer.repository-retention` became
  actor.repository-retention-timer. `decisions:` follows.
- **Added** (92 ids, every one defined): legal-counterparty-name with .f.name, .add, .r.names-only-never-removed,
  .r.starts-with-every-name-in-use; kind.legal-repository-type and its 8 kinds; scope rows
  feat.repository-details.scope.type-settings and feat.repository-download-and-delete.scope.erase-trace;
  8 decisions (6 of dec.2026-11-12, dec.2026-11-13.a-persons-counterparty-name-is-kept,
  dec.2026-11-13.warn-before-an-edit-makes-it-due); 45 questions (the 3 other load-and-cost
  questions, q.conv-messages-position-and-timing, every question the writers' notes add); 8 fields,
  2 part-way states, c.names-match and legal-repository-import.l.envelope; legal-repository-document.r.type-is-matched-once-at-50-percent
  and legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file; 11 ripple and
  part-way rows; conv.messages.r.where-and-how-long-a-message-shows; screen.repository-details.counterparty-input,
  .end-date-today; screen.repository-retention-warning with .save and .cancel; actor.repository-retention-timer.
- **`what` cells brought up to date**: f.type, f.envelope-id, the counterparty-list rule,
  feat.repository-add.scope.connect (the feature page was already right), the erase rules and ripple
  row, and every question now answered.
- Now 366 added, 3 changed, 0 removed. Still not listed (writers' own ids): screen cases, rules,
  examples and text rows, history and keep rows, feature steps and work rows, glossary words, journeys.

### Checks
- test_checks.py: ok (179 planted faults fired).
- build.py: ok. check.py with the 2026-11-12 inventory: **exit 1**, saved to `prd-work/check/round-repository-1.txt`.
- Blocking lines: K83 1, K92 1, K87 1 (one item above the listed count each), INV1 50, INV2 47,
  INV3 1, INV4 1. **None is from this run**: a clean worktree of main (60295f43) gives the same
  lines with the same item lists, checked item by item. K65, K03, K13, K44, K78, K85, K08, K68 and
  J1 to J9 are 0.
- `--done`: D1 27 (6 are part-6's engineering one-way doors: reads-are-gated, where-files-are-stored,
  field-is-its-own-row, import-is-its-own-record, clavia-event-is-proven, what-the-ai-keeps), D2 8 and
  D3 2 (none part-6).
- No shape fix was needed: no blocking item is on a part-6 page.

### Routed (none blocking; see check/routing-repository-1.md)
- **repository-writer**: erase-after-retention.md `reads` lacks legal-repository-document (journeys
  item 1); legal-repository-document/add.md says it starts the name add only for an unmatched name,
  while legal-counterparty-name/add.md says every saved name is handed over (journeys item 7, one of
  the two changes); R17 on 9 rules (move `decision:` to the dec.2026-11-12 page that changes them);
  R29 on 14 `.t.` rows that say `match yes` on a no-code page. Also from the journey writer, for the
  PM: a document past retention on arrival is erased that night with no warning (item 2, likely a
  one-way door); terminating an expired document restarts its 7 years (item 3, confirm).
- **repository-import-writer**: "Uploading N files" reads "Uploading 1 files" for one file (journeys
  item 6); legal-counterparty-name/add.md `reads: []` should be [legal-counterparty-name], and settle
  the disagreement above with repository-writer (item 7); R17 on 4 rules; R21 on
  legal-repository-import.check.r.no-one-overrides-a-refusal; R29 on 10 `.t.` rows.
- **repository-thing-writer**: legal-repository-import/00-about.md has no rule or example for an In
  process row that turns Added and no longer matches the filter (journeys item 5; the journey writer
  addressed it to the import writer, but the page is a 00-about page); R17 on 10 rules; R22 on
  legal-repository-document.r.end-date-windows-count-from-today ("90" in no quote); the two examples
  the import writer flagged (x.an-envelope-with-two-documents still says "the second event adds
  nothing"; x.a-new-subsidiary-is-typed should say the list held no Birch Labs name at all).
- **repository-front-pages**: nothing.
- **repository-journey-writer**: nothing.
- **Outside this run**: part-1 chat-screens-writer owes the screen.rail row (still "Agents, Vault,
  Contracts and Projects leave the menu"); part-4 and part-9 owners owe one sentence each on
  legal-activity.legal-intake-update-field and legal-intake-settings.legal-intake-create-request
  (they start legal-counterparty-name.add); journeys items 8 to 10 go to the part-4 and part-1 owners.

## Round 2 (2026-11-13)

- Change note: 24 ids added since round 1 (from the pages, checked against thing-writer §10, writer
  §8 and the journey writer's fix round; the import writer's notes have no fix-round section, so its
  ids were read from its pages): 2 decisions (dec.2026-11-13.an-old-upload-is-erased-after-a-day,
  dec.2026-11-13.termination-after-expiry-keeps-the-clock), 9 rules, 9 examples, 2 text rows
  (legal-repository-import.add-from-device.t.started-one, legal-repository-import.check.t.past-retention),
  2 questions (q.legal-repository-import-a-row-turns-added-under-a-filter, q.legal-repository-import-one-file-wording).
  No id left the book. Now 390 added, 3 changed, 0 removed. K65 0.
- build ok; check exit 1, saved to prd-work/check/round-repository-2.txt. The 7 blocking lines are
  the round-1 and main lines, item for item. Nothing new.
- R17 and R29 for part-6 went to 0; R21 to 0. New report items routed in check/routing-repository-2.md:
  repository-writer (R26 on .r.an-old-upload-waits-a-day; the journey writer's warning-text vs
  one-day-wait clash), repository-import-writer (R22 on check.r.a-file-already-past-retention-is-added-with-a-warning),
  repository-front-pages (R38 on c.past-retention and s.past-retention; R32 on actor.docusign-connect's
  source).

## Round 3 (2026-11-13, after the review fix round)

- Change note: 51 ids new since round 2, 5 of them the live ids of renamed rows and 46 new rows (4 decisions, 1 scope row, 3 fields, c.past-seven-years,
  rules, examples, 1 text row, 6 questions, screen.repository-details.end-date-clear). 5 ids it
  named were renamed or merged on their pages (old_ids carry them): the note names the live ids and
  says so in prose. **r1.13:** screen.rail is out of `changed` and out of the table. It is request 1
  of a new paragraph, "Requests to other parts' owners. These are not changes this note makes".
  **r1.23 and r1.20:** the same paragraph asks part 4 and part 9 for the started_by sentences, and
  asks part 2 and part 4 about the counterparty list's sources: none until a counterparty field
  exists, which narrows the person's words. It also says no other part's messages change. A new
  paragraph sums up c.past-seven-years and c.past-retention, and both rows' `what` cells say the
  same. Every question and rule `what` cell has its current status. Now 435 added, 2 changed
  (actor.requester, actor.link-guesser), 0 removed.
- Skill-todo: todo.296190 (r1.12, a list feature with no action page) and todo.537429 (r1.15, K47
  and request table rows).
- build ok; check exit 1, saved to check/round-repository-3.txt. Its 7 blocking lines match round 2
  and main, item for item.
- Routed (report only, check/routing-repository-3.md): repository-import-writer R15 (the old conv
  id on the screens page) and R32 on add-signed-in-clavia.md; repository-thing-writer R32 on
  legal-repository-import/00-about.md:322.

## Round 4 (2026-11-13, after review round 2's fixes)

- Change note: no id was added or renamed since round 3 (the defined ids of every part-6 file,
  compared with round 3's set: none new, none gone). r2.07: request 4 no longer asks Hitansh to
  confirm the counterparty sources; it quotes pm:request-2026-11-12-repository.md "Yes, for now".
  Also brought up to date: the retention summary and r.the-seven-years-start-at-the-documents-end's
  cell (the 7 years count from the day after the End date, r2.01), the starts-with-every-name and
  typed-name cells, and q.legal-repository-import-clavia-after-delete (now one-way, r2.06). Still
  435 added, 2 changed, 0 removed; K65 0.
- build ok; check exit 1, saved to check/round-repository-4.txt. Its 7 blocking lines match round 3
  and main, item for item. Nothing to route: R15 on part 6 went to 0, and no new part-6 report item
  appeared.
- --done: D1 29, 8 of them part-6 one-way doors for engineering; D2 8 and D3 2 hold no part-6 id.

## Round 5, final (2026-11-13)

- Change note: 15 ids added since round 4 (dec.2026-11-13.an-end-date-change-reworks-the-clock,
  f.terminated-while-in-force, 5 rules, 6 examples, 2 questions); none renamed or gone. Question
  `what` cells normalised (a doubled "for engineering" prefix from earlier rounds removed; two
  questions now one-way). Retention summary names f.terminated-while-in-force and the End date
  rework. 450 added, 2 changed, 0 removed; K65 0.
- build ok; check exit 1 (`check/round-repository-5.txt`), the 7 blocking lines of main, item for
  item. `--done` saved as `check/round-repository-5-done.txt`: D1 31 (10 part-6), D2 8, D3 2, D4 0.
- r3.01 to r3.08 all hold on the pages (evidence in my return).
- Way 1 step 9: reader re-run into prd-work/inventory-2026-11-13 (config copied in). 0 differences
  from inventory-2026-11-12 in things, actions, controls, automations, kinds, json_id_paths and
  screen_texts. The automations part-6 cites are their highest saved versions (DocuSign Sync v5,
  Legal Intake | DocuSign v12); the cited fe: files have no change against HEAD.
- Routed (report only, check/routing-repository-5.md): repository-thing-writer R17 on
  f.auto-renewal-ended-on; repository-front-pages R38 on c.past-seven-years and f.auto-renewal-ended-on.

## Round 6 (2026-11-13, after the rebase onto origin/main ce3794c4)

- Change note: custom fields are a list in the document (thing-writer §14). Dropped from `added`:
  legal-repository-field.f.document, .f.order, .l.document and the three ~legal-repository-field.l.document
  ripple rows (add, delete, erase). Added: legal-repository-document.f.custom-fields,
  legal-repository-field.r.custom-fields-are-a-list-in-the-document, .x.an-nda-holds-three-fields,
  dec.2026-11-13.custom-fields-are-a-list-in-the-document, and the two K96 case rows
  legal-repository-document.add.k.numeric-range and legal-repository-document.delete.k.confirm-first.
  q.legal-repository-field-is-its-own-row cell answered; the thing, source-passage and delete-rule
  cells and the counts brought up to date; prose names the change. Still 450 added, 2 changed,
  0 removed; K65 0.
- build ok; check with inventory-2026-11-13: exit 1, saved to check/round-repository-6.txt. Its 7
  blocking lines are those of a clean worktree of ce3794c4, item for item (worktree removed). No
  blocking or warning item names a part-6 id. Nothing committed.

## Failed-files summary, round 1 (branch repository-failed-files-summary, 2026-11-13)

- Wrote prd/changes/open/chg.2026-11-13.repository-failed-files-summary.md: 41 added (the ids defined
  on the branch and not on origin/main, matched one for one), 18 changed (rows whose parsed text or
  sentence changed, as the owners report them), 0 removed; decisions:
  [dec.2026-11-13.failed-files-summary-and-retry]. Ana's journey is named in prose (no K65 id).
- build ok; check with inventory-2026-11-13: exit 1, saved to check/round-failed-files-1.txt.
- Against clean worktrees of the base a45171a3 and of origin/main 7d111d4a (both removed after),
  every blocking and warning item is the same except **K105**: 34 against 33 listed, so it blocks.
  The new item is legal-repository-import.retry.k.outside-must-not-hold missing: the new action
  answers `outside` but not `outside-must-not-hold`. Owner: repository-import-writer (retry.md):
  add the case row naming the rule that says what the retry hands outside never holds and its size
  or shape, or a question. The other 7 blocking lines are on base and main.
- Not committed.

## Failed-files summary, round 2 (after the review fix round, 2026-11-13)

- Change note: r1.11's legal-repository-import.retry.k.outside-must-not-hold added, with the 9 ids the
  fix round added (check.r.a-retry-is-checked-in-full and its example, retry.r.only-the-uploader-retries,
  retry.r.focus-after-a-retry, 3 retry examples, x.a-retried-file-passes,
  q.legal-repository-import-retry-keyboard); legal-repository-import.x.closed-while-running added to
  `changed`; cells for retry, check and check.r.no-one-overrides-a-refusal, the counts and Ana's
  journey prose (28 steps) brought up to date. 51 added (matches the ids defined on the branch and
  not on origin/main, one for one), 19 changed, 0 removed; K65 0.
- build ok; check with inventory-2026-11-13: exit 1, saved to check/round-failed-files-2.txt. K105 is
  back to warn 33. Against a clean worktree of origin/main e610a0cf: every check both skill copies
  run has the same items; the 7 blocking lines are main's and none names a part-6 id. origin/main's
  newer skills (#572) add K109, K110 and R50-R52, which the branch's skill copy does not run; run
  with main's scripts on a copy of the branch book, K109 (64) and K110 (196) warn at main's listed
  counts. Worktrees removed. Not committed.

## Failed-files summary, round 3 (after five more answers, 2026-11-13)

- Change note: no id added or gone since round 2 (51 added still match the branch's new ids one for
  one). Four questions now answered (failed-files-summary-words, retry-how-many-times, retry-all,
  retry-keyboard) and four rules now decided (r.the-failed-files-summary-words,
  retry.r.a-retry-that-fails-again, retry.r.retry-all, retry.r.focus-after-a-retry): cells carry the
  answers. The where-a-not-added-line question's cell fixed. "Why" names the five answers.
  51 added, 19 changed, 0 removed; K65 0.
- build ok; check exit 1, saved to check/round-failed-files-3.txt. Against a clean worktree of
  origin/main af4fc705 (fetched; removed after): every check both skill copies run has the same
  items. Main's newer scripts add INV5 (block 5 on main, none part-6), K106, K107, K108, K111 and
  R53, which the branch copy (b00a46b8) does not run. No blocking item names a part-6 id. Not committed.

## Failed-files summary, round 4 (grouped by reason, 2026-11-13)

- Change note: screen.repository-upload-progress.retry replaced in `added` by .retry-reason (added by
  this same note, so no removal; the screens page keeps old_ids), plus .reason-group and .skip. Cells
  for the summary words, Retry all, focus, the t.retry row, the scope row and step, the progress rule
  and the three answered questions follow the grouped design; a "Why" paragraph describes it; counts
  (53 added, 19 changed, 0 removed; 83 controls). K65 0.
- build ok; check exit 1, saved to check/round-failed-files-4.txt. Against a clean worktree of
  origin/main af4fc705 (fetched, removed after): every blocking and warning item is the same. No
  blocking item names a part-6 id. Not committed.

## Failed-files summary, round 5 (after a retry, 2026-11-13)

- Change note: added retry.r.the-message-after-a-retry, retry.t.uploaded-successfully, retry.t.failed-again,
  r.a-retried-file-shows-in-process-in-the-list (unknown), q.legal-repository-import-a-retried-file-in-the-list
  (open), x.retry-closes-the-card (replaces x.a-retried-file-passes, which this note added) and
  x.the-scan-is-checked-again; screen.repository-toast to changed. Cells: no "updates in place";
  retry-pressed-twice answered and a-second-press-starts-nothing decided; Retry, Retry all and the
  progress rule close the card; focus; where-a-not-added-line-is-held. Why paragraph added. 59 added,
  20 changed, 0 removed; K65 0.
- build ok; check exit 1, saved to check/round-failed-files-5.txt. Against a clean worktree of
  origin/main a62e44b6 (fetched, removed after): 0 differences in blocking and warning items. No
  blocking item names a part-6 id. Not committed by me (HEAD moved to 0bb2efa2 during the run).

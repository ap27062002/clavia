# rt-carry-in-4: Hitansh Chandra's group answers and leftovers of 2026-11-30, carried in

Source: `prd-work/pm/request-2026-11-30-review-tables.md`, "## Group answers in chat, 2026-11-30". Quoted as
pm:request-2026-11-30-review-tables.md "<words>" (the answer words of each group line). A group answer is his own
answer for every question of its group (SKILL "owner rule"); each answered question quotes the group line, names the
owner rule, and says what it means for that question. Groups: `prd-work/review/review-tables-open-question-groups.md`
(an "Answered 30 Nov" line under each group). Check: `prd-work/check/round-review-tables-two-way-2.txt`.
journeys.py check prd exit 0. Change note: `prd/changes/open/chg.2026-11-30.review-tables-two-way-answers.md`
extended (K65 0). Nothing committed.

## How it was done
- apply script: 114 questions set answered; every rule that listed one in `questions:` had it taken off, and
  became decided (dec.2026-10-27.pm-is-the-reference) when nothing else held it, with the group line as a source.
- Three parallel forks did the hand work by folder (A: answer, chat, conventions, kinds, part-1; B: column,
  template, instruction, start-from-a-template, duplicate; C: reading, row, watched folder, view, comment, the rest
  of table, screens, journeys, part-0): placeholder rule sentences ("do what q.X settles") written out, k rows and
  ripple/link cells pointed at rules, "waits on q.X" example lines and "is q.X" prose rewritten.
- K42 (copied prose) was then cleared by shortening the repeated "the PM's answer for group N (Hitansh Chandra,
  2026-11-30)" phrases outside blocks.

## Carried, per group (114)
- 1 (17), 2 (14), 3 (14), 4 (10), 6 (9), 8 (7), 9 (6), 13 (4), 14 (4): the recommended principle, each question's
  recommended option. Words written by us follow group 1 (nearest request line): e.g. "Cancelled. No drafts were
  written.", "No rows are assigned to you in this table.", "I couldn't set up the table.", "Not found in the latest
  version", "A table can have up to 100 columns. Added <N>; <M> were left out.", couldn't-draft / couldn't-duplicate /
  couldn't-save lines, the instruction it cannot save, the template not found / already added lines.
- 5 (7 of 9): "New one replaces": progress-buttons-and-other-rules takes its second option (the button's filter
  replaces the rules; a second click leaves no filter); chat filter replaces with Undo; plain view; Clear all
  empties the builder until Apply; view stays own on an archived table; Verify all and the 0 of 0 line follow the
  request's "one entry per shown column" and "when at least one column is shown".
- 7 (5 of 8): "Do what fits": several-past-100 takes its second option (new rule
  legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added); export with no rows is off with a
  hover reason; 10-row plain table; 50 then "and N more"; first 6 drafts then the more-than-6 line.
- 10 (3 of 5): template-a-preview-column (saved as a column); a-preview-column-in-a-duplicate (an ordinary column,
  read fresh: "Keep the old rule"); a-templates-instructions-in-the-table answered by the NEW decision
  dec.2026-11-30.a-review-template-holds-only-its-columns (one-way: data shape; overrides the request lines "A
  template keeps ... and instructions" and "Instructions are saved with a template (A27.1)"). The planned field
  legal-review-template.f.instructions is dropped (taken out of chg.2026-11-30.review-tables-feature, which added it).
  The template half of q.legal-review-instruction-who-reads-who-saved-it's answer no longer applies; noted on it.
- 11 (2 of 5): both-fit (Clavia takes the path that clearly fits, asks on the question card when unsure: the third
  option, asked only when unsure); where-a-new-search-sits (the same reading, before row 12).
- 12 (3 of 4): open-table-per-person, no-table-open (named table, else last open for the asker; asks Which table
  do you mean? when nothing points to one and the chat holds more than one), switch-mid-answer.
- Leftovers (9): undo-and-the-mentions (quick Undo restores mentions; a column added again later stays plain);
  which-suggestion-is-recommended (first); cancel-the-share-ask (only owner/Edit/Legal Admins get the ask; Cancel
  sends the comment with the mention as plain text, shares and tells nobody); mention-yourself (no notice);
  reply-to-a-resolved-thread (reopens: second option); which-count (open threads only, as Google Docs);
  instruction-numbers-after-a-remove (renumbered); row-download-is-recorded (no History line; table-level activity
  later); table-share-closed-without-done (nothing saved).

## Left open (15)
- Not plainly settled by the group answer (11, product): view-narrowest-and-widest, view-show-hidden-columns-from-
  the-column-menu (5); column-how-many-templates-the-picker-lists, column-do-preview-columns-count,
  column-a-draft-named-as-a-table-column (7: not limits of the "do what fits" kind, or no number given);
  table-duplicate-an-archived-table, column-who-reads-made-by-and-from-template (10); chat-after-no-documents-with-
  a-company, chat-home-no-counterparty-to-suggest, chat-which-3-documents-first (11: not routing questions);
  chat-whose-suggestions (12: the answer does not say who sees suggestions).
- reading-how-long-kept: "Dev team to decide": who [engineering], `seen:`.
- Parked by the PM: digest section, notification switches, option colour turn.

## New ids
Rules (each with an example): legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read,
legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out,
legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added,
legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins,
legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed,
legal-review-column.edit.r.a-renamed-option-keeps-its-answers,
legal-review-column.generate-drafts.r.a-failed-draft-keeps-the-list-and-the-words,
legal-review-column.offer-from-a-question.r.an-offer-card-adds-its-column-once,
legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole,
legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy,
legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away,
legal-review-template.create.r.one-press-makes-one-template,
legal-review-reading.r.archiving-the-table-stops-its-readings, legal-review-reading.r.a-removed-column-or-row-leaves-the-reading,
legal-review-watched-folder.r.a-folder-picked-again-is-watched-once, legal-review-watched-folder.r.a-gone-folder-changes-nothing,
legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again,
legal-review-view.r.the-plain-view-before-any-change, legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table.
No id renamed. Full list: the change note.

## Checks
Every blocking count 0 except K24 3 (baseline: stale code quotes in part-2/4). Reports vs the start of this run:
R45 11 -> 12 (reading-how-long-kept seen), R20 260 -> 202, R17 320 -> 321, R38 177 -> 178, R01/R04/R22/R29 up with
the new decided rules (no proofs yet). R34 check-crashed 1 is as before.

## For the person / coordinator
- A template no longer carries instructions (decision page, one-way); the request's two lines on it no longer hold.
- A reply by anyone on the table now reopens a Resolved thread, though Reopen itself stays with the author, owner,
  Edit and Legal Admins.
- Fork A noted q.legal-review-answer-many-answers-land-together (not in the groups) still holds placeholder text on
  change-from-chat and verify-all; q.legal-review-table-status-and-folders-apart likewise on restore.md.
- Many message words are ours under group 1 (listed above); the PM may want to read them.

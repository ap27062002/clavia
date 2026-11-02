# Notes: playbooks-clause-writer (waves 2 and 3, 2026-11-02)

## Pages written
- prd/part-2-playbooks/obj-lb-playbook-clause/add.md, edit.md, remove.md, reorder.md, rename-section.md (all `ours: no-code-yet`)
- prd/part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md (code runs; no mark)
- prd/screens/part-2-playbooks.md (17 screens, 86 controls: 78 today, 8 not built; 6 inventory ids kept)
- prd/conventions/deleted-link.md (conv.deleted-link.r.a-deleted-link-reads-as-deleted, conv.deleted-link.r.a-gone-person-reads-deleted-user)
- Changed: obj-lb-playbook-clause/00-about.md (3 new rules, 1 new question, the 500-clause line now points at the publish rule);
  obj-lb-playbook-version/00-about.md (history "kept for" cell now quotes pm:answers.md:215).
- e-playbook/00-about.md: no change. It has no action pages, by plan.

`check.py prd --changed <my pages>`: nothing blocks on my pages except ids other agents write in
wave 3: the decision pages (dec.2026-11-02.who-may-see-and-change-a-playbook,
dec.2026-11-02.playbook-versions-and-history, dec.2026-10-31.playbook-publish-follows-chargepoint),
the feature ids, and the `live` alias row in prd/README.md (K24).

## For front-pages (decision `changes`)
- dec.2026-11-02.who-may-see-and-change-a-playbook carries every `decided` rule on the five clause
  pages except the two delete-asks-first rules: add.r.a-new-clause-lands-where-asked,
  add.r.a-new-section-is-one-blank-clause, add.r.undo-writes-the-deleted-clauses-again,
  edit.r.only-the-edited-fields-are-written, edit.r.words-are-kept-as-typed,
  edit.r.add-fallback-adds-an-empty-card, edit.r.deleting-a-fallback-moves-the-later-ones-up,
  remove.r.a-confirmed-delete-removes-the-rows, reorder.r.a-carried-clause-lands-where-it-is-put-down,
  reorder.r.a-carried-section-moves-whole, reorder.r.a-move-to-the-same-place-writes-nothing,
  reorder.r.nothing-is-carried-while-searching, rename-section.r.typing-renames-every-clause-in-it,
  rename-section.r.escape-puts-the-name-back (all ids start obj-lb-playbook-clause.).
  Reading: the PM moved the writes into an editor-checked automation and the thing page says today's
  checks move with them, so the screen behaviour stays as the code has it.
- dec.2026-11-02.playbook-versions-and-history carries obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause,
  obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused,
  obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row, and
  conv.deleted-link.r.a-deleted-link-reads-as-deleted (pm:answers.md:203 asked it for the whole app).
- dec.2026-10-31.playbook-publish-follows-chargepoint carries obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish.
- dec.2026-10-27.pm-is-the-reference carries the two delete-asks-first rules (two-way,
  q.obj-lb-playbook-clause-delete-confirms) and conv.deleted-link.r.a-gone-person-reads-deleted-user.

## For playbooks-writer (I did not edit your folder)
- I wrote no rule of my own for publish-from-archived: your obj-lb-playbook.r.publish-from-archived
  is the one home, and the publish page cites it.
- The publish page names q.playbook-publish-and-share (your set-audience page holds it).
- Your import, restore and archive pages have ripple rows on obj-lb-contract-review-clause.l.playbook-clause
  marked unknown with no question (K17). My remove page asks q.obj-lb-playbook-clause-remove-a-cited-clause
  for the same link; you may cite it if it fits.

## For the integrator
- Repointing obj-lb-contract-review-clause.l.playbook-clause (part-7): its "if target deleted" cell
  should read `unknown q.obj-lb-playbook-clause-remove-a-cited-clause`, so K53 matches my ripple row.
- The link page's Back is the same button as screen.canvas.back (part 1). I gave it its own id,
  screen.playbook-details-page.home, as the plan asks, with action canvas.close.

## New questions
| id | door | page | recommended |
|---|---|---|---|
| q.obj-lb-playbook-clause-remove-a-cited-clause | one-way (deleting data, a review left pointing at nothing) | remove.md | delete it; the review keeps the key, reads the clause from the version it pinned, and screens show it as deleted |
| q.obj-lb-playbook-clause-many-row-write-fails | two-way | clause 00-about.md | as today: keep what was written, keep the change on screen with the banner, write the rest on the next edit |
| q.obj-lb-playbook-clause-section-name-left-after-a-refusal | two-way | rename-section.md | the name it had when the field was entered, as Escape does |

## New findings (for the findings owner)
- f.playbook-section-rename-keeps-a-part-name: a section rename is saved key by key; ending on a
  blank or taken name leaves the last part-name that could stand ("Paymen", "R"), not the old name
  (fe:clavia/playbooks/PlaybookView.tsx "setText(name)").
- f.playbook-publish-sets-live-by-key (proof first): publish's last step addresses the playbook row
  with `recordId: playbook_key` (live:playbook.publish.v3.ts:490), while a playbook made by hand has
  an e_ record id. If the store does not find it, the version is written and the playbook stays a
  draft. Proof: obj-lb-playbook-version.lb-playbook-publish.x.a-hand-made-playbook-goes-live.
- The publish dialog's "Finish these clauses" line names clauses by key, not by title
  (fe:clavia/playbooks/PublishPlaybookDialog.tsx:378). Worth fixing when the refusal is built.
- The blocked pages' button says "Back to artifacts"; the request asked for "Back to playbooks".
- The Share dialog's controls stay on the screens page as today's, though the PM removed the dialog.

## Readings to confirm
- A Starting Position of only spaces counts as none for the publish refusal (the automation trims).
- conv.deleted-link: the PM's "Deleted user" is about an erased person; whether a person the platform
  will not name for other reasons also reads "Deleted user" is not settled.

## Ids needed and not found
- No id was missing for my pages beyond the wave-3 decisions, features and the `live` alias above.
- The inventory has 6 of the 86 controls; the other 80 ids are the plan's §5.1 suffixes, read from
  the frontend by hand.

## PM answers of 2026-11-02, rows 218-224 (carried in on my pages)
| question | row | now | decision id (plan §7.2) |
|---|---|---|---|
| q.obj-lb-playbook-clause-remove-a-cited-clause (one-way) | pm:answers.md:219 (with 218) | answered; new rule obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too, decided; ripple row on obj-lb-contract-review-clause.l.playbook-clause now `keep`, decided | dec.2026-11-02.playbook-versions-and-history. playbooks-writer should name the same one for q.obj-lb-playbook-replaced-clause-a-review-cites (row 218) |
| q.obj-lb-playbook-clause-many-row-write-fails (two-way) | pm:answers.md:224 | answered, recommended option; obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails now decided | none in §7.2: delegated two-way, so dec.2026-10-27.pm-is-the-reference; decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended |
| q.obj-lb-playbook-clause-section-name-left-after-a-refusal (two-way) | pm:answers.md:224 | answered, recommended option; obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved now decided (the section goes back to its name on entry; today's part-name is the gap) | same as above |

Still open on my pages: q.obj-lb-playbook-clause-covers-and-drafting-hidden (PM team), so
obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown and
obj-lb-playbook-clause.edit.r.an-edit-leaves-the-hidden-wording-alone stay unknown.

**For front-pages:** K47 blocks the two pm:answers.md:224 quotes until the book holds the question
q.playbook-two-way-delegated (answered, quoting row 224). It is a part-wide question, so it belongs
on a front page (features.md, beside q.playbook-depth), not on my pages.

**For the integrator:** the part-7 link row obj-lb-contract-review-clause.l.playbook-clause, once
repointed, should read `keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too`
in its "if target deleted" cell (K53), not `unknown` as my earlier note said.

Fixed: the wave-1 quote on obj-lb-playbook-version/00-about.md now reads
`be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "playbook.publish"`.

## Journey-writer clashes settled (rows 225, 226)
- Row 226: new rule obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only on clause
  00-about.md (lock rule, state obj-lb-playbook.s.archived, decided under
  dec.2026-11-02.playbook-delete-and-archive), with the answered question
  q.obj-lb-playbook-clause-archived-is-read-only (two-way). Each of the 5 clause pages cites it.
  **For front-pages:** add the question to that decision's `answers` and the rule to its `changes`.
- Screens page: the sheet is read only on an archived playbook (gap today); the chat gate's words
  "This chat is the owner's" are marked match: no against obj-lb-playbook.r.editors-are-the-owner-and-chat-openers;
  Versions and Restore are shown to every editor (decided; owner-only today is a gap).
- Row 225: Clone is not shown to a Non-Legal viewer on the title menu, the link page and the chat
  gate (actor.requester taken off those rows). **For playbooks-writer:** the rule itself belongs on
  lb-playbook-duplicate.md (with q.obj-lb-playbook-non-legal-clone); the screens page points there.

## Control ids for playbooks-writer (list menu is Copy Link and Download only)
- Clone: screen.playbook-artifact.clone (title menu), screen.playbook-details-page.clone (link page),
  screen.playbook-chat-gate.clone (the chat gate).
- Delete: screen.playbook-artifact.delete (title menu; opens the question), then
  screen.confirm-delete-playbook.delete (runs obj-lb-playbook.lb-playbook-archive-delete).
- screen.playbooks-list-screen.duplicate and .delete are marked "today's code, to be removed".
  Keep them in started_from while the code has them, or move them to not_started_from once removed.

## Review round 1 (prd-work/review/playbooks-round-1.md), my findings
- r1.06: obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only now also refuses Restore
  version and skips the agent's import (with the reason) for an archived playbook; its lock example
  names obj-lb-playbook.lb-playbook-restore-version and obj-lb-playbook.lb-playbook-import-from-eb.
  playbooks-writer: cite it from those two pages.
- r1.09: remove.md ripple and rule prose: the review keeps the key and reads its pinned version; the
  store's foreign key must allow the clause row to go. New finding for the findings owner:
  **f.review-clause-fk-blocks-clause-delete** — `OBJ_lb_contract_review_clause.playbook_clause` is a
  foreign key to the clause (be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json:255); the
  decided removal (pm:answers.md:218, :219) needs it to allow the delete and keep a plain key. Stored-
  shape change that follows from the answer. Proof: obj-lb-playbook-clause.remove.x.a-cited-clause-goes.
- r1.13: new rules obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused
  and .r.the-refusal-names-clauses-by-title, with the answered two-way question
  q.obj-lb-playbook-version-publish-empty-details (pm:224, delegated, recommended;
  dec.2026-10-27.pm-is-the-reference). The "two readings" prose is gone.
- r1.17: screens page now names q.obj-lb-playbook-new-controls-place as answered and
  dec.2026-11-02.playbook-new-controls-place.
- r1.19: screen.playbook-artifact.versions now names its decisions: open older versions per
  obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version (dec.2026-11-02.playbook-versions-and-history),
  Restore for owner and editors (dec.2026-11-02.playbook-new-controls-place); owner-only today is a gap.
- r1.20: the author rule now says `by_label` gets the fixed words "Unknown user".
- r1.21: the publish rule says "Version <number>" unless the call sends a change note.
- r1.23: conv.deleted-link.r.a-gone-person-reads-deleted-user now names q.obj-lb-playbook-history-kept-for
  and dec.2026-11-02.playbook-versions-and-history; the "second reading" became
  conv.deleted-link.r.a-person-not-named-reads-unknown-user with the answered two-way
  q.conv-deleted-link-person-not-named (pm:224, delegated; dec.2026-10-27.pm-is-the-reference).
- r1.24: the Playbooks routes section has its Normal, Empty, Error and Deleted linked item lines.
- pm:228: obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes is now decided under
  dec.2026-11-02.who-may-see-and-change-a-playbook, with q.obj-lb-playbook-version-who-publishes
  (one-way, answered, on the publish page). The screens page's Publish row says owner alone.

**For front-pages:** K68 blocks until dec.2026-11-02.playbook-delete-and-archive lists
obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only in `changes` (and
q.obj-lb-playbook-clause-archived-is-read-only in `answers`); add
obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes and
q.obj-lb-playbook-version-who-publishes to dec.2026-11-02.who-may-see-and-change-a-playbook.

## Review round 2 (prd-work/review/playbooks-round-2.md), my findings
- r2.06: the 14 clause rules under dec.2026-11-02.who-may-see-and-change-a-playbook now quote
  pm:answers.md:231 (the server keeps today's details) in place of pm:200, keep their code quote of
  the detail, and name q.obj-lb-playbook-server-keeps-todays-details (defined by playbooks-writer on
  obj-lb-playbook/00-about.md; its `default_if_no_answer: wait` on a two-way door fails K28 there).
- r2.07: obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused now rests
  on pm:answers.md:232, decided under dec.2026-11-02.playbook-versions-and-history, with the new
  answered one-way q.obj-lb-playbook-version-publish-no-clauses on the publish page. The two-way
  q.obj-lb-playbook-version-publish-empty-details now covers only spaces and titles, and the one-way
  q.obj-lb-playbook-version-publish-refuses-empty's answer points at the new question for its third
  option. **For front-pages:** add the new question and rule to that decision.
- r2.03: clause keep row now says a cited clause is removed by Restore and the import too (pm:218),
  with today's restore keeping it as a gap. **For front-pages:** add
  obj-lb-playbook-clause.keep.with-the-playbook to dec.2026-11-02.playbook-versions-and-history `changes`.
- r1.16: version actions table now cites live:playbook.publish.v3.ts:6.
- r2.13: conv.deleted-link.r.a-person-not-named-reads-unknown-user holds for the Playbooks screens only.
- r2.14: the archived read-only rule and the screens page no longer fix the sheet's words; the
  sheet says it is archived, in the developers' words.
- r2.15: the Clone row's where-cell names what each viewer's menu holds; restore-version's words are
  "Restore version".

## Round 7 rules and review round 3 (screens page and conventions)
- Clone (title menu, link page, chat gate) is drawn only where it can run, citing
  obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run (r3.12).
- Archived: the sheet's title, the header's name and the description are read only too
  (pm:answers.md:234; obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed,
  obj-lb-playbook.edit-description.r.an-archived-description-is-read-only).
- List: an editor sees each playbook it may edit in every state (pm:233, obj-lb-playbook.r.who-may-see-a-playbook).
- Header error state: a save after a real delete is refused and the typing stays
  (obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused).
- r3.09: Rename row: for every editor (decided), owner-only today a gap; not on an archived playbook.
- r3.10: conv.deleted-link.r.a-gone-person-reads-deleted-user is scoped to the Playbooks screens.

## After the merge with main (0644016e): K24, K72, K77, K78
- K24: re-quoted fe:clavia/playbooks/agentPlaybook.ts (e-playbook), the review.start file is now
  be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json (remove.md, lb-playbook-publish.md),
  and fe:data/playbooks.ts for obj-lb-playbook-version.f.by (the field now holds a platform user id,
  still not read).
- K77: each of my 6 actions has `.k.empty-input` and `.k.deleted-link`, from rules already in the book.
- K72: screen.playbooks-list-screen.k.partly-loaded -> obj-lb-playbook.r.the-list-figures;
  .k.piece-fails -> n/a with what each of the 3 reads shows when it fails. **For playbooks-writer:**
  a piece-level failure rule on obj-lb-playbook/00-about.md would let this row cite a rule.
- K78, **for front-pages** (define these rows, marked `in`, in section 2 of the feature pages):
  feat.playbooks-build.scope.add, feat.playbooks-build.scope.edit, feat.playbooks-build.scope.remove,
  feat.playbooks-build.scope.reorder, feat.playbooks-build.scope.rename-section,
  feat.playbooks-publish.scope.publish.
- K62: obj-lb-playbook-version.l.by now says what part 7's obj-lb-document-version.l.by says (a
  platform user since dec.2026-11-02.no-member-records; the stored foreign key into OBJ_lb_member is
  read by nothing). Part 7 not edited.
- K06: the publish page's deleted-link row now points at the example
  obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open (a rule id holding the
  word "unknown" read as an unknown answer).

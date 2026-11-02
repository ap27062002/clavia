# playbooks-journey-writer notes (2026-11-02)

I wrote `prd/journeys.md` by hand: 5 Playbooks stories, 91 steps (after review round 1).
No script picked a step.

## Stories
| journey | actor | steps | holds |
|---|---|---|---|
| journey.ana-cuts-a-clause-a-review-cites | actor.lawyer | 29 | the interruption of obj-lb-playbook-clause.remove: publish v2 (21), restore v1 (22), remove a clause C1's review cites (24); Undo, then remove again; the review after it |
| journey.ana-archives-restores-and-deletes | actor.lawyer | 26 | a second interruption: set-audience (7), archive (8), remove (12); publish refused on archived; archive undone and run again; delete turned into archive; the 6 s Undo; too late to undo; a gone key |
| journey.ben-edits-through-the-chat | actor.lawyer | 18 | an editor through the chat; chat-thread.ask then canvas.set-version; Ben's import is written; the reply card only opens the canvas; Ben's publish refused; then on an archived playbook his import, Restore version and clause edit are refused |
| journey.lena-reads-drafts-and-hands-over | actor.legal-admin | 10 | an Admin reads a draft; a write round the screens; change owner refused, done, and done again after the owner is gone (Deleted user) |
| journey.nora-views-and-is-turned-away | actor.requester | 8 | a Non-Legal viewer; no Clone shown; a refused copy, create, clause edit and rename |

All 10 start pairs run back to back. Every Playbooks action runs at least once.
Part-way rows: none. No Playbooks action page has one, so there is no `also check` line.

## journeys.py check (with the inventory)
J1 0, J2 0, J4 0, J5 0, J6 0, J8 0. K03 0.
Still above 0, none about Playbooks:
- J3 3: legal-comment.sync-comment, legal-email.log-reply, legal-email.mark-sent. Owed by part 4's journey writer.
- J7 1: no story crosses every part. The main-flow stories are owed (step 2 of the writer).
- J9 33: actions of parts 1, 3, 4, 7 and 9 that no story runs. Owed by their writers or the gap filler.
check.py also shows K36 66 (generated pages out of date). It was there before journeys.md. `build.py prd` fixes it.

## Owed by other writers
- The 3 important readers above: their stories belong to part 4 (comments and emails).
- Part 7: no action starts a contract review or pins a playbook version. My stories say "the review of C1 pinned v1" as a given. The part-7 owner should name the action that does it, so a story can run it.
- Part 7 review actions not yet run: accept-all, reject-all, reject-suggestion, restore-original, finish-review.
- Part 1 canvas and chat actions not yet run: canvas.open-request, canvas.set-expanded, canvas.set-width, chat-thread.remove, chat-thread.rename, chat-thread.seed, chat-thread.start. chat-thread.remove matters to Playbooks: obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id. A story should delete the chat, then press Edit with chat.

## `reads` that look wrong (for the action page's owner)
- obj-lb-playbook-clause.remove, .add, .edit, .reorder, .rename-section read obj-lb-playbook. No rule says what they do when the playbook is archived. Can a person edit or delete a clause of an archived playbook? The book is silent. Question for the PM (two-way door). Owner: playbooks-clause-writer.
- obj-lb-playbook-clause.remove touches obj-lb-contract-review-clause.l.playbook-clause but does not read obj-lb-contract-review-clause. That fits its rule (it does not check the review). No change asked.
- obj-lb-playbook.change-owner has `reads: []`. It decides from the new owner's role (who-may-be-the-new-owner). A person or role is not a thing in this book, so there is nothing to add. No change asked.
- canvas.open-playbook, canvas.set-version, chat-thread.ask and chat-thread.playbook-thread have no `reads` key (R35). Owner: the part-1 writers.

## Steps I could not judge, or where the book may miss or clash
1. **Import by an editor who is not the owner.** obj-lb-playbook.r.editors-are-the-owner-and-chat-openers lets Ben edit through the chat. But obj-lb-playbook.lb-playbook-import-from-eb.r.only-the-owner-imports-into-a-playbook skips his import. So Ben's chat changes never reach the sheet (Ben story, step 5). I wrote what the import rule says. The PM should decide if an editor may import. Owner: playbooks-writer.
2. **A new chat after a hand-over.** obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over says the new owner's Edit with chat starts a new chat. But chat-thread.playbook-thread.r.one-conversation-for-each-playbook keys the chat by the playbook's id, so it returns the old one (Lena story, step 7). I wrote the change-owner rule. Owners: playbooks-writer and the part-1 chat writer.
3. **Today's chat gate.** screen.playbook-chat-gate says "This chat is the owner's" and offers Clone. That clashes with the decided editor-through-chat rule. Ben story step 3 follows the decided rule.
4. **The list row menu.** obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download (decided) says a list row holds only Copy Link and Download. But lb-playbook-duplicate and lb-playbook-archive-delete still start from screen.playbooks-list-screen.duplicate and .delete, and where-the-copy-shows talks of a copy made from the list. My stories use the title menu only.
5. **A Non-Legal owner.** Nora may clone, so she owns a draft (Nora story, step 2). No rule says if a Non-Legal owner may edit, publish, archive or delete her copy. publish's who_may leaves her out, but only-the-owner-publishes does not. Question for the PM (permissions, a one-way door).
6. **A gone person.** No action in the book erases a person. Lena story step 9 says Raj "has been erased from the platform" as a given.
7. **The stamp step's wait.** obj-lb-playbook.lb-playbook-on-clause-change runs after each clause write. No rule says how soon. I wrote "a few seconds; look again every 2 seconds, up to 10". The page owner should say if it runs at once or later.
8. **A rename refused for a taken name.** obj-lb-playbook.rename.r.how-a-live-name-is-compared says "refuse it" but gives no words for the screen (archive story, step 6). I wrote only that the name stays.
9. **Restore version for an editor.** obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore lets an editor restore. But screen.playbook-artifact.versions is drawn "for the owner". So Ben may have no way to open v1 on screen (Ben story, step 10).

## Review round 1 (prd-work/review/playbooks-round-1.md)
Fixed: r1.01 (Nora's Clone is refused now, and no step uses a copy of hers), r1.02 (Ben's import is written), r1.03 (the reply card only opens the canvas), r1.25 (Too late to undo: Undo pressed after the 6 s send, not after a page move), r1.26 (the first publish starts on the app's default audience; Ana changes it to Restricted).
Also carried: pm:answers.md:228 (only the owner publishes; Ben is refused) and pm:answers.md:226 (an archived playbook takes no clause edit, import or Restore version; archive story step 9, Ben story steps 15 to 17).
Items 1 and 5 under "Steps I could not judge" are answered by those PM rows.
Still open: Ben story steps 15 and 16 cite pm:answers.md:226, because no rule on lb-playbook-import-from-eb or lb-playbook-restore-version refuses an archived playbook yet (r1.06, r1.07, owner playbooks-writer). When those rules are written, put their ids in those two cells.

Done after r1.06 and r1.07: Ben story steps 15 and 16 now cite the new archived rules, and step 9 cites r.only-the-owner-publishes.
- Round 2 (r2.04, r2.08, r2.16, r2.20, pm:230): archive story steps 23-24, Ben steps 13 and 17-18, Nora step 3 changed.
- Round 3 (r3.04, r3.08, pm:233-234): Ben step 3 sees the Restricted published playbook; new steps 18-19 refuse rename and description on archived; steps 13 and 20 cite pm:233.

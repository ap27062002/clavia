# rt-journey-writer notes (Review tables run, 2026-11-30)

The journey writer changed only `prd/journeys.md`: a new section "The Review tables stories
(part-10-review-tables)" at the end, and two steps (22, 23) at the end of
journey.kestrel-msa-from-ask-to-repository, which J7 needed (the widest journey had no part-10 action).

`journeys.py check prd`: J1 to J9 all 0 (before: J3 8, J4 81, J7 1, J9 99).
`check.py prd --changed prd/journeys.md`: the only block is K54 (2), on rt-table-writer's pages, not on
journeys.md (see request 1).

## Journeys added
- journey.grace-starts-from-her-template-and-closes-the-table (23): save as template, Create page with a
  template chip, template start, rename, column remove, row remove, remove by chat, which-ones (listed and
  filtered), export, duplicate, delete of the copy with its chat in History, a Legal Admin's archive, export
  of the archived table and delete.
- journey.priya-reviews-her-rows-while-the-table-is-archived (28): assign and the assignee's notice, review
  mode, Use on two answers, edit (mentioning column marked / kept verified), two people editing one answer,
  flag, a comment mentioning a Legal person without access (Share and send), reply and mention notice,
  archive while she has the table open, a comment delete refused on the archived table, restore, archive with
  Undo, comment delete, resolve, reopen, comment edit, remove flag, Verify all, unverify.
- journey.the-renewals-folder-brings-new-files (26, actor.folder-watcher): Create page with files, start from
  documents sent, first columns, Google Drive folder pick, SharePoint off with no connection, better copy, a
  folder file removed, the watcher's 3 new and 1 changed, Add and read them, Update, archive (watching paused,
  watcher twice), restore, the file that arrived meanwhile counted new, archive again.
- journey.grace-reviews-supplier-msas-from-a-search (28, main flow): Home greeting, the search on Home
  (part 1), a Repository delete by the Legal Admin before Use these documents (part 6), first columns,
  reading, the message after reading, suggestions, order question sorting her view, the offer card, share
  and new people told, preview interrupted by Matt's remove with Undo, discard, remove, + Add column,
  Give Review and assign, the digest time (part 9) and the daily digest's review-table section (part 4).
- journey.grace-reruns-and-gives-the-table-a-rule (31): Save and re-run with its outcomes, Accept, Reject,
  rename through Edit column, Re-run one answer, Re-run column, Stop, an answer after a stop, Read the other N,
  instruction save and its re-run card, list, change (Not now), move and remove by chat, instruction
  remove, Restore this answer.
- journey.matt-changes-columns-and-answers-through-the-chat (16): add columns by chat, compare, a pressed
  suggestion (part 1) adding a column, rename and prompt change by chat, a bulk edit by chat.
- journey.matt-adds-documents-and-gives-out-rows-through-the-chat (20): counterparty not in the table and its
  Repository documents added, a named Drive folder, a draft beside the table, assign, unassign and a
  Review-giving assign by chat, re-run of a column and of one answer by chat.
- journey.grace-asks-clavia-on-home (15): a counterparty family, a name not found, a non-renewal draft, a
  company with no documents, files sent that carry on the request, the first-columns card, small talk and
  off-topic beside a table, a second table in the same chat, a switch by name, a search in that chat.
- journey.dana-views-and-priya-asks-beyond-review (20): View opens full width; sort, filter, hide, resize,
  wrap, show; a View person's comment and mention; Clavia pointing to controls; one document answered; a
  Review person told who can add a column; the assigned-to-you filter; a Review export; a Review person
  removed by Share, her rows unassigned and her link refused.
- journey.roger-adds-columns-on-a-table-he-is-not-shared (18, actor.legal-admin): Generate with Clavia,
  Write it yourself, Preview on 5, Preview again, Run all, Save and re-run with the verified tick, Re-run on
  the selection bar, an export emailed over 10,000 cells, a dates question.
- journey.sam-is-answered-without-a-review-table (4, actor.requester): the Non-legal greeting, a comparison
  answered in the chat, "put these in a review table", a shared chat's one line.
- Short walks: journey.a-template-start-opens-its-table (4), journey.a-search-from-the-create-page (2),
  journey.a-duplicate-reads-its-own-rows (4), journey.a-summary-of-every-document (2).

Every part-10 action (99) runs in at least one journey; all 81 part-10 start pairs run back to back; each of
the 8 part-10 important readers is interrupted (discard-preview, column.remove, comment.delete,
instruction.remove, row.add-from-a-folder-service, row.remove, row.remove-from-chat,
watched-folder.notice-changes). Every part-way row (`~legal-review-row.s.assigned`) of a part-10 action is
hung as an `also check`. 17 cited rules are still `unknown`; each is followed by "recommended" in the step.

## Requests to other owners
1. **rt-table-writer: K54 blocks 2.** `legal-review-table.delete` and `legal-review-table.archive` have no
   ripple row for `canvas.l.review-table`, which that link row's "if target deleted / archived" cells name
   (`legal-review-table.delete~canvas.l.review-table`, `legal-review-table.archive~canvas.l.review-table`).
2. **rt-table-writer: reads look missing.** `legal-review-table.archive`, `.restore` and `.delete` have
   `reads: []`, but archive and restore decide from the table's status
   (`legal-review-table.archive.r.only-an-active-table-is-archived`,
   `legal-review-table.restore.r.only-an-archived-table-is-restored`) and archive from its watched folders.
3. **rt-table-writer: `legal-review-watched-folder.notice-changes` reads only `[legal-review-row]`**, but it
   decides from the table's status and the folder's watching flag
   (`legal-review-watched-folder.notice-changes.r.only-while-watching`). `legal-review-table` and
   `legal-review-watched-folder` look missing from its reads.
4. **rt-chat-writer: `legal-review-chat.open-a-table` has `who_may: [actor.lawyer, actor.legal-admin]`**, yet
   what a Non-legal person sees on pressing a table's card in a chat shared with them is that page's text row
   `.t.only-the-legal-team-can-open-it` and the thing rule
   `legal-review-chat.r.a-table-in-a-chat-shared-with-non-legal-shows-one-line`. The Sam story runs
   open-a-table as the requester to show that line. Either add a case row for a Non-legal person on the
   action page, or say the line is not this action's.

## A `must be seen` that no rule says
5. **A Review or View person's mention that shares.** `legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view`
   (unknown) lets anyone who comments share the table with View by mentioning; `legal-review-table.share.r.who-shares`
   lets only the owner, Edit and Legal Admins share. The Priya story (step 14) has a Review person's Share and
   send add Lee with View, as the comment rule says. Owner: rt-reading-writer (comments) with rt-table-writer:
   say whether a Review or View person's mention may share.
6. **A comment delete on an archived table.** No rule on `legal-review-comment.delete` says it is refused while
   the table is archived; the Priya story (step 19) rests on
   `legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it`, which lists "a comment" among the
   refused changes. Owner: rt-reading-writer, if the comment page should say it too.
7. **A reading running when the table is archived** is q.legal-review-reading-when-the-table-is-archived. No
   story archives a table while a reading runs; every archive comes after the reading row has turned to the
   past tense.
8. **Who may press Stop** is open (q.legal-review-reading-who-may-stop): the stories only have the person who
   started a reading stop it.

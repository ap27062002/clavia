# Split of legal-review-row.add (2026-11-30)

Change note: prd/changes/open/chg.2026-11-30.split-row-add.md. Things a reviewer should look at:

1. **Split line.** The four started_by triggers and four started_from controls do not share all rules. They
   group by where the documents come from, as kind.legal-review-source already groups them: upload (the computer's
   chooser, a drop, files sent in the chat) and repository (Add from Repository, a search, named in the chat).
   The rules every add has (who may, rows at the end, the messages, reading the new rows, Not yet verified,
   only PDF, DOC and DOCX, scans, same file twice, lost answer, two at once) sit on legal-review-row.add-as-rows,
   with the duplicate and the Create page's Send, which bring documents of either source.
   Counts: add-from-the-computer 4 main (5 in all), add-from-the-repository 2 main (6), add-as-rows 7 main (14).
2. **Why not one page per control.** J9 blocks every live action no journey runs. The journeys run
   legal-review-row.add only after a search start, a chat add, a sent-documents start and a duplicate; no journey
   uses Upload files, a drop or Add from Repository on a table. So each new page takes the started_by trigger its
   source matches, and a journey step: search start and chat add -> add-from-the-repository, sent-documents start
   -> add-from-the-computer, duplicate -> add-as-rows. No journey step was added or reworded; only the action id
   in four steps changed.
3. **add-from-the-computer and add-from-the-repository have no link to add-as-rows.** Naming them in
   add-as-rows' started_by would need a journey running each then add-as-rows back to back (J4). They reach its
   rules through their rule words and case rows. Open: should the journeys get those steps?
4. **legal-review-reading.start is started_by add-from-the-repository** in place of legal-review-row.add,
   because the only journey that runs the add then the reading back to back is the chat add of Repository
   documents. The rule that starts the reading (add-as-rows.r.every-existing-column-read-new-rows) is on
   add-as-rows. kind.legal-review-reading.new-rows names all three.
5. **Verb `domain` for add-from-the-computer and add-from-the-repository.** As `create` actions, K109 asks each
   for a rule naming legal-review-row.f.assignee and f.unreadable in uses; only new-rows-start-not-yet-verified does,
   and it can be on one page. Their rows in legal-review-row's verb table read "add files from the computer" and
   "add documents from the Repository". They write only the fields their rules use (file, file-kind, source;
   source, repository-document); add-as-rows keeps the old page's full writes_fields and touches.
6. **Placement calls a reviewer may move** (each move keeps every page at or under 10 main rules):
   - owner-edit-and-legal-admins-add-documents (names Add files, the drop target and Add from Repository, and the
     server refusal for every add) is on add-as-rows; the two pickers' who-may and server-check rows point at it,
     except the Repository's who-may row, which names the-picker-lists-only-what-the-person-may-open.
   - a-document-gone-before-the-add-is-left-out is on add-from-the-repository (its words name Add N rows; the
     search-start journey also quotes it); add-as-rows' deleted-link row points at it, as the old row did.
   - only-pdf-doc-and-docx ("from every way of adding") and the three scan rules are on add-as-rows;
     pdf-doc-docx-only-anything-else (refused before upload) and the mixed pick are on add-from-the-computer.
   - files-added-computer-sharepoint-google-drive and files-stay-in-the-table-only are on add-from-the-computer
     (kind.legal-review-source.upload: files from the computer and files sent in the chat); SharePoint and Google
     Drive files are legal-review-row.add-from-a-folder-service, which cites them.
   - grace-uploads-three (an Upload files story) is on add-as-rows, where most of the rules it lists live.
7. **Rows added, not moved.** add-as-rows: one ripple row on legal-review-row.l.repository-document (copied from
   the old row), and case rows empty-input, bad-input, deleted-link (copied). The two picker pages: a full case set,
   copied where the old row fits, else reworded: computer empty-input is n/a (nothing picked, nothing added),
   computer deleted-link names legal-review-table.r.losing-access-closes-the-table-with-its-message (the old
   page's prose said an archived or deleted table refuses the whole add), read-cap drops the Repository clause,
   and both have changed-while-open -> legal-review-table.r.changes-by-others-show-live (K26 asks it of a
   non-create action started from a screen).
8. The open change note chg.2026-11-30.review-tables-feature keeps the old action id in its own rows, as the
   first split left it; rename_ids.py rewrote the moved ids there.

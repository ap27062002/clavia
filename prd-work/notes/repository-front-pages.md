# repository-front-pages

Wave 3 of the Repository part (plan-repository.md, §A first). Card: front-pages-writer. Depth and in
or out were already answered by Hitansh Chandra ("Full for all four"; §13 and the later items out),
so no batch was asked. Nothing under `.claude/` was touched.

## 1. Pages

Written (new):
- prd/part-6-vault/feature-repository-list.md, feature-repository-add.md, feature-repository-details.md,
  feature-repository-download-and-delete.md: depth full, 42 scope rows (30 in, 12 out; §2),
  journey steps, work with no screen, one load-and-cost question each (K86).
- prd/decisions/dec.2026-11-12.*.md, fifteen: repository-replaces-vault, repository-is-in-the-menu-now,
  no-end-date-shows-blank, repository-depth (two-way); a-deleted-document-is-gone-for-good,
  only-signed-files-enter-with-no-override, a-file-not-added-keeps-nothing, terminated-can-be-undone,
  documents-are-kept-seven-years-after-expiry, the-counterparty-list-is-stored-names,
  retention-starts-at-the-documents-end, type-is-one-of-seven-or-other, one-company-connection,
  an-erase-leaves-no-trace, one-repository-document-per-signed-document (one-way). Every one is
  decided_by Hitansh Chandra and quotes his request line.

Changed (only the rows the plan names):
- part-0-front/features.md: the count sentence (now twenty-three across seven parts), four feature
  rows, the "Whole parts" paragraph, and q.repository-depth (answered). The obj-lb-counterparty
  not-written row is unchanged.
- part-0-front/overview.md: four Features rows; "Agents, Vault and Projects" became "Agents and
  Projects"; one row for the Repository's later items; the last paragraph's part-6 sentence.
- part-0-front/actors.md: eight new rows (actor.docusign-connect, actor.ocr, actor.signature-check,
  actor.type-matcher, actor.field-extractor, actor.sharepoint-picker, actor.google-drive-picker,
  timer.repository-retention); one sentence each on actor.requester and actor.link-guesser.
- part-0-front/glossary.md: twelve words (word.repository, .repository-document, .counterparty,
  .counterparty-list, .document-field, .custom-field, .in-process, .document-status, .document-type,
  .document-source, .duplicate-document, .retention-erase).
- prd/README.md: the part-6 row (Repository) and the stale "only part-0 and part-4 hold pages" line.

Narrowed check on all of these: every blocking line is 0 except K13 (below) and J3, J4, J9
(journeys, the journey writer's).

## 2. Scope rows
list 13 (11 in, 2 out), add 10 (8 in, 2 out), details 14 (7 in, 7 out), download-and-delete 5
(4 in, 1 out): 42 rows, 30 in and 12 out. The plan's §A.5 said 45 (32 in, 13 out); the difference is
the plan's count, not a missing row: every row of §1.2 and §A.1 is written.

## 3. K13 blocks on legal-repository-document.erase-after-retention (needs the lead)

`timer.repository-retention` is defined in actors.md with "starts actions:
legal-repository-document.erase-after-retention", as plan §6 asks. K13 still fails: `ids.shape`
reads `timer.repository-retention` as an **action** id (thing `timer`), so check.py never puts the row
in `actors`, and K13 counts starters only from actor-shaped rows. CONTRACT.md names `timer.` as a book
id shape (K44), so this is a skill gap; the book's other timer, timer.editor-idle, is masked because
actor.editor-connector starts the same actions.

Options, none mine to take alone (the card says never rename a plan id):
1. Skill fix (smallest): `ids.py` RESERVED gains `timer`, shape `actor` (or K13 also reads rows of
   actors.md whose type is timer).
2. Rename to `actor.repository-retention-timer`: actors.md (mine) plus the erase page's
   `started_from` and `who_may` (repository-writer) and the change note (integrator).

## 4. For the integrator (change note chg.2026-11-12.repository-part)

- **Drop from `added`** the seven ids plan §A.1 dropped; K65 blocks on exactly these now (267 other
  rows have landed): dec.2026-11-12.the-counterparty-list-is-the-names-in-use,
  legal-repository-document.l.type, legal-repository-document.erase-after-retention~legal-repository-document.l.type,
  legal-template.update~legal-repository-document.l.type, screen.repository-connect-dialog,
  screen.repository-connect-dialog.connect, screen.repository-connect-dialog.cancel.
- **Add**: the six decisions of §A.1 (the-counterparty-list-is-stored-names,
  retention-starts-at-the-documents-end, type-is-one-of-seven-or-other, one-company-connection,
  an-erase-leaves-no-trace, one-repository-document-per-signed-document); scope rows
  feat.repository-details.scope.type-settings and feat.repository-download-and-delete.scope.erase-trace;
  q.feat-repository-list-load-and-cost, q.feat-repository-details-load-and-cost,
  q.feat-repository-download-and-delete-load-and-cost (each on its own feature page; the add one is
  already listed). The twelve glossary words are optional (the plan fixed no word id).
- **Stale `what` cells**: feat.repository-add.scope.connect still says "the connect dialog when a
  source is not connected yet" (now: only connected sources are offered; dec.2026-11-12.one-company-connection).
- actor.requester and actor.link-guesser (changed) are done.

## 5. For the rule owners (R17, report only)

Every decided rule these decisions change still names `dec.2026-10-27.pm-is-the-reference` (the thing
writer did this because the dec pages did not exist yet). They exist now, so each owner may move the
rule's `decision:` key to the decision listed below; K46 then stops asking for the floor's quote,
which they keep anyway. 23 R17 lines; the rows are each decision's `changes:` list.

## 6. Choices the plan did not fix, or that differ from it

- **`changes:` split to keep R38 at 0** (two decisions of one day on one row):
  dec.2026-11-12.repository-replaces-vault changes screen.repository-list only (the plan also listed
  the four feature ids, which dec.2026-11-12.repository-depth changes);
  dec.2026-11-12.repository-is-in-the-menu-now changes screen.rail, feat.repository-list.scope.menu-item
  and legal-repository-document.r.where-the-repository-sits;
  dec.2026-11-12.documents-are-kept-seven-years-after-expiry changes the keep rule and the keep row,
  and leaves legal-repository-document.c.past-retention to dec.2026-11-12.retention-starts-at-the-documents-end
  (the condition row names both decisions, so K68 passes).
- **K68 rows added beyond the notes**: delete.t.dialog; add-from-connection.t.sharepoint and
  .t.google-drive; check.t.not-signed; set-terminated.t.set-to-terminated and .t.set-back;
  legal-repository-field.history.none. Each names a rule its decision changes.
- **K66**: overview's "Agents, Vault and Projects" row became "Agents and Projects", and K66 then
  matched `pm/request-2026-10-31-composer-plus-menu.md` ("agents and projects"). The row now names
  dec.2026-11-12.repository-replaces-vault (why the Vault left it), which passes K66, but that decision
  does not settle whether Agents and Projects are out. **The lead should check that request**; the
  collision was there before, hidden by the old wording.
- The Repository later-items row on overview names dec.2026-11-12.type-is-one-of-seven-or-other and
  dec.2026-11-12.an-erase-leaves-no-trace for the two items those settled.
- Load and cost are main two-way questions with sizes as options (`who: [product, engineering]`),
  homed on each feature page; goals-duties-cost.md is not mine, so no target or Cost row was written.
  Once answered, its owner adds the targets and the feature's "5. Targets".

## 7. For the lead

- Plan §A.2 item 3: confirm with the person, in one line, that a names-only list in part-6
  (legal-counterparty-name) fits "No, leave it unwritten" (asked about OBJ_lb_counterparty). Default:
  it does. Not a book question.
- Skill notes (not filed): (1) K13 and `timer.` ids, §3. (2) K66 reads an overview "What it is not"
  row against every pm/ file, so dropping one word from an existing row can surface an old collision
  in a different request; the card could say to name the decision that changed the row.

## 8. K13 settled by rename (lead's call)

timer.repository-retention is now actor.repository-retention-timer on actors.md (same row, same
"starts actions"), with `old_ids: [timer.repository-retention -> actor.repository-retention-timer]`
there, and on feature-repository-download-and-delete.md and
dec.2026-11-12.documents-are-kept-seven-years-after-expiry.md. K13 is 0. Still naming the old id
(passes through old_ids, R15 lists it): erase-after-retention.md `started_from` and `who_may`
(repository-writer) and the change note (integrator). Skill row todo.k13-timer added to skills-todo.md.

## 9. Fix round after review round 1 (fix-round-repository-1.md), 2026-11-13

**New decisions** (decided_by Hitansh Chandra, dated 2026-11-13). Where an answer was wrapped in double quotes, each one quotes the card's question line:
- dec.2026-11-13.renewal-none-starts-the-clock-that-day (one-way; covers "From today" and "Yes, same as None"):
  changes r.renewal-off-auto-starts-the-clock-that-day, f.auto-renewal-ended-on, c.past-seven-years.
- dec.2026-11-13.every-newly-due-document-waits-a-day (one-way): changes r.a-newly-due-document-waits-a-day,
  f.erase-not-before, c.past-retention, erase-after-retention.r.a-newly-due-document-waits-a-day,
  erase-after-retention.r.a-hand-edit-into-retention-asks-first.
- dec.2026-11-13.signed-documents-are-fetched-like-intake (one-way; answers q.legal-repository-import-clavia-event-is-proven):
  changes legal-repository-import.r.signed-documents-are-fetched-like-intake, add-signed-in-clavia
  .r.a-signed-fetch-starts-the-checks, .r.each-envelope-lands-once, .r.only-docusign-may-start-it,
  the ripple row add-signed-in-clavia~legal-repository-import.l.envelope (K68), actor.docusign-connect.
- dec.2026-11-13.repository-messages-copy-intake (two-way; answers q.conv-messages-position-and-timing):
  changes conv.messages.r.repository-messages-copy-intakes.

**Updated decisions:**
- dec.2026-11-13.termination-after-expiry-keeps-the-clock: the question is now the "Any expired document"
  card, and the reason quotes that card's question line. changes: added c.past-seven-years; dropped
  set-terminated.r.termination-after-expiry-keeps-the-clock (removed id; r.the-seven-years-start-at-the-documents-end
  was already listed); dropped c.past-retention (the row names this decision, so K68 holds; this keeps R38 down).
- dec.2026-11-13.an-old-upload-is-erased-after-a-day: the old erase rule id is replaced by
  legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning (the rule
  that names it); c.past-retention dropped for the same reason; Why notes "After adding" and the newer
  decision.
- dec.2026-11-13.warn-before-an-edit-makes-it-due (R17): its rule a-hand-edit-into-retention-asks-first
  now names the newer decision, so it moved to dec.2026-11-13.every-newly-due-document-waits-a-day's
  changes; warn-before keeps the three t.erase-warning rows, and its Why says the timing changed.
  No `replaces:`: asking first still holds.

**Other pages:**
- actors.md: actor.docusign-connect is now "DocuSign status fetch", type program. It fetches like Intake,
  names the three engineering questions, and quotes `6ae5ad503687116aeda74a8d_5.json` "properties.automationIds.docusign"
  (a running line, which fixes R32). Note for the thing writer: Legal Intake, DocuSign Sync is v5 and runs
  every 60 minutes as a backstop beside DocuSign's webhooks, not every 15 minutes.
- The four load-and-cost questions are now `who: [engineering]`, and each ask quotes the card line the
  person answered "Dev team" to.
- feature-repository-add.md: the signed-in-clavia scope and work rows now say fetched, with no signature check.
- feature-repository-details.md: new out row feat.repository-details.scope.custom-field-edit-history
  ("We would be tracking these field edits using the activity feature being built later"). The
  change-history row was about the request's document history, so this got a row of its own.

**Checks:** `check.py --changed` on all touched pages: 0 blocking. R38 still reports two rows: c.past-seven-years
(renewal-none and termination, both asked for it) and s.past-retention (an-old-upload and termination,
already there before). The decisions agree.

**For the integrator:** add to the change note the four new decisions and
feat.repository-details.scope.custom-field-edit-history. Also file a skill-todo for r1.12.

**r1.12, left as the lead asked:** feat.repository-list is in at full depth, and no action page names
it as its home, because the list only reads and the book has no verb:read page. feat.intake-list and
feat.playbooks-list have the same gap. The lead treats this as book-wide. The integrator files a skill-todo:
"an in-scope list feature with no action page".

## 10. Correction: like Intake means Connect events plus an hourly fetch (2026-11-13)

- dec.2026-11-13.signed-documents-are-fetched-like-intake: `answers: []`, so it no longer answers
  q.legal-repository-import-clavia-event-is-proven, which goes back to engineering. Its options and chosen
  option now read: DocuSign Connect events, with an hourly status fetch as the backstop. Its reason quotes the
  sync's deploymentNotes line. The Why says the event-proof question is not answered here.
- actor.docusign-connect: "DocuSign Connect, and the hourly status fetch", type outside. It both sends
  Connect events and is read by the hourly fetch, and quotes the deploymentNotes line plus a running line.
  R32 reports the deploymentNotes quote, because it is a notes field; it is kept, as the coordinator asked.
- **For repository-import-writer:** q.legal-repository-import-clavia-event-is-proven still says
  `status: answered` and names this decision in its answer. Reopen it (open, one-way, engineering,
  default wait). legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it should go back to
  unknown, waiting on it.

## 11. Fix round after review round 3 (fix-round-repository-3.md), 2026-11-13

- r3.03: new one-way dec.2026-11-13.an-end-date-change-reworks-the-clock, decided by Hitansh Chandra.
  Its reason quotes "From the new expiry" and its card line. changes: [legal-repository-document.c.past-seven-years,
  legal-repository-document.f.auto-renewal-ended-on]. The thing writer and repository-writer had not written
  round-3 replies when I wrote it. No rule names the decision yet. If set-end-date gains a rule that clears
  f.auto-renewal-ended-on, the owner should name this decision in it, or tell the integrator to add it to
  `changes`. I left set-end-date.r.a-picked-day-is-the-end-date out: its screen text row t.set-to names it,
  so K68 would ask for that row too. R38 now also lists c.past-seven-years with three decisions of 2026-11-13,
  and they agree.
- r3.02: word.counterparty-list rewritten. Names are stored and never removed. Arriving and Intake names take
  an approximate match. A typed name adds nothing only on an exact match, case and spaces aside. Intake names
  join once submitted. It quotes the typed-name answer and "Only once the request is submitted".
- r3.06: feat.repository-download-and-delete.step.undo no longer says the delete is never sent. It names
  q.legal-repository-document-delete-when-the-browser-is-cut-off.
- The narrowed check on these three pages finds two blocks that are not mine: K03 and K72 on
  screens/part-6-vault.md. The import writer's screens page cites q.legal-repository-document-its-own-address,
  and the thing writer has not defined that question yet (r3.05).

## 12. Custom fields are a list in the document (2026-11-13)

- New one-way decision dec.2026-11-13.custom-fields-are-a-list-in-the-document, decided by Hitansh Chandra.
  It answers q.legal-repository-field-is-its-own-row. Its reason quotes "As per the design prototype" with
  its question line, "Its pushed, checked once", and the two proto:src/repository-data.js lines.
  changes: [legal-repository-document.f.custom-fields, legal-repository-field.r.custom-fields-are-a-list-in-the-document];
  both exist.
- **For repository-thing-writer (R17):** legal-repository-field.r.custom-fields-are-a-list-in-the-document
  still says `decision: dec.2026-10-27.pm-is-the-reference`. Set it to
  dec.2026-11-13.custom-fields-are-a-list-in-the-document.
- dec.2026-11-12.a-deleted-document-is-gone-for-good: dropped legal-repository-document.delete~legal-repository-field.l.document
  from changes. I also dropped legal-repository-field.l.document: that link is gone and is now an old id on the
  field page.

## 13. Failed-files summary and Retry (branch repository-failed-files-summary, 2026-11-13)

- feature-repository-add.md: new in-scope row feat.repository-add.scope.failed-files-summary. It quotes the
  request line and the three answers, and names the decision. New step feat.repository-add.step.retry
  (screen.repository-upload-progress.retry → legal-repository-import.retry). Load and cost are unchanged.
- New two-way decision dec.2026-11-13.failed-files-summary-and-retry, decided by Hitansh Chandra.
  answers: [], since no question asked this. changes: legal-repository-import.r.progress-is-one-card-per-batch,
  legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, .r.no-retry-for-a-file-not-signed,
  .r.passed-files-do-not-wait, legal-repository-import.retry.t.retry and
  legal-repository-import.retry~legal-repository-import.l.started-by (both added for K68; neither names another
  decision), and feat.repository-add.scope.failed-files-summary.
- Left out on purpose:
  - legal-repository-import.r.where-a-not-added-line-is-held: unknown (K60).
  - legal-repository-import.r.a-file-not-added-keeps-nothing and check.r.no-one-overrides-a-refusal: each keeps
    its own decision (R17).
  - legal-repository-import.s.in-process: it does not name this decision.
  - The retry screen controls: they do not name this decision either.
- The narrowed check on both pages shows 0 blocking. R17 lists nothing for this decision.

## 14. Fix round after review round-failed-files-1 (2026-11-13)

- dec.2026-11-13.failed-files-summary-and-retry:
  - `chosen` and its option now hold A, B, C and D: the summary appears only once every file has been
    checked, a retry runs every check again with the signature check included, a passing retry updates the
    card in place, and closing the finished card drops the failed files. "As a new attempt" is gone.
  - The reason quotes the request line, the three earlier answers, the four new answers, and the 2026-11-12
    line "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added.".
  - changes: progress-is-one-card-per-batch, check.r.a-retry-is-checked-in-full, retry.r.retry-is-a-new-attempt-from-the-start,
    .r.no-retry-for-a-file-not-signed, .r.only-the-uploader-retries, .r.passed-files-do-not-wait, retry.t.retry,
    retry~legal-repository-import.l.started-by, screen.repository-upload-progress.close,
    feat.repository-add.scope.failed-files-summary and feat.repository-add.step.retry.
  - Left out: check.r.no-one-overrides-a-refusal (it keeps its 2026-11-12 decision) and the unknown rules.
    keep.until-checked-then-with-its-document does not name this decision, so it is left out too.
- feat.repository-add.scope.failed-files-summary quotes A, B, C and D. The unquoted "Closing the card drops"
  and "as a new attempt" are gone.
- The narrowed check on both pages shows 0 blocking, and R17 lists nothing for this decision.

## 15. Failed-files summary grouped by reason (2026-11-13)

- dec.2026-11-13.failed-files-summary-and-retry:
  - `chosen`, its option and the question now describe the grouped card: one group per reason with a
    dropdown, Retry on the Could not be read group only, and Retry all and Skip at the bottom right.
  - The reason quotes the grouped sentence and the answers "No Retry", "Drop failed files, close card" and
    "Always, if anything can retry".
  - answers: [q.legal-repository-import-failed-files-summary-words] (answered, naming this decision).
  - changes: the per-file control screen.repository-upload-progress.retry is not listed. It is replaced by
    .reason-group, .retry-reason and .skip. Added the rules that now name the decision
    (r.the-failed-files-summary-words, retry.r.a-retry-that-fails-again, .r.retry-all, .r.focus-after-a-retry),
    and retry.t.retry-all for K68.
- feat.repository-add.scope.failed-files-summary is rewritten for the grouped card.
  feat.repository-add.step.retry now starts from screen.repository-upload-progress.retry-reason.
- The narrowed check shows 0 blocking.

## 16. After a retry (2026-11-13)

- dec.2026-11-13.failed-files-summary-and-retry:
  - `chosen` and its option: pressing Retry or Retry all closes the card. The retried files are checked
    again, once each, with every check. One short message then reports how many were uploaded and how many
    failed again, and a file that fails again is dropped. "Updates in place" is gone.
  - The reason quotes the after-retry line and the two new answers, and says they replace Updates in place.
  - answers: added q.legal-repository-import-retry-pressed-twice (answered on retry.md, from the same line).
  - changes: added retry.r.a-second-press-starts-nothing, retry.r.the-message-after-a-retry,
    retry.t.uploaded-successfully and retry.t.failed-again.
- feat.repository-add.scope.failed-files-summary is rewritten the same way.
- The owners had not added a newest notes section after about 25 minutes of waiting. So `changes` was built
  from their pages: every rule that names the decision is listed. The narrowed check shows 0 blocking.

---
id: chg.2026-11-13.repository-failed-files-summary
kind: change
title: The Repository's upload card sums up the files that failed, with Retry for a file that could not be read
status: open
---

# The Repository's upload card sums up the files that failed, with Retry for a file that could not be read

## 1. Why
Hitansh Chandra, for the PM team, asked for a summary of the files that fail an upload, with a way to
retry (`prd-work/pm/request-2026-11-13-repository-failed-files.md`). He then answered three
questions in chat. Files that pass are added as they pass. The summary is on the progress card, not
in a dialog. Only a file that could not be read gets Retry. A retry runs every check again as a new
import, so a file not signed by all parties still has no override and no retry
(`dec.2026-11-12.only-signed-files-enter-with-no-override`). The person's "skip" is the card's own
dismiss: closing the card drops the failed files, and nothing of them is kept on the server. The
decision is `dec.2026-11-13.failed-files-summary-and-retry`. No code exists for the Repository yet,
so the new action is `ours: no-code-yet`.

Five later answers settled the words, the number of retries, Retry all and focus. A later answer in
chat ("Grouped summary, in chat" in the request) changed the design, and each of its lines replaces
the earlier answer it conflicts with:
- The summary shows one group per reason, headed "X files couldn't be uploaded: <reason>" ("1 file"
  when there is one; this is our reading of the person's "X files couldn't be uploaded for abc
  reason"). Each group has a dropdown of the files that failed for that reason. This replaces the
  single heading with a line per file.
- Retry sits on the group, and only the "Could not be read" group has one. It retries every file in
  the group not yet retried; a file is still retried once only. The per-file Retry
  (`screen.repository-upload-progress.retry`) became `screen.repository-upload-progress.retry-reason`
  before this note was merged, so the note names only the new id; the screens page keeps the old id
  in `old_ids`.
- Retry all and Skip sit bottom right. Retry all shows whenever any file can still be retried. Skip
  drops the failed files and closes the card; the files that passed stay added and nothing is kept.
- After a keyboard Retry, focus moves to the next group's Retry, then Retry all, then Skip.

A last answer in chat ("After a retry, in chat" in the request) settles what follows a retry, and
replaces the earlier "Updates in place":
- Pressing Retry or Retry all closes the card, and it never opens again for those files. The
  retried files are checked again, once each, every check. Files not retried, such as the Not
  signed group, are dropped as the card closes, the same as Skip.
- When the retried files are done, one short message reports the result, the same kind of message
  as Intake's: "X files uploaded successfully", "N files failed again on retry", or both, in that
  order ("1 file" for one). Saying both is our reading of the person's line.
- A file that fails again is dropped: Retry is once only, and nothing is kept.
- With the card closed at the first press, `q.legal-repository-import-retry-pressed-twice` is
  answered. Whether the uploader sees retried files In process in the list is open
  (`q.legal-repository-import-a-retried-file-in-the-list`). `legal-repository-import.x.a-retried-file-passes`,
  which this note added, became `legal-repository-import.x.retry-closes-the-card`, so the note names
  only the new id.

## 2. Rows
59 added (1 action with 9 rules, 9 examples, 4 screen text rows, 1 ripple row and 14
case rows; 2 thing rules with 4 examples; 1 check rule with 1 example; 6 questions; 4 screen controls;
1 scope row and 1 journey step; 1 decision) and 20 changed, as the owners report them in
their notes and after the review fix rounds.

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.retry | added | part-6-vault/legal-repository-import/retry.md | the new action: the uploader sends a file Not added as unreadable through every check again, as a new import |
| legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | added | part-6-vault/legal-repository-import/retry.md | decided: a retry is a new import that runs every check from the start; never a skip |
| legal-repository-import.retry.r.no-retry-for-a-file-not-signed | added | part-6-vault/legal-repository-import/retry.md | decided: a file Not added as not signed by all parties gets no Retry |
| legal-repository-import.retry.r.passed-files-do-not-wait | added | part-6-vault/legal-repository-import/retry.md | decided: files that pass are added as they pass; nothing waits for a choice |
| legal-repository-import.retry.r.a-retry-that-fails-again | added | part-6-vault/legal-repository-import/retry.md | decided: a file is retried once only; a file that fails again is dropped and nothing is kept |
| legal-repository-import.retry.r.retry-all | added | part-6-vault/legal-repository-import/retry.md | decided: Retry all shows whenever any file can still be retried, retries every one, and closes the card |
| legal-repository-import.retry.r.a-second-press-starts-nothing | added | part-6-vault/legal-repository-import/retry.md | decided: the card closes at the first press, so there is no second press |
| legal-repository-import.retry.r.only-the-uploader-retries | added | part-6-vault/legal-repository-import/retry.md | decided: only the uploader sees the card and its Retry, so only they retry |
| legal-repository-import.retry.r.focus-after-a-retry | added | part-6-vault/legal-repository-import/retry.md | decided: before pressing, focus moves between group Retry, Retry all and Skip; after, the card is closed and focus goes back where it was opened from, or the list |
| legal-repository-import.retry.r.the-message-after-a-retry | added | part-6-vault/legal-repository-import/retry.md | decided: when the retried files are done, one message reports how many uploaded and how many failed again |
| legal-repository-import.retry.x.a-scan-read-on-the-second-try | added | part-6-vault/legal-repository-import/retry.md | example: a scan read on the second try |
| legal-repository-import.retry.x.a-sharepoint-file-copied-again | added | part-6-vault/legal-repository-import/retry.md | example: a SharePoint file copied in again |
| legal-repository-import.retry.x.an-unsigned-file-has-no-retry | added | part-6-vault/legal-repository-import/retry.md | example: an unsigned file has no Retry |
| legal-repository-import.retry.x.retry-pressed-twice | added | part-6-vault/legal-repository-import/retry.md | example: Retry pressed twice |
| legal-repository-import.retry.x.two-scans-retried-together | added | part-6-vault/legal-repository-import/retry.md | example: two scans retried together |
| legal-repository-import.retry.x.unreadable-twice | added | part-6-vault/legal-repository-import/retry.md | example: a file unreadable twice |
| legal-repository-import.retry.x.a-colleague-sees-no-retry | added | part-6-vault/legal-repository-import/retry.md | example: a colleague sees no Retry |
| legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry | added | part-6-vault/legal-repository-import/retry.md | example: a SharePoint file replaced before the retry |
| legal-repository-import.retry.x.retry-from-the-keyboard | added | part-6-vault/legal-repository-import/retry.md | example: Retry from the keyboard |
| legal-repository-import.retry.t.retry | added | part-6-vault/legal-repository-import/retry.md | screen text: Retry on the "Could not be read" group |
| legal-repository-import.retry.t.retry-all | added | part-6-vault/legal-repository-import/retry.md | screen text: Retry all |
| legal-repository-import.retry.t.uploaded-successfully | added, then removed by chg.2026-11-15.repository-upload-corner | part-6-vault/legal-repository-import/retry.md | screen text: "X files uploaded successfully" ("1 file" for one) |
| legal-repository-import.retry.t.failed-again | added | part-6-vault/legal-repository-import/retry.md | screen text: "N files failed again on retry" ("1 file" for one) |
| legal-repository-import.retry~legal-repository-import.l.started-by | added | part-6-vault/legal-repository-import/retry.md | keep: the new import names the person who retried |
| legal-repository-import.retry.k.who-may | added | part-6-vault/legal-repository-import/retry.md | case: who-may |
| legal-repository-import.retry.k.same-time | added | part-6-vault/legal-repository-import/retry.md | case: same-time |
| legal-repository-import.retry.k.call-fails | added | part-6-vault/legal-repository-import/retry.md | case: call-fails |
| legal-repository-import.retry.k.part-done | added | part-6-vault/legal-repository-import/retry.md | case: part-done |
| legal-repository-import.retry.k.empty-input | added | part-6-vault/legal-repository-import/retry.md | case: empty-input |
| legal-repository-import.retry.k.deleted-link | added | part-6-vault/legal-repository-import/retry.md | case: deleted-link |
| legal-repository-import.retry.k.changed-while-open | added | part-6-vault/legal-repository-import/retry.md | case: changed-while-open |
| legal-repository-import.retry.k.input-while-busy | added | part-6-vault/legal-repository-import/retry.md | case: input-while-busy |
| legal-repository-import.retry.k.outside | added | part-6-vault/legal-repository-import/retry.md | case: outside |
| legal-repository-import.retry.k.outside-value | added | part-6-vault/legal-repository-import/retry.md | case: outside-value |
| legal-repository-import.retry.k.server-check | added | part-6-vault/legal-repository-import/retry.md | case: server-check |
| legal-repository-import.retry.k.time | added | part-6-vault/legal-repository-import/retry.md | case: time |
| legal-repository-import.retry.k.copy | added | part-6-vault/legal-repository-import/retry.md | case: copy |
| legal-repository-import.retry.k.outside-must-not-hold | added | part-6-vault/legal-repository-import/retry.md | case: outside-must-not-hold; see legal-repository-import.check.r.what-the-outside-programs-may-keep |
| legal-repository-import.r.the-failed-files-summary-words | added | part-6-vault/legal-repository-import/00-about.md | decided: one group per reason, headed "X files couldn't be uploaded: <reason>", with a dropdown of its files |
| legal-repository-import.x.the-summary-for-two-files | added | part-6-vault/legal-repository-import/00-about.md | example: the summary for two files |
| legal-repository-import.x.two-files-fail-one-can-retry | added | part-6-vault/legal-repository-import/00-about.md | example: two files fail, one can be retried |
| legal-repository-import.x.retry-closes-the-card | added, then removed by chg.2026-11-15.repository-upload-corner | part-6-vault/legal-repository-import/00-about.md | example: Retry closes the card |
| legal-repository-import.x.the-scan-is-checked-again | added | part-6-vault/legal-repository-import/00-about.md | example: the scan is checked again |
| legal-repository-import.r.a-retried-file-shows-in-process-in-the-list | added | part-6-vault/legal-repository-import/00-about.md | unknown: the uploader sees a retried file In process in the list while it is checked again |
| legal-repository-import.check.r.a-retry-is-checked-in-full | added | part-6-vault/legal-repository-import/check.md | decided: a retried file goes through every check again, the signature check included |
| legal-repository-import.check.x.a-retried-scan-is-checked-again | added | part-6-vault/legal-repository-import/check.md | example: a retried scan is checked again |
| q.legal-repository-import-failed-files-summary-words | added | part-6-vault/legal-repository-import/00-about.md | answered: the summary's words, now one group per reason ("X files couldn't be uploaded: <reason>") |
| q.legal-repository-import-retry-how-many-times | added | part-6-vault/legal-repository-import/retry.md | answered: how many retries per file: once only |
| q.legal-repository-import-retry-all | added | part-6-vault/legal-repository-import/retry.md | answered: Retry all, whenever any file can still be retried |
| q.legal-repository-import-retry-pressed-twice | added | part-6-vault/legal-repository-import/retry.md | answered: the card closes at the first press, so there is no second press |
| q.legal-repository-import-retry-keyboard | added | part-6-vault/legal-repository-import/retry.md | answered: after a keyboard Retry, the next group's Retry, then Retry all, then Skip |
| q.legal-repository-import-a-retried-file-in-the-list | added | part-6-vault/legal-repository-import/00-about.md | open: does a retried file show In process in the list |
| screen.repository-upload-progress.reason-group | added | screens/part-6-vault.md | a reason group's heading, "X files couldn't be uploaded: <reason>"; opens or closes its dropdown of files |
| screen.repository-upload-progress.retry-reason | added | screens/part-6-vault.md | Retry on the "Could not be read" group: retries its files not yet retried and closes the card |
| screen.repository-upload-progress.retry-all | added | screens/part-6-vault.md | Retry all, bottom right, whenever any file can still be retried; closes the card |
| screen.repository-upload-progress.skip | added | screens/part-6-vault.md | Skip, bottom right: drops the failed files and closes the card |
| feat.repository-add.scope.failed-files-summary | added | part-6-vault/feature-repository-add.md | in: the card sums up the failed files by reason, with Retry on the "Could not be read" group, Retry all and Skip |
| feat.repository-add.step.retry | added | part-6-vault/feature-repository-add.md | journey step: press Retry on the "Could not be read" group |
| dec.2026-11-13.failed-files-summary-and-retry | added | decisions/dec.2026-11-13.failed-files-summary-and-retry.md | two-way: the summary on the card, Retry only for Could not be read, files added as they pass |
| legal-repository-import | changed | part-6-vault/legal-repository-import/00-about.md | the actions table gains retry |
| legal-repository-import.s.in-process | changed | part-6-vault/legal-repository-import/00-about.md | a retry enters it, as a new import |
| legal-repository-import.s.not-added | changed | part-6-vault/legal-repository-import/00-about.md | Not added stays final; a retry is a new import |
| legal-repository-import.s.mid-check | changed | part-6-vault/legal-repository-import/00-about.md | a retry enters it, as a new import |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | the end summary on the card, grouped by reason; Retry only for the "Could not be read" group; Retry, Retry all, Skip or closing closes the card and drops files not retried |
| legal-repository-import.r.a-file-not-added-keeps-nothing | changed | part-6-vault/legal-repository-import/00-about.md | nothing is kept on the server; a retry is a new import |
| legal-repository-import.r.where-a-not-added-line-is-held | changed | part-6-vault/legal-repository-import/00-about.md | the browser holds a retryable file, or its SharePoint or Google Drive place, until its retry is sent or the card closes |
| q.legal-repository-import-where-a-not-added-line-is-held | changed | part-6-vault/legal-repository-import/00-about.md | open, for engineering: where a not-added line is held; a retryable file is held in the browser until its retry is sent |
| legal-repository-import.history.none | changed | part-6-vault/legal-repository-import/00-about.md | names the retry |
| legal-repository-import.keep.until-checked-then-with-its-document | changed | part-6-vault/legal-repository-import/00-about.md | names the retry |
| legal-repository-import.check | changed | part-6-vault/legal-repository-import/check.md | started_by gains legal-repository-import.retry; a retried file is checked in full |
| legal-repository-import.check.r.no-one-overrides-a-refusal | changed | part-6-vault/legal-repository-import/check.md | no override and no skipped check; a retry of an unreadable file is a new attempt, see legal-repository-import.check.r.a-retry-is-checked-in-full |
| legal-repository-import.add-from-device | changed | part-6-vault/legal-repository-import/add-from-device.md | one line: a retried file is sent again from the browser's copy |
| legal-repository-import.add-from-connection | changed | part-6-vault/legal-repository-import/add-from-connection.md | one line: a retried file is copied in again through the company connection |
| screen.repository-upload-progress | changed | screens/part-6-vault.md | the card shows the failed-files summary once the batch is done |
| screen.repository-upload-progress.close | changed | screens/part-6-vault.md | closing a done card drops the failed files, with no way back |
| screen.repository-upload-progress.k.keyboard | changed | screens/part-6-vault.md | the card's keys, now with Retry and Retry all |
| screen.repository-upload-progress.k.how-records-open | changed | screens/part-6-vault.md | a summary line names a file, not a record |
| legal-repository-import.x.closed-while-running | changed, then removed by chg.2026-11-15.repository-upload-corner | part-6-vault/legal-repository-import/00-about.md | closing a card while files run now names what closing a done card drops |
| screen.repository-toast | changed | screens/part-6-vault.md | also shows the message after a retry: uploaded successfully, failed again |

**Rows this change also writes that have no id here.** Ana's story in `prd/journeys.md`
(`journey.ana-fills-and-corrects-the-repository`, now 28 steps: a scan that could not be read, the
summary once all files are checked, its retry, which closes the card, through every check to Added,
the message "1 file uploaded successfully", the unsigned draft dropped with the card, and the name stored in the counterparty list) and the control count on
`screens/part-6-vault.md` (83 controls, 21 naming an action). The journey id is not a book id that
K65 can see, so it is not listed in `changed`.

**Nothing is removed.** No new state: a retry makes a new import that enters In process, and Not
added stays final.

## 3. New and changed rows in full

```change
id: chg.2026-11-13.repository-failed-files-summary
why: the PM team asks for a summary of failed files on the upload card, with Retry for a file that could not be read
decisions: [dec.2026-11-13.failed-files-summary-and-retry]
added: [legal-repository-import.retry, legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.r.no-retry-for-a-file-not-signed, legal-repository-import.retry.r.passed-files-do-not-wait, legal-repository-import.retry.r.a-retry-that-fails-again, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.a-second-press-starts-nothing, legal-repository-import.retry.r.only-the-uploader-retries, legal-repository-import.retry.r.focus-after-a-retry, legal-repository-import.retry.r.the-message-after-a-retry, legal-repository-import.retry.x.a-scan-read-on-the-second-try, legal-repository-import.retry.x.a-sharepoint-file-copied-again, legal-repository-import.retry.x.an-unsigned-file-has-no-retry, legal-repository-import.retry.x.retry-pressed-twice, legal-repository-import.retry.x.two-scans-retried-together, legal-repository-import.retry.x.unreadable-twice, legal-repository-import.retry.x.a-colleague-sees-no-retry, legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry, legal-repository-import.retry.x.retry-from-the-keyboard, legal-repository-import.retry.t.retry, legal-repository-import.retry.t.retry-all, legal-repository-import.retry.t.failed-again, legal-repository-import.retry~legal-repository-import.l.started-by, legal-repository-import.retry.k.who-may, legal-repository-import.retry.k.same-time, legal-repository-import.retry.k.call-fails, legal-repository-import.retry.k.part-done, legal-repository-import.retry.k.empty-input, legal-repository-import.retry.k.deleted-link, legal-repository-import.retry.k.changed-while-open, legal-repository-import.retry.k.input-while-busy, legal-repository-import.retry.k.outside, legal-repository-import.retry.k.outside-value, legal-repository-import.retry.k.server-check, legal-repository-import.retry.k.time, legal-repository-import.retry.k.copy, legal-repository-import.retry.k.outside-must-not-hold, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.x.the-summary-for-two-files, legal-repository-import.x.two-files-fail-one-can-retry, legal-repository-import.x.the-scan-is-checked-again, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list, legal-repository-import.check.r.a-retry-is-checked-in-full, legal-repository-import.check.x.a-retried-scan-is-checked-again, q.legal-repository-import-failed-files-summary-words, q.legal-repository-import-retry-how-many-times, q.legal-repository-import-retry-all, q.legal-repository-import-retry-pressed-twice, q.legal-repository-import-retry-keyboard, q.legal-repository-import-a-retried-file-in-the-list, screen.repository-upload-progress.reason-group, screen.repository-upload-progress.retry-reason, screen.repository-upload-progress.retry-all, screen.repository-upload-progress.skip, feat.repository-add.scope.failed-files-summary, feat.repository-add.step.retry, dec.2026-11-13.failed-files-summary-and-retry]
changed: [legal-repository-import, legal-repository-import.s.in-process, legal-repository-import.s.not-added, legal-repository-import.s.mid-check, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.a-file-not-added-keeps-nothing, legal-repository-import.r.where-a-not-added-line-is-held, q.legal-repository-import-where-a-not-added-line-is-held, legal-repository-import.history.none, legal-repository-import.keep.until-checked-then-with-its-document, legal-repository-import.check, legal-repository-import.check.r.no-one-overrides-a-refusal, legal-repository-import.add-from-device, legal-repository-import.add-from-connection, screen.repository-upload-progress, screen.repository-upload-progress.close, screen.repository-upload-progress.k.keyboard, screen.repository-upload-progress.k.how-records-open, screen.repository-toast]
removed: []
```

The rows are written in full on the pages named in section 2. This note does not restate them.

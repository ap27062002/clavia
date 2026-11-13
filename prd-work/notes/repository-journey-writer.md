# repository-journey-writer notes (run of 2026-11-13)

Owner of the Repository stories in `prd/journeys.md` only: the section "The Repository stories
(part-6-vault)" and the three journeys under it. No other part's story was changed.

## What I wrote

| journey | actor | steps | what it holds |
|---|---|---|---|
| journey.kestrel-msa-from-ask-to-repository | actor.lawyer | 25 | the main flow across all seven parts with action pages (3, 1, 4, 9, 6, 2, 7): an ask in Submit with AI, the request's documents, a review, a rename and a delete while the envelope is out, the envelope landing, the event twice, a Repository delete with Undo then for good, a retry after the delete, and the DPA uploaded again by hand |
| journey.ana-fills-and-corrects-the-repository | actor.lawyer | 22 | upload of three files (one unsigned, one duplicate), a SharePoint folder while the list is filtered, Type, a custom field, Renewal and End date moving the status, a typed counterparty, Terminated and its undo, one download and a group .zip, Ben's delete while Ana has the page open, and the same file uploaded again |
| journey.lena-and-the-retention-erase | actor.legal-admin | 15 | old agreements uploaded past their 7 years, one brought back in force, one put into retention by a hand edit (warning confirmed), one terminated today, one deleted before the run, a DocuSign arrival, the erase, an edit refused on a page left open overnight, a hand edit cancelled at the warning, and the erase a second night |

Interruptions (J3): add-signed-in-clavia by legal-document.update, then legal-document.delete (part 4)
while the envelope is out; delete by legal-repository-document.add, then the repeated DocuSign event;
check by Ben's delete after Ana's edits, then her re-upload; erase by Ben's custom-field edit, then a
DocuSign arrival. The four the plan names are all in: a second user deletes while the first has the
details open (story 2, steps 18 and 19); an upload finishes while the list is filtered (story 2, steps
5 to 7); a DocuSign envelope completes twice and lands once (story 1, step 19); a hand edit that puts
a document past retention (story 3, step 5, and cancelled at step 14).

J counts for part-6, before and after: J3 4 -> 0, J4 9 -> 0 (8 after the change below), J7 1 -> 0,
J9 16 -> 0. J1, J2, J5, J6, J8 were 0 and stay 0. Narrowed `check.py --only K03`: 0 (file names are
in backticks so K03 does not read `budget.xlsx` as an id).

## A page changed while I wrote

legal-counterparty-name/add.md dropped legal-request.legal-intake-update-draft from `started_by` and
replaced `.r.a-draft-requests-name-joins` with `.r.a-drafts-name-joins-on-submit` part way through my
run. Story 1 now says the draft's name is not stored until the submit, and the submit's
legal-counterparty-name.add stores it. Start pairs went from 19 to 18.

## Requests for page owners

1. **repository-writer, legal-repository-document/erase-after-retention.md: `reads` misses
   legal-repository-document.** The erase decides from End date, Renewal and the termination date
   (legal-repository-document.c.past-retention), but `reads` is [legal-repository-field,
   legal-repository-import]. So journeys.py does not count set-end-date, set-renewal or
   set-terminated as inputs of the erase, though those are the changes most likely to go wrong
   before it (story 3 runs them anyway). Add legal-repository-document to `reads`.
2. **repository-writer and repository-import-writer: a document past retention on arrival.** An old
   signed agreement uploaded today that ended more than 7 years ago (story 3, step 3: four of five
   files) is erased by that night's run. No rule warns the uploader, and the warning
   (.r.a-hand-edit-into-retention-asks-first) covers only edits. Step 3 writes what the book says
   today ("nothing says tonight's run will erase them"). This looks like a missing rule and a
   one-way door (deleting data): warn on arrival, refuse, or erase as now. Suggest a question for
   the PM.
3. **repository-writer: terminating a document already past retention restarts its 7 years.** By
   c.past-retention and set-terminated~legal-repository-document.s.past-retention, marking Orion SOW
   2016 (expired 2017) Terminated today keeps it until 2033 (story 3, steps 6 and 15). A Legal user
   can keep any expired document 7 more years this way. Confirm it is meant.
4. **planner, repository-writer: "terminated more than 7 years ago" cannot be set up.** The plan's
   journey line asks for it, but set-terminated stores today's date and the add writes no
   termination date, so no action makes one. Story 3 uses documents that expired more than 7 years
   ago instead.
5. **repository-import-writer, legal-repository-import/00-about.md: an Added row under a filter.**
   .r.in-process-rows-are-the-uploaders-at-the-top says where an In process row sits under a filter,
   not what happens when it turns Added and does not match the filter. Story 2, step 7 writes what
   the filter rules imply: it leaves the top, is not shown, and the Status chip counts it. A rule or
   example would make that a book fact.
6. **repository-import-writer: "Uploading 1 files".** add-from-device's message is
   "Uploading N files. They show as In process until done." With one file it reads "1 files". Story 1,
   step 23 avoids quoting it. A singular wording or a note would settle it.
7. **repository-import-writer, legal-counterparty-name/add.md: `reads` is [].** It decides from the
   stored names (c.names-match against legal-counterparty-name). journeys.py does not count an
   action's own thing, so nothing changes in the checks, but `reads: [legal-counterparty-name]` says
   what it decides from. Also, legal-repository-document/add.md says the add starts the name add only
   for a name no stored name matches, while add.md on the name says each starter hands over every
   saved name and the name add decides. One of the two should change.
8. **part-4 owner (Intake), legal-activity/legal-intake-update-field.md:** no Intake control reaches
   the counterparty name (its page: thirteen of the twenty fields reach no screen), so the start pair
   legal-activity.legal-intake-update-field -> legal-counterparty-name.add can be run only by a direct
   call. Story 1, step 7 says "through Update Field". The import writer's relay (one sentence on
   update-field and on legal-intake-create-request saying they start the name add) is still owed.
9. **part-4 owner: no action page sends a DocuSign envelope.** `Legal Intake | Signing` has no page,
   so story 1 says in words when E-201 went out (step 12). The DocuSign completion is
   legal-repository-import.add-signed-in-clavia's actor only.
10. **part-1 owner:** chat-thread.request-thread is `status: removed`, so story 1 opens Submit with AI
    on chat-thread.ask (step 2). If Submit with AI's first message is not chat-thread.ask, tell me
    which live action it is.

## Steps resting on open questions

Each is written with the question's recommended answer, and the step names the rule:
- story 1, step 15: .r.the-request-document-is-gone (q.legal-repository-import-clavia-request-gone)
- story 1, step 16: .r.a-clavia-file-skips-the-signature-check (q.legal-repository-import-clavia-skips-the-checks)
- story 1, step 22: .r.a-retry-after-a-delete (q.legal-repository-import-clavia-after-delete)
- story 3, steps 12 and 15: .r.how-often-it-runs (q.legal-repository-document-erase-how-often), and
  the erase itself waits on q.legal-repository-document-where-files-are-stored

## Fix round 1 (2026-11-13)

J counts before and after the fix round: every J line was 0 before I changed anything and is 0
after. Narrowed K03 is 0. Every rule id the Repository stories cite exists (57).

Steps changed to follow the new rules:
- Story 1, step 18: the add hands every name to the list, and the list decides
  (.add.r.every-stored-name-goes-to-the-name-list).
- Story 1, step 23: "Uploading 1 file. It shows as In process until done." (.r.one-file-reads-uploading-1-file).
- Story 2, step 7: the Added rows stay in view under the Expired filter until the list reads again
  (.r.an-added-row-keeps-its-place-until-the-list-reads-again).
- Story 3, rewritten (15 steps): the four old files get the 24-hour warning on the card (step 2). Orion SOW
  2016 is terminated after expiry and keeps its clock (step 6). The first night's run skips every
  document added that day (step 12). The second night's run erases Birch Labs NDA 2016, Orion SOW 2016
  and Alpen Bank AG NDA 2014 (step 14). Ben's edit on the page he left open is refused on 15 Nov (step 15).

Requests 2, 3, 5 and 6 above are answered by the fix round. Part of 7 is answered too (the add hands
every name over). Request 1 (erase `reads`) is answered: the erase now lists legal-repository-document.

New request, **repository-writer**: Alpen Bank AG NDA 2014 is added at 10:00 on 13 Nov. Renewal None by
hand makes it due the same day, and the erase warning dialog says it goes "at the next retention run".
.r.an-old-upload-waits-a-day reads Created on alone, so that night's run skips it, and it goes a night
later (story 3, steps 5, 12 and 14). The warning's words and the run disagree for a document under 24
hours old. The page says whether a hand edit waits 24 hours is still being asked. Once that is
answered, say which one wins.

## Fix round after review round 1 (r1.14, r1.16), 2026-11-13

J lines: all 0 before and all 0 after. Narrowed K03 0. Every rule id cited (59) is defined on a live
page; the 7 old ids (R15) are replaced. The intro now says that a step resting on an open question
names the question.

- **Kestrel's story (26 steps):**
  - The MSA and the DPA now go out in two envelopes, E-201 and E-202.
  - Step 15: the MSA lands from DocuSign's Connect event (`.r.a-signed-fetch-starts-the-checks`). E-202, whose request document Ben deleted, lands nothing; the step waits on q.legal-repository-import-clavia-request-gone.
  - Step 16: no signature check (decided).
  - Step 19: the event comes again and the hourly fetch also reports E-201 signed; the envelope still lands once.
  - Steps 20 and 21: Ana deletes the Clavia copy, with Undo first, then for good.
  - Step 22: the next fetch adds nothing; waits on q.legal-repository-import-clavia-after-delete.
  - Steps 23 to 26: two files uploaded by hand, then the name list.
  - Step 12 names q.obj-lb-contract-review-clause-where-redline-work-is-saved.
- **Ana's story (24 steps):**
  - Step 5: the folder message counts only PDF, DOC and DOCX files, with the skipped-files warning.
  - Step 7: the Added rows leave the filtered list at once.
  - Step 9: the highlight shows only while the value is close; waits on q.legal-repository-field-how-close-an-edit-is.
  - Step 11: Today saves today as Intake does.
  - Steps 12 and 13: a typed approximate name ("Alpen Bank") is stored new.
  - Steps 14 and 15: a typed exact name ("  orbit LTD") adds nothing.
  - Step 19: the .zip's contents follow the new counterparty. Old steps 16 to 22 are now 18 to 24.
- **Lena's story (17 steps):**
  - Steps 2 and 3: the warning shows after adding, and erase-not-before is 24 hours after the add.
  - Step 4: the End date is cleared with Clear.
  - Step 5: Renewal goes from Auto to None, the 7 years start today, and there is no warning.
  - Step 6: a termination after the End date keeps the clock.
  - Step 12: the first night skips everything.
  - Steps 13 and 14: an edit warning saying "erased in 24 hours", cancelled at step 13 and confirmed at step 14.
  - Step 15: the second night erases the two uploads.
  - Step 17: a third night erases the edited document.
  - The `also check` line drops set-renewal: no step sets Auto on a document waiting for the erase.

The repository-writer request from fix round 1 (warning words against the 24-hour wait) is settled by the one 24-hour rule.

## Fix round after review round 2 (r2.01, r2.02, r2.12), 2026-11-13

J lines are 0 before and after. Narrowed K03 is 0, and no R15 item names journeys.md. All 59 rule
ids cited exist. Steps changed:
- Kestrel step 8: names q.legal-repository-document-counterparty-fuzzy-score (is "Holdings" too far away to count as a match?).
- Kestrel step 17: names the same question (the arrival match must not take Kestrel Freight Holdings).
- Ana step 14: "  orbit LTD" takes the stored spelling Orbit Ltd (legal-repository-document.r.a-typed-name-near-one-in-use).
- Lena step 2: the 7 years are counted from the day after the End date.
- Lena step 6: Orion SOW 2016's clock now runs from 1 Oct 2017, the day it expired.

The other dates in Lena's story still hold under c.past-seven-years, which now counts from the day
after the End date:
- Orbit MSA 2015 is past from 1 Apr 2025.
- Birch Labs NDA 2016 is past from 1 Jul 2024.
- Ben's typo of 31 Dec 2017 is past from 1 Jan 2025.
- Alpen Bank AG NDA 2014 counts from 13 Nov 2026, the day Renewal left Auto.
No erase step moves.

## Last fix round (fix-round-repository-3.md), 2026-11-13

J lines are 0 before and after. Narrowed K03 is 0, and no R15 item names journeys.md. All 61 cited
rule ids exist. Steps changed:
- **Kestrel step 20:** whether Ben's open list ever lost the row now names q.legal-repository-document-delete-when-the-browser-is-cut-off (.delete.r.when-the-delete-is-made). The decided Undo outcome is kept.
- **Kestrel step 21:** the old-address check now names q.legal-repository-document-its-own-address. The decided gone-for-good outcome is kept.
- **Lena step 14:** the End date change re-works the clock from the new expiry, 1 Apr 2018 (legal-repository-document.r.an-end-date-change-reworks-the-clock).

No step changes an End date after Renewal left Auto (Alpen Bank AG NDA 2014) or after a termination
(Orion SOW 2016), so no other step moves. Kestrel step 3 already says a draft's name joins only on
submit.

## Rebase: DocuSign Sync every 20 minutes (fix-round-repository-rebase.md §1), 2026-11-13

"Hourly" is now "every 20 minutes" in three places:
- the intro line on the status fetch;
- Kestrel step 19, whose wait is now until the next 20-minute fetch, looking every 5 minutes, up to 25;
- Kestrel step 22, with the same wait.
J lines are all 0, and all 61 cited ids exist.

## Failed-files summary and retry (branch repository-failed-files-summary), 2026-11-13

Before my edit, J9 was 1 (legal-repository-import.retry ran in no journey). After it, every J line is 0 and K03 is 0.
All 68 cited rule ids and all 12 cited question ids exist on this branch, and no #555 id is cited.

Steps changed in Ana's story, now 27 steps:
- **Step 1:** a fourth file, `Acme MSA scan.pdf`.
- **Step 2:** the scan Could not be read when text recognition does not answer twice; the step names q.legal-repository-import-a-step-fails. Files that pass are added as they pass.
- **Step 3:** the summary on the card. The scan offers Retry; the unsigned draft offers none; there is no Retry all with only one retryable file. The step names q.legal-repository-import-failed-files-summary-words for the heading.
- **Steps 5 to 7 (new):** legal-repository-import.retry, then check (every step again, signatures included), then the add; the scan is Added. The retry names q.legal-repository-import-where-a-not-added-line-is-held.
- **Step 7:** closing the card drops the unsigned draft's line, with no way back.
- **Old steps 5 to 24** are now 8 to 27, with their text unchanged.

Request for **repository-import-writer:** legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start starts legal-repository-import.check, but check.md's `started_by` does not list legal-repository-import.retry. Adding it gives the start pair retry -> check, which story 2 already runs back to back (steps 5 and 6).

## Fix round after the failed-files review (r1.16; answers B, C, D), 2026-11-13

J lines are 0 before and after. K03 is 0. All 69 cited rule ids and all 13 question ids exist on this branch.

Steps changed in Ana's story, now 28 steps:
- **Step 3:** the summary shows only once all four files are checked (B). The absent Retry all names q.legal-repository-import-retry-all.
- **Step 6:** the retry runs every check from the first, signatures included (D, legal-repository-import.check.r.a-retry-is-checked-in-full).
- **Step 7:** the card updates in place: the scan leaves the summary, its line reads Added, the result reads "3 added · 1 not added", and the summary counts only the unsigned draft (C). Closing the finished card drops the draft.
- **Step 8 (new):** legal-counterparty-name.add stores Acme Corp (r1.16).
- **Old steps 8 to 27** are now 9 to 28.

The retry -> check start pair is now on check.md, and steps 5 and 6 run it back to back.

## Summary words, single retry and Retry all decided (2026-11-13)

J lines are 0 before and after. K03 is 0. Every cited id exists.
- **Step 3:** the heading is "2 files couldn't be uploaded" and the lines read "Acme MSA scan.pdf: Could not be read" and "Orbit SOW draft.docx: Not signed by all parties" (legal-repository-import.r.the-failed-files-summary-words). Retry all is absent by legal-repository-import.retry.r.retry-all, since only one line can be retried. The step no longer names the two answered questions.
- **Step 6:** the retried scan passes, so nothing retries a file twice (legal-repository-import.retry.r.a-retry-that-fails-again). The story has one retry step (step 5).

## Summary grouped by reason (2026-11-13)

J lines 0 before and after; K03 0; every cited id exists. Step 3: two reason groups with dropdowns (Could not be read with Retry; Not signed by all parties without), Retry all and Skip bottom right. Step 5: the group Retry. Step 7: the scan passes, its group and Retry all go, "3 added · 1 not added", then Skip closes the card and drops the draft.

## Retry closes the card (change-failed-files-after-retry.md), 2026-11-13

J lines are 0 before and after. K03 is 0. All 74 cited rule ids and 12 question ids exist; no "updates in place" or "3 added · 1 not added" wording is left.
- **Step 5:** the group Retry closes the card for good, the unsigned draft is dropped with it, and the scan is sent again from the first step.
- **Step 6:** the scan is checked in full and passes. Its In process row names q.legal-repository-import-a-retried-file-in-the-list.
- **Step 7:** "Acme MSA scan" is added and the message reads "1 file uploaded successfully" (legal-repository-import.retry.r.the-message-after-a-retry). There is no Skip step.

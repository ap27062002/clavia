# Fix round after review round 1 (Repository)

Lead: the coordinating session. Sources: `prd-work/review/round-repository-1.md` (findings r1.01-r1.25) and the section "Question cards in chat, round 4, 2026-11-13" at the foot of `prd-work/pm/request-2026-11-12-repository.md` (the person's answers, quoted as `pm:request-2026-11-12-repository.md "<words>"`, decided by Hitansh Chandra).

Each owner fixes only its own pages. Where a fix needs another owner's row, write it in your notes and name the row id. Run `check.py prd --changed <page>` on every page you touch. Never edit `.claude/`.

## Round 4 answers, in plain words

1. **90 days** is confirmed ("Yes, 90 days"). Quote it on the End date windows rule; R22 and r1.15 clear.
2. **Every document that becomes due waits 24 hours**, whether by an old upload or by an edit ("24 hours, like uploads"). One rule: a document that enters past retention, by its add or by a person's edit, is erased at the first run 24 hours or more after that moment. The edit warning says "it will be erased in 24 hours". This settles r1.03 and r1.25.
3. **The old-upload warning shows after adding**, on the progress card, with nothing to confirm ("After adding"). This settles the "if user still does it" half of r1.05. The other half of r1.05 still needs fixing: the warning must test the document's retention without the 24-hour clause, or it never fires.
4. **One file reads "Uploading 1 file. It shows as In process until done."** ("'Uploading 1 file…'"). Decided.
5. **A row that turns Added and no longer matches the uploader's filter disappears at once** ("Disappears at once"). This is not the recommended option.
6. **A typed counterparty name** ("When user is typing the relevant search option from the list dropdown appear..."): while the person types, names from the list that match show in the dropdown. They can click one to pick it, or press Enter or click outside the box to save what they typed. If what they typed is an exact match of a stored name, no new name is stored. If it only approximately matches, it is stored as a new name. This is not the recommended option, and it differs from the arrival-time match, where an approximate match takes the stored name. Both rules stand: arrival is automatic, typing is the person's choice.
7. **The End date calendar gets a Clear link** ("Yes, a Clear link"). Clearing makes the End date blank again, which makes the document Active unless Terminated, never Expired, and takes it out of retention counting from that date. Add a control on the screens page.
8. **Keys: standard** ("Standard keys"). Arrows move, Enter picks, Escape closes without a change, and focus returns to the control that opened the menu, matching Intake.
9. **Messages copy Intake** ("Copy the same behaviour as intake"). Repository messages, the deleted one with Undo included, use the same component, place and timing as Intake's. This **replaces** the earlier "5-7 seconds" answer for the Repository: the Undo window is Intake's timing. Do not make any rule about other parts' messages. This settles r1.01: conv.messages must not claim one timing for the whole app.
10. **Termination after the End date never moves the clock** ("Any expired document"). Any document terminated after its End date keeps its 7 years from the End date. Only a termination before the End date starts the 7 years from the termination date. This confirms what the book wrote and settles r1.02: quote this line on the rule and on dec.2026-11-13.termination-after-expiry-keeps-the-clock.
11. **Renewal Auto to None starts the 7 years from that day** ("From today"). An auto-renewing document is in force until the day its Renewal is set to None. If its End date has passed, it expires that day, and its 7 years count from that day. This settles r1.04, and it needs a one-way decision page.
12. **Fuzzy counterparty matching: the dev team decides the score** ("Dev team decides the score"). Keep the decided parts of `c.names-match`. Open one engineering question (one-way, because it decides which names merge in stored data) for the similarity score, and say "most used" counts Repository documents and Intake requests carrying the name. This settles the build half of r1.08. The added endings (Limited, LLC, GmbH, AG, Corp) stay only if marked `ours: yes`, or else go into that question.
13. **Highlight after an edit** ("If the value does not change by much then we can show in the highlighted passage..."): if the edited value is still close to the value read from the document, clicking it highlights the passage. If it changed a lot, nothing is highlighted. How close is not said: open one two-way question for engineering, recommended a 70% text similarity. Edit history is out of scope; it comes with the later activity feature, so add one out scope row.
14. **The calendar's Today link only moves to this month** ("Clicking 'Today' only scrolls the calendar..."). Picking a day saves. Every Repository calendar and date picker must match the Intake fields' date picker: point at Intake's rows with `see`. This is not the recommended option. Change both Today-link rules (custom date and End date).
15. **Clicking the date a field already holds does nothing** ("No, nothing happens"). Decided.
16. **A DocuSign document's In process row is seen by no one** ("No one"). It appears once Added. Decided.
17. **A picked folder's progress card** ("Just say uploading x files..."): the start message counts only the PDF, DOC and DOCX files, and a warning line says the other files were skipped because they were not PDF, DOC or DOCX. This is not the recommended wording.
18. **A second upload gets its own card** ("Its own card"). Decided.
19. **DocuSign documents are fetched, the way Intake fetches its envelopes' status** ("...continuously fetch the status of the documents / envelope sent for signature..."). So `legal-repository-import.add-signed-in-clavia` is started by a status fetch, the same way Intake learns an envelope is signed, not by an incoming DocuSign event. Find Intake's existing fetch action or actor in part-4 and the book's DocuSign decisions, and point at it. The person hands three things to the dev team: never adding a duplicate on repeated fetches, never fetching again an envelope whose document was deleted, and not fetching an envelope whose Intake request or document was deleted ("it should not be fetched ideally"). Those are engineering questions, each with the person's line in it.
20. **A DocuSign document skips the signature check** ("No need as we are fetching the status and then uploading"). Decided.
21. **Load and cost: the dev team** ("Dev team"). The four load-and-cost questions move to `who: [engineering]`.

The fetch (19) also changes the question `q.legal-repository-import-clavia-event-is-proven`: with Clavia fetching from DocuSign, there is no incoming event to forge. Re-word it as an engineering question about the fetch's credentials, or mark it answered by the fetch if the book's Intake pages already cover that, and say which.

## By owner

### repository-thing-writer (the four 00-about pages)
- Answers 1, 2 (the condition), 5, 6, 8 (r.the-keys-the-request-does-not-give), 10 and 11 (retention start), 12, 13, 16, and 19 (import thing rules).
- Findings r1.03 and r1.04 (the condition side), r1.07, r1.08, r1.09, r1.10, r1.11 (the rules side), r1.19, r1.20, r1.21 and r1.22.

### repository-writer (legal-repository-document action pages, kinds pages)
- Answers 2 (erase timing and the edit warning text "erased in 24 hours"), 7 (set-end-date's Clear rule; ask the import writer for the control id), 10 (set-terminated), 11 (set-renewal), and 14 (End date Today link).
- Findings r1.03, r1.06, r1.17, r1.18, r1.24 and r1.25.

### repository-import-writer (legal-repository-import, legal-repository-field and legal-counterparty-name action pages; screens/part-6-vault.md; conventions/messages.md)
- Answers 3, 4, 7 (Clear control on the End date calendar; send its id to repository-writer), 8 (screen keyboard rows), 9 (conv.messages: the Repository uses Intake's messages; drop any whole-app claim; fix the today rule's "same timing whatever screen"), 14 (custom date Today link; every calendar `see` Intake's date picker), 15, 17, 18, 19 (add-signed-in-clavia started by the fetch; the three engineering questions), and 20.
- Findings r1.01, r1.05 and r1.11 (screen rows).

### repository-front-pages (feature pages, part-0-front, README, decisions)
- Decision pages: update `dec.2026-11-13.termination-after-expiry-keeps-the-clock` to quote "Any expired document". New one-way decisions, each `decided_by: Hitansh Chandra`, with `changes:` taken from the owners' notes once they report:
  - `dec.2026-11-13.renewal-none-starts-the-clock-that-day` (answer 11)
  - `dec.2026-11-13.every-newly-due-document-waits-a-day` (answer 2; it `replaces` nothing, but check its rows against dec.2026-11-13.an-old-upload-is-erased-after-a-day)
  - `dec.2026-11-13.signed-documents-are-fetched-like-intake` (answer 19)
  - `dec.2026-11-13.repository-messages-copy-intake` (answer 9; two-way)
- actors.md: `actor.docusign-connect` now fetches status; it does not push an event. Point at Intake's fetch. Fix R32.
- The four load-and-cost questions: `who: [engineering]`, with the person's "Dev team" line.
- Out scope row: edit history of custom fields comes with the later activity feature (answer 13).
- Finding r1.12 (an in-scope feature with no action page): follow how `feat.intake-list` and `feat.playbooks-list` are written today. The lead treats this as book-wide, not part of this run. Write it in your notes; the integrator files a skill-todo.

### repository-journey-writer (after the four above report)
- Findings r1.14 and r1.16: update Lena's story for the one 24-hour rule, the From-today rule and the Clear link; the Kestrel story for the fetch; and the Ana story for a typed name and a row that disappears under a filter. Mark steps that rest on an open question as such.

### repository-integrator (last)
- Findings r1.13 and r1.23, and update the change note for every new id. File skill-todo rows for r1.12 (an in-scope list feature with no action page) and r1.15 (K47 cannot quote a request table row).

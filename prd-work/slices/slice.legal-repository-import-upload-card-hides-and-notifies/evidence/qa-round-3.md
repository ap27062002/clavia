---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
ticket: LB-906
pr: 835
date: 2026-11-23
---

# QA round 3 (Atlas LB-906, 22 Nov): what came back, and which task it falls under

Every point is a code miss against a task this slice already planned. No rule, decision or proof
row changes, so S1 to S5 stand as they are.

| QA point | task | cause | fix |
|---|---|---|---|
| 2. The time left stayed at "About 1 min left" for 10 minutes | task:card-words-time-left-and-rebuilt-source | the guess counted files in process, and passed files are held as in process until the batch ends (the agreed hold-until-end), so it never fell | re-guessed from the bar's pace since the card first saw the server batch, counted down between reads (`secondsLeft`, `Eta`) |
| 3. The finished card's Close is unreadable on hover | task:look-values-in-the-stylesheet | `.pb-btn:hover` painted the light tint under white words | Close darkens to `--rail-bg-active-solid` on hover |
| 4. Notice: laptop mark, "status" not bold | task:notice-shows-top-right-with-status-and-x, task:look-values-in-the-stylesheet | the notice reused the device-upload source mark | upload arrow 18px #6B6862; "status" 600 |
| 5. Card × is 20px | task:card-has-a-round-x-that-hides-it | look value missed | 22px |
| 6. "View all N files" grey, not in line | task:details-reasons-first-five-then-view-all | look value missed | #1A1A18, indented 24px, in line with the file names |

Not in this slice: QA point 1, Word files held at Extracting fields, is the backend Check
automation (handed to the backend owner on the ticket).

Evidence: unit tests (repositoryImport.test.ts, the time-left guess incl. a resumed card), and a
browser read on the local dev server of the real card and notice components with fake batch data:
time left moved on countdown and on the bar's pace; × 22×22; notice arrow 18px #6B6862, text 13px,
status 600; Close hover #16301F with white words; View all's text left edge equal to the file
names'. A logged-in upload on QA is still to be run.

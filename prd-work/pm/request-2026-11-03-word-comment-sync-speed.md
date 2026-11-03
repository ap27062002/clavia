---
who: Apoorva Ankit
date: 2026-11-03
kind: request
part: part-4-requests
source: Atlas LB-422, filed by her under LB-270 (Intake QA), priority Urgent, with a screenshot of the request page's Comments pane
---

# Request: Word comments take too long to reach the app

The PM's words, as given, in order (the ticket's title; the ticket has no other text):

The comments sync between word and app takes a lot of time

## What this says, read plainly

1. **The wait the book settled on 2026-11-01 is too long in use.** dec.2026-11-01.sync-timing-matches-the-code
   had the pull direction wait for the 10-minute idle window. Measured on the file behind her
   screenshot: a comment made in Word at 13:48:24 UTC was a Clavia thread at 14:01:45 UTC, 13 minutes
   later (the 10-minute window plus the 5-minute timer).
2. **It is about comments.** The screenshot shows the Comments pane and one comment that came from
   Word; nothing in it is about Word's text becoming a version.

## What the PM did not say, and must not be read into this

- Nothing here changes when Word's text becomes a version "Edited in Word"; that is
  legal-document.reclaim-as-version's own 10-minute window, decided separately
  (q.legal-document-reclaim-idle-minutes).
- Nothing here names a number. "About a minute" is the developers' reading of "a lot of time",
  recorded on dec.2026-11-03.word-comments-come-back-at-the-next-sync for her to confirm.

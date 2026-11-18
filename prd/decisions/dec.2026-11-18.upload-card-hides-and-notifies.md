---
id: dec.2026-11-18.upload-card-hides-and-notifies
kind: decision
title: The upload card's × hides it until the upload ends, and a top-right notice says when it ends out of the card's sight
status: agreed
---

# The upload card's × hides it until the upload ends, and a top-right notice says when it ends out of the card's sight

## 1. Question
The card said "We'll notify you when it's done" but only the card itself turned to "Processing
completed". Can the uploader put the card away while an upload runs, and how are they told it ended?
And how does Upload details lay out a long list while the upload runs?

## 2. Choice

```decision
id: dec.2026-11-18.upload-card-hides-and-notifies
question: Can the uploader hide the running card, how are they told an upload ended, and how does Upload details lay out a long list while it runs?
options: [a round × hides the card until the upload ends; a top-right notice "Upload process completed · Check status" shows when it ends away from the list or with the card hidden; Upload details has a fixed height, failures first, five files then View all, and reason marks | the card cannot be hidden, and only the card turning to Processing completed tells the uploader | the × hides the card only until the uploader leaves and comes back]
chosen: a round × hides the card until the upload ends; a top-right notice "Upload process completed · Check status" shows when it ends away from the list or with the card hidden; Upload details has a fixed height, failures first, five files then View all, and reason marks
reason: Hitansh Chandra wrote it in chat on 2026-11-18, pm:request-2026-11-18-repository-upload-together-and-notice.md "When the uploader presses × on the card while the batch is processing, the system shall hide the card and carry on processing; the card stays hidden until the batch ends." and pm:request-2026-11-18-repository-upload-together-and-notice.md "Yes, I prefer this." and pm:request-2026-11-18-repository-upload-together-and-notice.md "a notice with an upload mark reading "Upload process completed · Check status", where "status" is a link, plus ×."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-18
answers: []
changes: [legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.hiding-the-card, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.the-upload-notice, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.x.priya-hides-the-card, legal-repository-import.x.the-notice-on-intake, legal-repository-import.x.the-notice-on-the-list, legal-repository-import.x.no-notice-with-the-card-open, legal-repository-import.x.details-while-it-runs, screen.repository-upload-progress.hide, screen.repository-upload-details.view-all, screen.repository-upload-notice, screen.repository-upload-notice.status, screen.repository-upload-notice.close]
may_change_if: the PM team wants Cancel reachable after the card is hidden, or the notice to time out
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-18, from his design review of the
same day, recorded on Atlas LB-906 and the board
(prd-work/pm/request-2026-11-18-repository-upload-together-and-notice.md). It is two-way: it stores
nothing new and changes only what the uploader sees.

In plain words:
- while an upload runs, a round × sits on the card's corner, with the tooltip "Close. We'll notify once completed";
- pressing it hides the card and cancels nothing; the card stays hidden until the upload ends, even
  after leaving the list and coming back, so Cancel is out of reach once it is hidden;
- without the ×, leaving for any page or tab of the app and coming back shows the card again, as before;
- when an upload ends while the uploader is away from the list, or hid the card, a top-right notice
  reads "Upload process completed · Check status"; "status" opens the list with the finished card;
- with the card open on the list there is no notice; a cancelled upload raises none;
- the time-left line loses "· We'll notify you when it's done";
- Upload details keeps one height, lists failures first with a red or amber mark, then the files
  still being checked, five at first with View all.

The brief's own section 2 said coming back "shows the card again, with Cancel"; his answer chose the
other way, and the rule follows the answer.

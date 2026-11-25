---
id: dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card
kind: decision
title: A reload of the Repository list shows a hidden upload card again
status: agreed
---

# A reload of the Repository list shows a hidden upload card again

## 1. Question
The uploader hid the running upload card with its ×. She reloads the Repository list while the
batch still runs. Does the card stay hidden until the batch ends, Atlas LB-906 round 4?

## 2. Choice

```decision
id: dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card
question: Does a hidden upload card show again when the uploader reloads the Repository list while the batch still runs?
options: [it shows again at the step reached, with its ×, Cancel and Show progress; it stays hidden until the batch ends, as before]
chosen: it shows again at the step reached, with its ×, Cancel and Show progress
reason: Hitansh Chandra asked for it in his QA comment on Atlas LB-906, 2026-11-24 (pm:request-2026-11-24-repository-upload-qa-round-4.md, point 4). His words name a reload of the Repository page only, so leaving the list and coming back with no reload, and a reload of any other page, keep the card hidden, and the notice there works as before.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-25
answers: []
changes: [legal-repository-import.r.hiding-the-card, legal-repository-import.r.the-card-shows-on-the-list-only]
may_change_if: Hitansh Chandra wants any reload, or coming back with no reload, to show the card too
```

## 3. Why
A hidden card left the uploader no way back to Cancel or Show progress before the batch ended.
A reload of the list is the plain way back. The notice keeps its job wherever the card cannot be seen.

---
id: dec.2026-11-16.the-add-in-file-is-made-only-over-https
kind: decision
title: The add-in file is made only from a page served over https
status: agreed
---

# The add-in file is made only from a page served over https

## 1. Question
Office loads add-ins over https only, and `app/scripts/word-manifest.mjs` refuses any other
address. A developer runs the app over http on their laptop: what should the button do there?

## 2. Choice

```decision
id: dec.2026-11-16.the-add-in-file-is-made-only-over-https
slice: slice.settings-add-in-download
question: What does Download do on a page that is not served over https?
options: [the button is off, a line under it says the file can only be made from the deployed app, and nothing is saved; the file is saved anyway, pointing at the http address; the card is hidden]
chosen: the button is off, a line under it says the file can only be made from the deployed app, and nothing is saved
reason: a file pointing at an http address installs nothing in Word, so saving it would only mislead; the script already refuses the same address, and the line says why the button is off. It changes no data and is undone by changing the words
door: two-way
decided_by: agent: lb-addin-download-builder
date: 2026-11-16
answers: []
cases: [bad-input]
changes: [office-add-in.download-file.r.not-https-makes-no-file, office-add-in.download-file.t.not-https]
keeps_today: the script's refusal of an address that is not https is kept, and the page follows it
row_answer: n/a: no ripple row is answered; the rule is about bad input
reference: silent: the PM's request does not name a page that is not https
read:
- pm:request-2026-11-16-addin-download.md
- pm:request-2026-11-14-settings-phase-1.md
searched: [https, localhost, deployed]
reference_option: none
door_tests:
- stored data: no, nothing is stored
- people part way: no
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no
- permissions: no
may_change_if: the PM wants developers to download a file for another address from the page
```

## 3. Why
Only the deployed app is served over https; a developer's machine serves http. A file made there
points Word at an address Word will not load. The page matches the script: no file, and a short line
saying where the file can be made.

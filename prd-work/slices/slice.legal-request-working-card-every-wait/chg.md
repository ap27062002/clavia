---
id: chg.2026-11-11.legal-request-working-card-every-wait
kind: change
title: The working card on every wait the app has
slice: slice.legal-request-working-card-every-wait
status: open
---

# The working card on every wait the app has

## 1. Why
LB-559, LB-520. PR #455 built one working card and used it only on Compare. It asked the PM four
questions, and Apoorva Ankit answered them on Atlas LB-559 on 2026-11-10 (comment
e_6af36f6f2a78505607d4db65): "1> all", "2> a red step with Try again", "3> dummy for all",
"4> yes". The book had no rule for any wait but Compare, so this note adds one rule per wait the
app has, a rule for all of them, and the four questions with their answers (pm:answers.md lines
371 to 374), and changes the Compare row for the failure, the Still working line and the dummy
counts. The code follows in app/src only. No backend change, no stored field, no message to a
person.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.every-wait-shows-the-working-card | added | part-4-requests/legal-request/00-about.md | one card on every wait: steps, Still working after 8 s, a red step with Try again, gone once the answer comes; lists the three waits the app does not have (ours: no-code-yet) |
| legal-request.r.the-first-read-shows-the-working-card | added | part-4-requests/legal-request/00-about.md | the AI summary's first read, an email into a request included |
| legal-request.r.a-send-shows-the-working-card | added | part-4-requests/legal-request/00-about.md | send for signature, in its dialog |
| legal-document.add.r.an-upload-shows-the-working-card | added | part-4-requests/legal-document/add.md | their paper and a new document in the open pane; a new version in its dialog |
| obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card | added | part-4-requests/obj-lb-request/lb-intake-create-request.md | Submit on the card beside a Submit with AI chat |
| canvas.open-request.r.building-the-request-shows-the-working-card | added | part-1-chat/canvas/open-request.md | Building your request, while Clavia reads the first message |
| screen.request-page.compare-pending | changed | screens/part-4-requests.md | red step with Try again on a failure the card is on show for; Still working after 8 s; dummy clause and change counts, held 0.4 s on the answer |
| q.working-card-which-waits, q.working-card-on-a-failure, q.working-card-still-working-line, q.working-card-compare-counts | added | part-4-requests/legal-request/00-about.md | the four questions of PR #455, answered |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-request-working-card-every-wait
why: the PM put the working card on every wait (LB-559), and the book had a rule for Compare alone
decisions: []
added: [legal-request.r.every-wait-shows-the-working-card, legal-request.r.the-first-read-shows-the-working-card, legal-request.r.a-send-shows-the-working-card, legal-document.add.r.an-upload-shows-the-working-card, obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card, canvas.open-request.r.building-the-request-shows-the-working-card]
changed: [screen.request-page.compare-pending]
removed: []
```

The rows are written in full on their pages, each with its plain-words example:
legal-request.x.a-send-fails-and-is-tried-again, legal-request.x.an-email-request-is-read-for-the-first-time,
legal-document.add.x.their-paper-goes-in-with-the-pane-open, legal-document.add.x.a-new-version-is-refused-and-tried-again,
obj-lb-request.lb-intake-create-request.x.submit-with-ai-is-refused-and-tried-again and
canvas.open-request.x.the-first-message-builds-the-request.

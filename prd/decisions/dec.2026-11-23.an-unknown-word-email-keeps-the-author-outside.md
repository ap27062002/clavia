---
id: dec.2026-11-23.an-unknown-word-email-keeps-the-author-outside
kind: decision
title: A Word author whose email no app user has stays an outside author, and their full name is not tried
status: agreed
---

# A Word author whose email no app user has stays an outside author, and their full name is not tried

## 1. Question
A Word comment's author comes with an email no app user has, but with the exact full name of one app user. Should the name still be tried?

## 2. Choice

```decision
id: dec.2026-11-23.an-unknown-word-email-keeps-the-author-outside
question: A Word comment's author comes with an email no app user has, but with the exact full name of one app user. Should the name still be tried?
options: [no: an email matching nobody keeps the author outside, and the name is not tried | yes: keep matching by name, as dec.2026-11-01.word-author-exact-name-matching-allowed reads today | match by name but let nobody edit or delete that comment]
chosen: no: an email matching nobody keeps the author outside, and the name is not tried
reason: pm:answers.md "no, an email that matches no app user keeps the author outside and their full name is not tried"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-23
answers: [q.legal-comment-word-author-unknown-email]
changes: [legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name, legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name, legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user]
may_change_if: the PM wants one person's two email addresses to be read as one person again
```

## 3. Why
Apoorva Ankit chose this on 2026-11-23. It narrows her own decision of 2026-11-01, which allowed an exact full-name match when the email "matches no app user" — wording that let an outside person writing from their own address be stored as whichever app user happens to share their full name. Outside counsel with a common name is not a far-fetched case, and what it handed over was not only attribution: a comment stored as an app user's is a comment that user may edit and delete, and a delete cannot be undone.

**The exact-name match is not removed, only its opening.** A full name still picks out a person when the file gives no email at all, which is what dec.2026-11-01 was for. What goes is the second route in — an email that is present and matches nobody now ends the matching rather than falling through to the name.

**The code is already on this side.** The step prepared for LB-506 keeps such an author outside and does not try the name (`ours`, not yet deployed), so this decision makes the deployed behaviour the one to ship rather than asking for new work.

**What it costs.** One real person with two addresses — a Word account on a personal email, a platform account on the work one — now reads as an outside author on their own comment, and cannot edit or delete it in the app. The PM was shown that cost and took it; the safer failure was judged the better one.

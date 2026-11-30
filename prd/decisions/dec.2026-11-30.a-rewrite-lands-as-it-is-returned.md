---
id: dec.2026-11-30.a-rewrite-lands-as-it-is-returned
kind: decision
title: An Improve Prompt rewrite fills the box as it is returned, and the attached files stay
status: agreed
---

# An Improve Prompt rewrite fills the box as it is returned, and the attached files stay

## 1. Question
Now that a tag is a pill inside the words, what does an Improve Prompt rewrite do to the pills and the attached files? dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask said every chip above the box stays as it was.

## 2. Choice

```decision
id: dec.2026-11-30.a-rewrite-lands-as-it-is-returned
question: What does an Improve Prompt rewrite do to the pills in the words and the attached files?
options: [the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back; every pill is put back after the rewrite, wherever it lands]
chosen: the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back
reason: Harshal Kotti, acting for the PM team, on 2026-11-30 (Atlas LB-1562), pm:answers.md "whatever we receive from the backend, just fill in that prompt as it is", and on the files pm:answers.md "let attachments be kept same, at least for now"
door: two-way
decided_by: Harshal Kotti (acting PM)
date: 2026-11-30
answers: [q.chat-composer-improve-lands-as-returned]
changes: [chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned]
may_change_if: people lose tags they wanted kept when a rewrite leaves them out
```

## 3. Why
It ends only the clause of dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask that kept every chip above the box as it was: a tag is now a pill in the words (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words), so the rewrite decides where, and whether, it stands. A token the person never placed, or one whose label changed, reads as plain words, so a rewrite cannot make up a tag. The rest of that decision, the person's own words, lines and lists kept as the legal task, is now the rewrite's own job on the server; the screen takes what comes back.

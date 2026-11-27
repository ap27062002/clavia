---
id: dec.2026-11-27.word-is-trusted-as-it-is
kind: decision
title: In Word, whatever Word lets a person do counts; Clavia enforces no Reviewing mode
status: agreed
---

# In Word, whatever Word lets a person do counts; Clavia enforces no Reviewing mode

## 1. Question
An Editor in Word switches tracked changes off, or accepts a tracked change. Does Clavia stop it, or undo it, or does it count?

## 2. Choice

```decision
id: dec.2026-11-27.word-is-trusted-as-it-is
question: An Editor in Word switches tracked changes off, or accepts a tracked change. Does it count?
options: [Trust Word as it is: whatever Word lets a person do in the file (switching tracking on or off, accepting or rejecting a tracked change) counts and syncs back to Clavia | Clavia opens Editors in Reviewing and undoes an Editor's accept in Word]
chosen: Trust Word as it is: whatever Word lets a person do in the file (switching tracking on or off, accepting or rejecting a tracked change) counts and syncs back to Clavia
reason: Hitansh Chandra on a card in chat, 2026-11-27, pm:request-2026-11-26-templates.md "Trust Word as it is"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-two-editors-in-the-one-word-file]
changes: [legal-template.open-in-editor.r.accept-or-reject-in-word]
may_change_if: a company needs only the owner or a Legal Admin to settle tracked changes made in Word
```

## 3. Why
One-way: it says who may settle a change to the company's paper in Word, a permission. It replaces
in part dec.2026-11-27.the-word-file-holds-every-waiting-suggestion: the Word file still shows every
waiting suggestion as a tracked change, but "Editors cannot" accept or reject in Word no longer holds,
and no one is opened in Reviewing. Accept and reject in Clavia stay with the owner and Legal Admins
(dec.2026-11-27.editors-edit-the-draft-directly).

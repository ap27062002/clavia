---
id: dec.2026-11-03.words-a-save-cannot-take-are-lost
kind: decision
title: Words typed in place that a save can never take are lost, and the page says so
status: agreed
---

# Words typed in place that a save can never take are lost, and the page says so

## 1. Question
A save can fail for good: the document is over the 4 MB limit, or it was deleted while someone was
editing it. What happens to the words typed since the last save: kept, offered for copying, or lost?

## 2. Choice

```decision
id: dec.2026-11-03.words-a-save-cannot-take-are-lost
question: What happens to unsaved words when a save can never land (over 4 MB, or the document was deleted)?
options: [lost: the page stops taking typing and says the words are lost (recommended) | kept on the page to copy before leaving | kept in the browser and offered again next time]
chosen: lost: the page stops taking typing and says the words are lost (recommended)
reason: answered by the PM and relayed by Vinay Khatri on 2026-11-03, pm:answers.md "Is the text kept, offered for copying, or lost? >>> lost"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-edit-failed-save]
changes: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost, legal-document.edit-in-place.t.lost]
may_change_if: the PM team wants the words kept for copying
```

## 3. Why
**One-way door.** What a person typed is not kept.

**What the page does.** It stops taking typing and says the words are lost, with no Try again; the
words it shows are on legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost. Any other
failure still offers a Try again (legal-document.edit-in-place.r.a-failed-read-or-save-says-why).

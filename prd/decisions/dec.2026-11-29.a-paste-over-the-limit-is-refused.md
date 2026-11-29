---
id: dec.2026-11-29.a-paste-over-the-limit-is-refused
kind: decision
title: A paste or a drop that would take the document over the 4 MB limit is refused before it lands
status: agreed
---

# A paste or a drop that would take the document over the 4 MB limit is refused before it lands

## 1. Question
A live doc has a 4 MB limit, and today the page only finds out when a save is refused: the words typed
since the last save are lost (dec.2026-11-03.words-a-save-cannot-take-are-lost). A paste or a drop is
one gesture that can carry far more words than any typing. What happens when the copied words alone
would take the document over the limit?

## 2. Choice

```decision
id: dec.2026-11-29.a-paste-over-the-limit-is-refused
question: What happens when a paste or a drop would take the live doc over the 4 MB limit?
options: [refuse it before it lands: nothing is added, the document is left exactly as it was, the page says "That paste would take the document over the 4 MB limit, so nothing was added.", and typing goes on | let the paste land, and let the save refuse it as it does today, so the words typed since the last save are lost]
chosen: refuse it before it lands: nothing is added, the document is left exactly as it was, the page says "That paste would take the document over the 4 MB limit, so nothing was added.", and typing goes on
reason: Harshal Kotti, engineering, 2026-11-29 (Atlas LB-1193): the editor refuses to add copied text that would take the document over 4 MB, keeps the document as it was, and shows "That paste would take the document over the 4 MB limit, so nothing was added."
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused, legal-document.edit-in-place.t.paste-over-limit]
may_change_if: the platform's doc service grows its own size check on a paste, which would make this page's own check redundant
```

## 3. Why
Engineering decided this on Atlas LB-1193 (Harshal Kotti, 2026-11-29) and it needs no PM: the page's
own size check is what tells a person why their paste did nothing, where today the words land and the
loss is only reported afterwards. Two-way: nothing new is kept, nothing is sent anywhere, and no
permission changes. The refusal adds nothing to the document — it leaves it exactly as it was — and
the page keeps taking typing, so the person can carry on and save what they type.

The rule is legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused, and the words the page
shows are legal-document.edit-in-place.t.paste-over-limit. This does not replace the older rule: a save
that is refused for another reason still loses the words typed since the last save
(legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost).

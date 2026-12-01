---
id: dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change
kind: decision
title: A suggested change lives only as a tracked change where the wording is edited, and is gone once accepted or rejected
status: agreed
---

# A suggested change lives only as a tracked change where the wording is edited, and is gone once accepted or rejected

## 1. Question
How is a suggested change kept, and for how long once it is accepted or rejected? (q.legal-template-suggestion-store)

## 2. Choice

```decision
id: dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change
question: How is a suggested change kept, and for how long once it is accepted or rejected?
options: [one row per suggestion (author, via Clavia, kind, change, made on, state), kept with its template; a wording suggestion is also a tracked change in the template's Word file | only as tracked changes in the template's Word file, with field and detail suggestions in a list on the template row | one row per suggestion, and an accepted or rejected one is erased once Activity has its line]
chosen: only as tracked changes, where the wording is edited: in Clavia's own editor in Clavia mode, in the Word file in Word mode; its author, date and via Clavia ride on the tracked change itself; field and detail suggestions go in a list on the template row; the "text changed since" and "no longer valid" marks are worked out when the wording is read, never saved; each accept or reject writes an Activity line, and the tracked change is then gone
reason: Vinay Khatri on a card for engineering, 2026-11-30, picking the second option and refining it, pm:answers.md "A wording suggestion lives only as a tracked change where the wording is edited: Clavia's editor in Edit in Clavia, the Word file in Edit in Word." and pm:answers.md "Its author, date and via Clavia ride on the change itself." and pm:answers.md "Field and detail suggestions go in a list on the template row." and pm:answers.md "The text changed since and no longer fits marks are worked out on read, not saved." and pm:answers.md "Each accept or reject writes an Activity line, and the change is then gone."
door: one-way
decided_by: Vinay Khatri
date: 2026-11-30
answers: [q.legal-template-suggestion-store]
changes: [legal-template-suggestion.f.template, legal-template-suggestion.f.kind, legal-template-suggestion.f.author, legal-template-suggestion.f.via-clavia, legal-template-suggestion.f.made-on, legal-template-suggestion.f.change, legal-template-suggestion.f.text-changed-since, legal-template-suggestion.f.state, legal-template-suggestion.keep.with-its-template, legal-template-suggestion.s.accepted, legal-template-suggestion.s.rejected]
may_change_if: people need to see an accepted or rejected suggestion again after it is settled, beyond its Activity line, or Word drops tracked-change authors on save
```

## 3. Why
Vinay Khatri answered for engineering on a card on 2026-11-30: the second option, refined. It is one-way: it sets the stored shape of a suggestion and erases a settled one.

- **Where it lives.** A wording suggestion is a tracked change in the wording where it is edited: in Clavia's own editor in Clavia mode, in the template's Word file in Word mode. There is no suggestion row. From 2 Dec on, every suggestion is made in Word, as Clavia's editor makes none (dec.2026-12-02.no-track-changes-in-the-clavia-editor); one sits in Clavia's editor only when it still waits after the company switches to Clavia mode.
- **What it carries.** Its author, its date and whether it came through Clavia ride on the tracked change itself.
- **Field and detail suggestions** go in a list on the template row. Since 27 Nov only wording is suggested (legal-template-suggestion.r.only-wording-is-suggested), so no field or detail suggestion is made today and the list stays empty; no rule changes for it.
- **Marks worked out on read.** "The text changed since this was suggested" and "This suggestion is no longer valid." (the answer's "no longer fits") are worked out when the wording is read, not saved.
- **Settled means gone.** Accepting or rejecting writes the template's Activity line (legal-template.history.change-accepted, legal-template.history.change-rejected), and the tracked change is then gone. Accepted and Rejected are no longer kept as states of a stored row; Activity is the only record left.

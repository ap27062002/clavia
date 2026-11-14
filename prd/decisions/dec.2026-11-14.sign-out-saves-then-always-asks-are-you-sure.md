---
id: dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure
kind: decision
title: Sign out saves what is unsaved, then always asks are you sure, before landing on the sign-in page
status: agreed
---

# Sign out saves what is unsaved, then always asks are you sure, before landing on the sign-in page

## 1. Question
On LB-573 the book asked what sign out should do about unsaved typing in the document editor, and
where it lands. Today it ends the session at once with no are-you-sure and lands on the sign-in page,
and skips the question that asks a person to restart an approval after editing.

## 2. Choice

```decision
id: dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure
question: Sign out ends the session at once with no are-you-sure and lands on the app's own sign-in page. The document editor is the only screen that warns about words not yet saved. Is that what you want?
options: [yes: sign out at once and land on the sign-in page, as built; save what is unsaved first, then sign out and land on the sign-in page; always ask are you sure, then sign out; land somewhere else, and say where]
chosen: save what is unsaved first, then always ask are you sure, then sign out and land on the sign-in page; the question looks like the app's other dialogs
reason: pm:answers.md "save what is unsaved first and then sign out (recommended), always ask \"are you sure\" - Please do this"; Nishtha Sharma on Atlas LB-573, confirmed by Apoorva Ankit: "yes, but the ds should be similar to the whole app"
door: one-way
decided_by: person: Nishtha Sharma, confirmed by Apoorva Ankit (Atlas LB-573, comment e_6af46ada2a78505607e2d99f and its replies), 2026-11-11
date: 2026-11-11
answers: [q.rail-sign-out-landing-and-unsaved-work]
cases: [screen.rail.sign-out.k.unsaved-work, hp.no-action-page, hp.unsaved-typing]
row_answer: cascade
changes: []
keeps_today: no rule page is built yet for sign out's unsaved-work handling; this settles what the build must do
may_change_if: the team finds the save-then-confirm order slows a sign out people want fast
```

## 3. Why
Nishtha Sharma recommended saving first and always confirming on Atlas LB-573, and Apoorva Ankit
confirmed it with the one condition that the confirm dialog's design matches the rest of the app's
dialogs, not a one-off look. So sign out: (1) saves whatever is unsaved in the document editor, (2)
always shows an "are you sure" confirmation styled like the app's other dialogs, and only then (3)
ends the session and lands on the sign-in page, as built.

---
id: dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message
kind: decision
title: After Apply, the blanks card folds in its message to the Applied line again, and keeps it on reload
status: agreed
---

# After Apply, the blanks card folds in its message to the Applied line again, and keeps it on reload

## 1. Question
On 3 December dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line took the folded Applied line away (Atlas
LB-2138). A day later Vinay Khatri asked for it back, drawn as the prototype draws it, and the backend now keeps what
was applied on the card's own message (unify-apps/uacode#68529). Is the line back, and does it outlive a reload?

## 2. Choice

```decision
id: dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message
question: After Apply, does the blanks card fold in place to "Applied N placeholders · M kept as written", with a chevron that opens the applied list, and keep that line when the chat is opened again?
options: [yes, as the prototype draws it: the card folds in place inside Clavia's message to the Applied line, a chevron opens the applied list to read, the line is drawn again from the rows saved on the card when the chat is opened again, and Clavia's reply shows the template made | no, as on 3 Dec: the card goes away and leaves no line in the chat]
chosen: yes, as the prototype draws it: the card folds in place inside Clavia's message to the Applied line, a chevron opens the applied list to read, the line is drawn again from the rows saved on the card when the chat is opened again, and Clavia's reply shows the template made
reason: Vinay Khatri on 2026-12-04, pm:request-2026-12-04-templates-applied-line-back.md "we removed the Applied line but we will be bringing it back and showing it correctly just like in prototype that might just be frontend part", and his choice the same day: pm:request-2026-12-04-templates-applied-line-back.md "Build now, from the chat"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-04
replaces: [dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line]
answers: []
changes: [conv.template-drafting.r.after-apply-the-card-folds, conv.template-drafting.x.blanks-card-other-words, conv.template-drafting.x.the-applied-line-after-apply-and-a-reload, screen.template-blanks-card.apply, screen.template-blanks-card.reopen, feat.template-upload.scope.blanks]
may_change_if: the applied rows saved on the card cannot be read back for an older chat, or people find the line takes up room they need
```

## 3. Why

**Two-way.** The line is drawn by the chat screen. What it reads is already stored by the backend
(unify-apps/uacode#68529 writes `pageInputs.applied {on, kept, rows, at}` onto the card's message when apply succeeds):
this decision adds no stored shape, sends nothing to anyone and erases nothing. Taking the line away again is a screen
change with nothing lost.

The rule that carries it is conv.template-drafting.r.after-apply-the-card-folds; the control is
screen.template-blanks-card.reopen. The one thing new against the fold of November is the reload: the line now comes
from what the backend saved, not from the screen's memory, so it is there again when the chat is opened from History.

The backend half is built (unify-apps/uacode#68529). The frontend half is to send the card's message id on Apply and to
draw the line from the saved rows.

The PM team (Apoorva Ankit) confirms it in the pull request's review.

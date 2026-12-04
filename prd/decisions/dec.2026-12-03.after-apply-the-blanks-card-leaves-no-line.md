---
id: dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line
kind: decision
title: After Apply, the blanks card leaves no line in the chat
status: agreed
---

# After Apply, the blanks card leaves no line in the chat

> **Replaced on 2026-12-04 by [dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message](dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message.md).**
> Vinay Khatri asked for the Applied line back, drawn as the prototype draws it. The choice below stays for the record
> only: nothing in the book follows it now.

## 1. Question
After Apply, the blanks card folded to "Applied N placeholders · M kept as written" above the chat's box, and could be
opened again to read (conv.template-drafting.r.after-apply-the-card-folds, screen.template-blanks-card.reopen). Atlas
LB-2138 asks that no such line shows. Does the card leave a folded line after Apply?

## 2. Choice

```decision
id: dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line
question: After Apply, does the blanks card fold to "Applied N placeholders · M kept as written", a line that opens again to read?
options: [no: the card goes away and leaves no line in the chat, then or when the chat is opened again from History; the template it made opens beside the chat with its placeholders | yes, as before: it folds to the Applied line, which opens again to read]
chosen: no: the card goes away and leaves no line in the chat, then or when the chat is opened again from History; the template it made opens beside the chat with its placeholders
reason: Vinay Khatri on 2026-12-03, Atlas LB-2138, pm:request-2026-12-03-templates-no-applied-line.md "After Apply, the placeholders card does not leave a folded line in the chat. The template still opens", and his decision the same day: pm:request-2026-12-03-templates-no-applied-line.md "Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where it disagrees. Not a PM question."
door: two-way
decided_by: Vinay Khatri
date: 2026-12-03
answers: []
changes: [conv.template-drafting.r.after-apply-the-card-folds, screen.template-blanks-card.reopen, conv.template-drafting.x.blanks-card-other-words, feat.template-upload.scope.blanks]
may_change_if: people want to read again, in the chat, which values they applied
```

## 3. Why

**Two-way.** The folded line was drawn by the chat screen only, from what the screen held in its memory: it was never
stored, wrote no history row and sent nothing. Taking it away is a change to the screen, and putting it back is a code
change with nothing lost.

What holds now:

- **No line.** After Apply the card goes away. Nothing of it stays above the box: no "Applied" line and nothing to open
  again. A chat opened again from History never showed the line, and still does not.
- **The template still opens.** The template Apply made opens beside the chat with its placeholders, as before
  (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside).
- **Kept as it was.** The person's message "Placeholders: N applied, M kept as written" is not named by the ticket, so
  the rule keeps it. What was applied can still be read on the template's Fields tab.

The PM team (Apoorva Ankit) confirms it in the pull request's review.

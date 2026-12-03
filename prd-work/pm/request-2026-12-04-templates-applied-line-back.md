---
who: Vinay Khatri
date: 2026-12-04
kind: request
part: part-3-templates
feature: feat.templates-library
source: Vinay Khatri in chat on 2026-12-04, taking back request-2026-12-03-templates-no-applied-line.md (Atlas LB-2138, PR #1286), and the backend change unify-apps/uacode#68529
authority: Vinay Khatri decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here. The PM team (Apoorva Ankit) confirms in the pull request's review
---

# Request: after Apply, the placeholders card folds into its message again, as in the prototype

## His words, word for word

In chat, 4 Dec 2026:

we removed the Applied line but we will be bringing it back and showing it correctly just like in prototype that might just be frontend part

Asked how to go on, his choice (4 Dec 2026):

Build now, from the chat

## What he was shown (the book on main before this request)

- conv.template-drafting.r.after-apply-the-card-leaves-no-line said that after Apply the card goes away and leaves no
  "Applied N placeholders · M kept as written" line in the chat, then or when the chat is opened again from History
  (dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line, from request-2026-12-03-templates-no-applied-line.md).
- screen.template-blanks-card.reopen read "none: removed by Atlas LB-2138".
- Before that, conv.template-drafting.r.after-apply-the-card-folds said the card folds to "Applied N placeholders · M
  kept as written" and can be reopened to read, from pm:request-2026-11-26-templates.md "the card folds to".

## The backend that is already built

unify-apps/uacode#68529 changes the apply-placeholders step:

- it takes `cardMessageId`, the id of the chat message that holds the blanks card;
- on success it writes `pageInputs.applied {on, kept, rows, at}` onto that card message: how many were applied, how
  many were kept as written, the rows as applied, and when;
- Clavia shows the made template in its reply to "Placeholders: N applied…", through `show_made_template`.

So the line can be drawn again from what is stored on the card, also when the chat is opened again. What is left is the
frontend part: send `cardMessageId` on Apply, and draw the folded line from `pageInputs.applied`.

## The plain reading (the coordinator's, from his words)

- After Apply the person's message reads "Placeholders: N applied, M kept as written" (", M kept as written" only
  when M is above 0).
- The card folds in place, inside Clavia's message, to "Applied N placeholders · M kept as written", with a chevron
  that opens the applied list to read, as the prototype draws it.
- The line stays when the chat is opened again, drawn from the rows saved on the card.
- Clavia's reply shows the template made.

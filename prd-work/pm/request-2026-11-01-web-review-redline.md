---
who: Sujal Aggarwal
date: 2026-11-01
kind: request
part: part-7-contracts
source: asked in chat on 2026-11-01, relayed to the book-writing session by the lead session; the behaviour model is a prototype artifact Sujal approved in that chat, which is not saved in this repo
---

# Request: redline on the web Review screen, while the Doc API is down

The words, as relayed. The relay is not Sujal's own typing, so every line below is a screen or a wish, never a decided rule.

Write the product-book pages and the PM questions for the redline features of the web Review screen, so they can be built while the Doc API (POST /api/doc, LB-76) is down.
Suggestion cards with Accept and Reject.
Accept all and Reject all.
Show changes on or off: the marked-up text or the clean text.
Track changes on or off: an edit becomes its own tracked suggestion card, or it replaces the text directly.
Edit per clause, disabled while that clause has open changes.
History of decisions.
Restore original.
Finish review.
Without the Doc API, only contracts that already have a version row with text can be redlined.

## Not yet decided

Everything that is behaviour: where accepted and edited text is saved, who may accept, reject and edit, whether an untracked edit is allowed at all, two people deciding one clause at once, and which version goes out once the Doc API answers. Each is a question on the part-7 pages.

---
id: bugs.legal-review-answer-unverify
slice: slice.legal-review-answer-unverify
---

# Bugs found during slice.legal-review-answer-unverify

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.unverify-shows-the-wrong-words-and-keeps-no-date | S1 | The card's Verified control calls the store's one unverify path, but its words read "Verified"/"Unverify" where the book's control reads "Verified · click to unverify", the unverify shows a plain "Not yet verified" toast with no Undo, History's line reads "unverified an answer" where the book's line reads "removed the verification", and no verified-on is stored, so Undo has no person or date to put back (Atlas LB-1922) | fe:clavia/reviewTables/ReviewTableScreen.tsx "aria-label={answer?.verified ? 'Unverify' : 'Verify'}" | code | book is right: legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified | n/a | n/a |

## Hunt for brothers

No hunt: the ticket is the build loop's own ask, not a person's bug report, and the book already names
the words, the emptied verified-on, the message with Undo and History's line, so the line caught this
itself. Reading the same page for the brothers of this miss: the four rules of
`legal-review-answer.unverify` are all `status: decided` with no `proofs:` row, and
`screen.review-document-view.entry-verified` (the answers panel's own Verified, the action's second
`started_from`) is named by the book and is not built anywhere yet; the ticket says so itself, so it
is the later ticket's entry point, not a brother of this miss.

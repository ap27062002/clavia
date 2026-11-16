---
slice: slice.b4-1-one-run-at-a-time
bug: bug.second-run-silently-dropped-the-first
finder: finder-b
angle: by thing
kind_of_miss: "a control that can start a pane-wide busy job (a playbook run) is not wired to the pane's own 'a run is going' reason, so it stays visually on, or only checks a narrower condition than the pane-wide one, while a run of a DIFFERENT thing is going"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | The card's Apply menu is "off while its write runs" (the card's own words), and `SuggestionCard.tsx`'s `isRewriting`/`isPending` are local `useState`/per-clause state, scoped to one card — the book names no pane-wide "an apply is going" state at all, unlike the run, so there is no second control to miss here; the busy guard the book asks for is per-card by design. |
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | `AcceptChangesButton.tsx`'s `isBusy` is local `useState`, set only while its own `onPress()` promise is in flight; the Doc API's own paragraph guard (legal-document.apply-suggestion.r.a-changed-clause-is-refused: "a write that fails shall leave the card open with the reason") is the backstop if two writes on the same clause race, not a UI-level pane-wide lock. No pane-wide "an accept is going" state exists for a second control to miss. |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | `legal-document.ask-in-pane.k.input-while-busy` is explicitly `n/a: the composer takes the next question after Clavia answers`; `ThreadScreen.tsx`'s `onSend` wraps the shared `Composer`'s send and refuses with a toast ("Clavia is still answering — send that once it lands.") while `busy` (a turn going) is true, rather than disabling the Send button and showing the reason on it; this is a different shape from `PlaybookRow`'s `disabled`+`title`, but the book's own rule for this case asks only that the composer wait, not that the button be visibly off, so this is not the same miss. |
| legal-document.run-playbook.r.one-run-at-a-time | The rule itself: the only "one X at a time in the pane" rule in the book for `legal-document`. A grep of `prd/part-4-requests/legal-document/*.md` and `prd/part-4-requests/obj-lb-contract-review-clause/*.md` for "one at a time" or "is going in" found no other action with the same shape, so no sibling rule exists to carry a sibling miss — the miss repeats inside this one rule's own code, at the three places finder-a lists, not on a different book id. |

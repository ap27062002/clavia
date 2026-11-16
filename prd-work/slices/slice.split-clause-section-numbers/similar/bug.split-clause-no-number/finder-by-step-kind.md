---
slice: slice.split-clause-section-numbers
bug: bug.split-clause-no-number
finder: step-kind
angle: by step kind
kind_of_miss: a rule written for one thing in one place misses the same thing split across more than one place, and silently falls into the nearest different case instead of its own
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | "put the picked wording in place of the clause's words in the live doc" names one location for the clause's words; it has no case for a clause the document holds in more than one place, so it does not say which place (or whether all places) get the picked wording written in. |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | "If the clause's paragraph changed in the live doc" checks one paragraph; a split clause (General Provisions at 8.3 and 8.5) has more than one paragraph, and the rule never says what happens if only one of its places changed since the card was made. |
| legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | "the clause carries a tracked change... before and while it writes the picked wording" assumes one write target; a split clause's other places are not mentioned, so it is unclear whether their tracked changes are also left alone. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | "put the clause's words back as they were before it" assumes the apply touched one place; for a clause split across places, Undo's single-place wording does not say how the other places are handled. |
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | "the applied words changed after the apply" is checked as one span of words; a split clause could have one of its places changed and the other not, a third case the rule's two outcomes (undone / refused) do not name. |
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | cases: [not-found] names only two outcomes for a clause chip: found (selects it) or not-found (no longer in the document); it never names a clause split into more than one place, so a click silently falls into one of those two cases instead of its own (which place, or all, should be selected). |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | Its two cases are "place named" and "no place fits" for a clause the document does not hold at all; it does not ask what happens when the playbook clause is not missing but exists split across more than one place with no insertion needed. |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | "name... the place... if no place fits, shall say none" is the exact sibling rule to the one this bug fixed (a-clause-shows-its-section-number) and was written by the same thinking examples; it has the same two-case shape (place found / none) with no case for a clause that is not missing but split. |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | "if the clause the place names changed or is gone since the run" names two cases (changed-while-open, gone); a clause that turns out to be split across the document rather than truly missing is a third shape this insert-time check does not name. |
| legal-document.apply-suggestion.r.a-missing-clause-gets-a-card | Treats "missing" as one fixed shape (no text in the document); a clause wrongly bucketed as missing because its wording is split across places (the same miss this bug fixed, one step earlier in the pipeline) would get this missing-clause card instead of its own split-clause treatment. |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | "Clavia shall answer quoting the document's words" assumes Clavia quotes from one place for a named clause; it does not say what Clavia quotes, or how it is quoted, when the clause it is asked about is split across more than one place in the document. |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | "When a missing clause is inserted after a numbered clause... give it a heading with the next number at that clause's level" assumes the clause it is inserted after has one number; if that anchor clause is itself one split across places (so its own number is really a joined list like "8.3, 8.5"), the rule does not say which of those numbers the new clause follows. |

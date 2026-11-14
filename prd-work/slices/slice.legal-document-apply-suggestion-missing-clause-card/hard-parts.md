---
slice: slice.legal-document-apply-suggestion-missing-clause-card
kind: hard-parts
status: draft
---

# Hard parts: a missing clause's card adds the playbook's wording where the run placed it

Step S2 of the line, alongside `cases.md`.

## 1. Finding the place to add after
The run names a place by a section's number and/or title. `addPointFor` (sectionNumbers.ts) must
find the *last* paragraph of that section — including its subsections — not just the heading, so
the new clause lands after everything already under that section, not in the middle of it.
`isInside` (3.2.1 is inside 3.2; 3.3 is not) draws that boundary by comparing numbers, which only
works when the document's own numbers are consistent; a document with inconsistent or missing
numbers falls through to matching by title text (`titled`), and failing that, to the document's
last paragraph. This is the richest piece of new logic in the slice and the one most likely to
regress silently, since a wrong "after" paragraph writes no error — it just adds the clause in the
wrong spot.

## 2. Typed numbers vs. Word's own list numbering
Whether the inserted clause gets a typed number prefix depends on whether the section it follows
uses Word's own list numbering (`paragraph.list`) or typed text. Getting this wrong either leaves
a typed section with no number (silently missing) or adds a visible "3.3" prefix to a clause Word
is about to number itself (a visible double-number). `nextNumber` only handles the typed case;
the list case is left to Word, which renumbers on its own when the paragraph is inserted.

## 3. Reusing the ordinary apply/undo plumbing for an add
`toAddEngineClause`, `engineClauseFor` and `withAdded` make an "add" look like an ordinary "apply"
to the Word engine (same tracked-change, comment-thread and undo code paths), so the hard part is
not writing new engine code but making sure an add's `EngineClause.clauseText` (the paragraph it
goes after, unchanged) and `proposedText` (that paragraph plus the new wording) round-trip through
accept/undo exactly like a normal apply's before/after redline does — reviewClauseRows.test.ts and
addMissingClause.test.ts both check this round-trip, not just the happy path.

## 4. Undo surviving a reload
`addAfter`/`addText` are kept on the clause's record specifically so Undo still knows what to take
out after the page or Word pane is reloaded and the live redline state is gone. Session-only state
would lose the undo on refresh; this is why `withAdded` writes into the persisted record rather
than component state.

## 5. The web host's missing `addPoint`
`DocumentHost.addPoint` is optional by design, so the request page's host (which has no live
Word document to search paragraphs in) simply offers no Add, with no error. The risk is that this
reads as "broken" rather than "correctly unsupported" to someone testing the request page — flagged
as open point o.01, not fixed here, and recorded as a gap pending the QA backend's `should_add`
change.

## 6. `should_add: false` vs. no drafted wording
Two different "no card" paths must not be confused: `should_add === false` (the playbook decided
this clause should not be suggested at all — no `addAt`, so `hideSuggestion` stays governed by
`cannotBeApplied`) versus a missing clause that *should* be added but has no drafted wording
(`options.length === 0`, which is legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording's
own case, with its own line of text on the card). `reviewClauseRows.test.ts` covers the first;
`addMissingClause.test.ts` covers the second.

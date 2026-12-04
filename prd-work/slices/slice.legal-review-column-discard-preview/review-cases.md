---
slice: slice.legal-review-column-discard-preview
round: 1
status: done
checked: [legal-review-column.discard-preview~legal-review-view.l.hidden-columns]
---

# Case review: slice.legal-review-column-discard-preview, round 1

Counts: 1 row checked (0 one-way; the every-5th sample row of section 3, the 5th of seven ripple rows); 0
findings; 0 blocking findings open.

This slice has risk (the touched action `legal-review-column.discard-preview` has the verb `delete`, so it ends
a legal-review-column), but no row of it is one-way and the section 1 line names no row as one people are part
way through, so the sample is the one row below. The checked row holds: the book's ripple row answers `clear`,
the same as legal-review-view.r.a-removed-column-leaves-every-view says for a removed column, and the change
reaches it through the one store write that takes the column, its answers and its comments out — a person who is
left with the view's hidden-columns list holding the gone column's id no longer has a column to hide, and the
row's answer matches. The other six ripple rows of section 3 answer `cascade` or `clear` for the same reason, and
`legal-review-column.discard-preview~legal-review-answer.l.column` (`cascade`) matches what the toolbar's Discard
already does. Outside this slice: the two controls that discard (`×` on the card, `Delete column` on the menu) are
new here, and the toolbar's Discard is another slice's build (LB-1884, e42df350c), so no row of them is reviewed
here.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|

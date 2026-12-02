---
slice: slice.legal-repository-details-layout
title: LB-755: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-details-layout
why: target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.back, missing-screen-control:screen.repository-details.divider, missing-screen-control:screen.repository-details.close, missing-screen-control:screen.repository-details.escape)
decisions: []
added: []
changed: [screen.repository-details.back, screen.repository-details.divider, screen.repository-details.close, screen.repository-details.escape, legal-repository-document.r.the-details-page-opens-in-place, legal-repository-document.r.the-divider-keeps-25-to-75-percent]
removed: []
```

The 4 screen-control ids above name no proven shape by themselves (write-proofs' `slice_ids`
only reads a rule, ripple or part-way id, or an action id). The 2 rule ids added here are the
rules those controls carry out, read from `screens/part-6-vault.md`: back, close and escape all
say "no action: brings the list back as it was", the same rule the back row's `(...)` names,
`legal-repository-document.r.the-details-page-opens-in-place`; divider's row names its own rule
in parens, `legal-repository-document.r.the-divider-keeps-25-to-75-percent`. Added by write-proofs
(not decide-cases) so `--slice` can find them (plan-tasks' `start.py` P05).

## Addendum: LB-887, the Document Fields row list (2026-11-16)

```change
id: chg.2026-11-16.legal-repository-details-layout-lb-887
why: LB-887 (Atlas LB-887, Hitansh Chandra, 15 Nov 2026, "Expected order: Counterparty, Type, Status, End date, Renewal, Last renewal, Source, Last updated"): the Document Fields section's left pane dropped the Signed date row and moved Last updated to the bottom, after Source
decisions: []
added: []
changed: [legal-repository-document.r.nine-document-fields-in-order]
removed: []
```

## Addendum: LB-1432, the list's scroll place on the way back (2026-11-29)

```change
id: chg.2026-11-29.legal-repository-details-layout-lb-1432
why: LB-1432 (Atlas LB-1432, engineering decided 2026-11-29, no PM needed): going back from a document brings the Repository list back where it was scrolled, with the same row on screen, so the details page's way back is "as it was" in the place too
decisions: [dec.2026-11-29.opening-a-document-keeps-the-lists-place]
added: [dec.2026-11-29.opening-a-document-keeps-the-lists-place]
changed: [legal-repository-document.r.the-details-page-opens-in-place, screen.repository-details.back, screen.repository-details.close, screen.repository-details.escape]
removed: []
```

`legal-repository-document.r.the-details-page-opens-in-place` now reads "... bring the list back
with its filters, search, grouping and sort as they were, and scrolled to the place it was left in,
with the rows it had already read drawn again", the sentence the decision's `rule_text` carries. The
change is in `app/src/clavia/repository/RepositoryListScreen.tsx`: the batches the list had read and
its `.view` scroll offset are kept when a row opens a document, and put back on return; leaving the
list any other way drops the place, so a later visit opens at its top. Engineering's call is
recorded on `dec.2026-11-29.opening-a-document-keeps-the-lists-place`; the rule's `decision:` key
still names the floor (`dec.2026-10-27.pm-is-the-reference`) because its behaviour was confirmed
there, the way other amended rules keep their own decision key.

`legal-repository-document.r.nine-document-fields-in-order` still reads, in `prd/part-6-vault/
legal-repository-document/00-about.md`, "always these nine ... Counterparty, Type, Status, End
date, Renewal, Signed date, Last renewal, Last updated, Source" — the order the book had before
this ticket. LB-887's own words are the decided change (Signed date dropped from the row list,
Last updated moved after Source), but the rule's text is not hand-edited here per this app's
CLAUDE.md ("Do NOT edit prd/ text rules by hand … a separate book PR carries the PM's words
in"). The code fix (`fe:clavia/repository/RepositoryDocumentPage.tsx`) now shows eight rows, in
the order LB-887 gives, and still reads and stores `signedDate` (it is only dropped from the
Document Fields row list, never from the Get/fetch call or the `RepositoryDocument` type); the
subtitle and any other place that shows a signed date elsewhere on the page are untouched. A
follow-up book PR through `write-prd` must bring `legal-repository-document.r.nine-document-
fields-in-order` (and its "nine" count) in line with this order, after which this addendum's
`changed` row is folded into that book change.

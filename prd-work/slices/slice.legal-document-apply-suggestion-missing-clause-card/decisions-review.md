---
slice: slice.legal-document-apply-suggestion-missing-clause-card
kind: decisions-review
status: draft
---

# Decisions review: a missing clause's card adds the playbook's wording where the run placed it

Step S3 of the line. Every open point from `today.md` section 8 and every two-way question the
book_change answered, reviewed against this slice's code.

## One-way door: dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it
Decided by Apoorva Ankit (Atlas LB-632 comment e_6af758ee2167333e4f11965c): "ok but no place found
end of the doc". This slice's code follows it exactly: `addPointFor` returns the last paragraph of
the named section when one is found, and the document's last paragraph otherwise, matching
legal-document.apply-suggestion.r.where-a-missing-clause-goes's "if the run named no place ... Add
at the end of the document". No further one-way decision is needed from this slice; the door is
closed.

## Two-way questions the book_change already answered (pm:answers.md), reviewed against the code
| question | pm answer (recommended option taken) | code follows it? |
|---|---|---|
| q.legal-document-missing-clause-card | yes, the same card as other clauses, Word and request page alike | yes — `ReviewedClause.detail.suggestion` is read by both hosts' panes; only the insert itself is Word-only (open point o.01) |
| q.legal-document-missing-clause-how-inserted | Add as tracked change / without tracking / with comment, clause of its own, Undo takes it back out whole, changed-place refused with Re-run | yes — `ADD_MODE_LABEL`, `toAddEngineClause`, `useWordActions`'s undo branch, and the existing "changed since" refusal path (reused, not re-implemented) |
| q.legal-document-missing-clause-number | next number after the clause it follows, Word moves later numbers itself, typed numbers of later clauses left alone | yes — `nextNumber` plus the `paragraph.list` check in `addPointFor` |
| q.legal-document-missing-clause-no-wording | row as today plus "The playbook has no drafted wording for this clause.", no Add | yes — `offeringWordingsToAdd` returns the clause unchanged when no wordings are drafted, so `options` stays empty and no Add shows |
| q.legal-document-missing-clause-place (one-way, decided by Apoorva Ankit) | stored place, agent-side analysis finds it | the pane side is built (reads `insert_after_number`/`insert_after_title`/`should_add`); the run's own analysis is explicitly out of this slice's scope, owned by the agent team, and the row's text says so ("Not built") |
| q.legal-document-missing-clause-after-insert | stays under Missing, marked added, with Undo, until the next run | yes — `withAppliedPositions`'s early return on `addLabel` |

## Open point o.01 (today.md §8): the request page's web host has no `addPoint`
Not a one-way door (it changes no stored shape, no message to a real person, nothing for people
part way through anyone, no money, law or privacy). It is a scope gap: `DocumentHost.addPoint` is
optional and the web host simply does not implement it yet, because building it usefully needs the
pending QA backend change to `should_add` (today `should_add` is read only; the web host would need
a reliable paragraph-search answer from the live document the way Word's bridge gives one, which
the web editor does not yet expose). Recorded here, not fixed: a gap row for the web host's Add
goes to `prd-work/gaps/gaps.json` once that backend change lands, as its own small slice.

No question from this slice is left open; every two-way question above is already `answered` in
`prd-work/pm/answers.md`, and the one one-way door is decided.

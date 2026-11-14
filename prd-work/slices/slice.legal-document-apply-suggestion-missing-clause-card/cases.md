---
slice: slice.legal-document-apply-suggestion-missing-clause-card
kind: cases
status: draft
---

# Cases: a missing clause's card adds the playbook's wording where the run placed it

Step S2 of the line. Every rule row touched in `today.md` section 2, with its cases.

## legal-document.apply-suggestion.r.a-missing-clause-gets-a-card
| case | what happens |
|---|---|
| main | a missing row with playbook-drafted wording gets a card: opens on Starting Position, Fallbacks in the picker, Edit with AI works, in the Word pane and the request page's side pane alike |
| empty-input | the playbook drafted no wording at all → legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording (its own row below) |
| not allowed | `who_may` is unchanged from an ordinary card: legal-document.apply-suggestion.r.only-legal-applies still gates who sees Apply/Add |

## legal-document.apply-suggestion.r.where-a-missing-clause-goes
| case | what happens |
|---|---|
| main | the run named a place → the card reads "Add after `<number> <title>`"; the insert goes there |
| no place found | the run named none → "Add at the end of the document"; the insert goes at the document's end (dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it) |
| the place changed since | the section the run named is gone or its number/title no longer matches → legal-document.apply-suggestion.r.a-changed-clause-is-refused: nothing is written, the card offers Re-run |

## legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted
| case | what happens |
|---|---|
| main | the three choices show as Add as tracked change / without tracking / with comment; the picked wording goes in as a new clause at the card's place |
| same-time | two people add the same missing clause at once → the second write lands on a changed paragraph, so it is refused the same way "the place changed since" is (re-run) |
| changed-while-open | the clause the place names was edited after the card opened but before Add is pressed → refused, Re-run offered |

## legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number
| case | what happens |
|---|---|
| main | the clause it follows has Word-drawn list numbering → Word renumbers the later clauses itself; no typed prefix is added |
| typed numbers | the clause it follows has typed numbers → the new clause is typed with the next number at that level; later typed numbers are left as they are, per the PM's recommended option |
| no clause to follow (end of document) | no heading precedes it → no number is typed; the clause is a plain new paragraph at the end |

## legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording
| case | what happens |
|---|---|
| empty-input | the playbook has positions in plain words but no drafted wording → the row shows as today (summary, View playbook clause) plus the line "The playbook has no drafted wording for this clause.", no Add |

## legal-document.undo-suggestion.r.undo-takes-an-insert-out
| case | what happens |
|---|---|
| main | Undo on an inserted (tracked or tracked+comment) clause takes the whole insert and its comment thread back out; the card returns to Add |
| the clause changed since | the inserted words were edited after the insert → legal-document.undo-suggestion.r.a-changed-clause-is-not-undone: Undo is refused |
| without tracking | an insert without tracking offers no Undo at all (legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo); unrelated to the Undo path tested here, but the menu never offers Undo on it |

## legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause
| case | what happens |
|---|---|
| main | the run names a place for each missing clause and keeps it with the run's other results, so a pane opened later shows it too |
| no place fits | the run says none → the clause's card falls back to "Add at the end of the document" |
| not built (agent-side) | the run's own analysis, owned by the agent team, names no place today; this slice builds only the pane's reading and display of whatever place a row carries — a gap, not a defect of this slice |

## legal-document.run-playbook.r.an-inserted-clause-stays-under-missing
| case | what happens |
|---|---|
| main | while inserted and unchecked by a later run, the row stays under Missing, marked added, with Undo; the risk bar's counts do not change |
| next run | the next run checks the inserted clause like any other and lists it by its new position, with its section number |

## feat.request-doc-playbook-ask.scope.missing-clause-card / feat.request-doc-playbook-ask.step.insert-missing
| case | what happens |
|---|---|
| main | the feature's in/out table and journey step name this card and insert as in scope; no case beyond the rule rows above |

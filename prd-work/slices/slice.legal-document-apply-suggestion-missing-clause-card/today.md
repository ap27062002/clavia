---
slice: slice.legal-document-apply-suggestion-missing-clause-card
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-632
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.missing-clause-suggestions
---

# Today: a missing clause's card adds the playbook's wording where the run placed it

Read on branch book/lb-632-missing-clause-suggestions, after chg.2026-11-13.missing-clause-suggestions
put the six decided rules and the one-way decision in the book. Before this slice's code, a row
under "Missing from this document" had a summary and View playbook clause only; `hideSuggestion`
was always true for `position === 'missing'`, so no card, no wording and no Add existed for it.

## 1. The ask
Atlas LB-632 (raised under LB-228, flagged to Sujal Aggarwal by Harshal Kotti): the review list's
Missing section shows a summary and View playbook clause only; give each missing clause a
suggestion card, from the playbook's Starting Position and Fallbacks, with an insertion place.
Apoorva Ankit answered the six questions (comment e_6af758ee2167333e4f11965c, replying to
e_6af7580d92d8ed2618a3edeb): "ok but no place found end of the doc". The place question is his
one-way decision, dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it.

This is a **feature**: write-prd's way already put the rows in the book
(chg.2026-11-13.missing-clause-suggestions, status open — written, not yet merged by write-back).
`chg.md` adds no new row; it carries the book_change's rows forward unchanged (F2).

## 2. Rows it touches (feature rows, from the book_change)
| id | page | role |
|---|---|---|
| legal-document.apply-suggestion.r.a-missing-clause-gets-a-card | part-4-requests/legal-document/apply-suggestion.md | built by this slice |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | part-4-requests/legal-document/apply-suggestion.md | built by this slice |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | part-4-requests/legal-document/apply-suggestion.md | built by this slice |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | part-4-requests/legal-document/apply-suggestion.md | built by this slice |
| legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording | part-4-requests/legal-document/apply-suggestion.md | built by this slice |
| legal-document.undo-suggestion.r.undo-takes-an-insert-out | part-4-requests/legal-document/undo-suggestion.md | built by this slice |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | part-4-requests/legal-document/run-playbook.md | built by this slice: the pane side (card and insert) only; the run's own analysis is "not built", owned by the agent team |
| legal-document.run-playbook.r.an-inserted-clause-stays-under-missing | part-4-requests/legal-document/run-playbook.md | built by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | built by this slice |
| feat.request-doc-playbook-ask.step.insert-missing | part-4-requests/feature-request-doc-playbook-ask.md | built by this slice |

## 3. Code read
| file | what it does here |
|---|---|
| fe:review/logic/reviewClauseRows.ts | `toReviewClauseFromRow` reads `insert_after_number`/`insert_after_title` off the run's row into `addAt` when the row is `missing` and `should_add !== false`; `should_add === false` (playbook wants it left out) keeps `addAt` unset, so no card is offered |
| fe:review/logic/reviewClauses.ts | `AddPlace` type; `addPlaceLabel` renders "Add after `<number> <title>`" or "Add at the end of the document"; `toAddEngineClause` builds the `EngineClause` an add writes: `clauseText` is the paragraph it goes after unchanged, `proposedText` is that paragraph plus the wording as a new paragraph |
| fe:review/logic/sectionNumbers.ts | `addPointFor` walks the numbered paragraphs for the section the run named (its heading, body and subsections, by `isInside`), returns its last paragraph, or the document's last paragraph with no section found; `nextNumber` computes the typed heading ("3.2" → "3.3") when the numbers are typed rather than drawn by Word's own list numbering |
| fe:review/logic/playbookOptions.ts | `withPlaybookOptions` routes an `addAt` clause to `offeringWordingsToAdd`, which reads the playbook's drafted wordings (Starting Position first, each Fallback after) into `ReviewClause.options`; a clause with none drafted keeps `options: []` and `hideSuggestion` stays true |
| fe:review/logic/appliedPositions.ts | `withAppliedPositions` leaves a clause whose `detail.suggestion.addLabel` is set exactly where it is (under Missing) instead of moving it to the position the apply settled on, until the next run re-checks it |
| fe:review/session/useWordActions.ts | `engineClauseFor` turns an `addAt` clause into the add's `EngineClause` via `host.addPoint` and `toAddEngineClause`; `applySuggestion`, `addCommentSuggestion` and `undoSuggestion` all route through it, and `withAdded` keeps `addAfter`/`addText` on the clause's record so Undo finds the same paragraphs after a reload |
| fe:review/parts/CardControls.tsx | `ApplyMenu`/`ApplyModeItem` take a `verb` ("Apply" or "Add") and show `ADD_MODE_LABEL` (Add as tracked change / without tracking / with comment) for an add |
| fe:review/parts/SuggestionCard.tsx | shows `suggestion.addLabel` under the redline; `canComment` allows Add with comment even though the whole wording is an insertion; the applied state reads "Added" instead of "Applied" when `addLabel` is set |
| fe:review/labels.ts | `ADD_MODE_LABEL` record, the Add equivalents of `APPLY_MODE_LABEL` |
| fe:documentHost/types.ts | `DocumentHost.addPoint?` — optional, so a host without it (the request page's web host) offers no Add; only `wordHostFrom` implements it |
| fe:word/useWordHost.ts | `addPoint` reads the live paragraphs through the bridge and calls `addPointFor` |
| fe:review/logic/__tests__/addMissingClause.test.ts | new test file: covers `addPointFor` (named section, subsections, typed vs. list numbering, no section found), `offeringWordingsToAdd`, `toAddEngineClause`, and the Undo-after-reload record shape |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A missing row's `insert_after_number`/`insert_after_title` become `addAt`; `should_add === false` gives no `addAt` (none). | legal-document.apply-suggestion.r.a-missing-clause-gets-a-card | fe:review/logic/reviewClauseRows.ts "const addAt = position === 'missing' \&\& row.should_add !== false ? addPlaceOf(row) : undefined" | yes |
| t.02 | The card shows "Add after `<number> <title>`" when the run named a place, else "Add at the end of the document". | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:review/logic/reviewClauses.ts "return named ? \`Add after ${named}\` : 'Add at the end of the document'" | yes |
| t.03 | Add is the same three choices as Apply, named with the Add verb, each with the undo-note tooltip. | legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | fe:review/labels.ts "tracked: 'Add as tracked change',\n  untracked: 'Add without tracking',\n  comment: 'Add with comment',"; fe:review/parts/CardControls.tsx "verb?: 'Apply' \| 'Add'" | yes |
| t.04 | The place the clause goes after is found by `addPointFor`: the last paragraph of the named section (its subsections included), else the document's last paragraph. | legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | fe:review/logic/sectionNumbers.ts "if (!heading) return { after: lastOfDoc.text.trim() }" | yes |
| t.05 | An inserted clause takes the next number at the level of the clause it follows, typed only where the section's own numbers are typed (not where Word draws the list number). | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/sectionNumbers.ts "const typed = sectionNumber \&\& !(heading.paragraph.list ?? '').trim() ? \`${nextNumber(sectionNumber)} \` : undefined" | yes |
| t.06 | A missing clause the playbook drafted no wording for keeps `options: []` and no Add. | legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording | fe:review/logic/playbookOptions.ts "return options.length ? { ...clause, options, optionId: options[0]!.id, hideSuggestion: false } : clause" | yes |
| t.07 | Undo on an inserted clause takes the whole added text back out, from what the record kept, and the card returns to Add. | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:review/session/useWordActions.ts "typeof added?.addAfter === 'string' \&\& typeof added.addText === 'string' ? toAddEngineClause(clause, added.addAfter, added.addText) : toEngineClause(clause)" | yes |
| t.08 | An inserted clause stays under Missing, marked added, until the next run checks it. | legal-document.run-playbook.r.an-inserted-clause-stays-under-missing | fe:review/logic/appliedPositions.ts "if (clause.detail?.suggestion?.addLabel) return clause" | yes |
| t.09 | Only the Word host implements `addPoint`; a host without it (the request page's web `DocumentHost`) offers no Add. | legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | fe:documentHost/types.ts "addPoint?: (place: { number?: string; title?: string }) => Promise<AddPoint \| undefined>"; fe:word/useWordHost.ts "addPoint: async (place) =>" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the review clause row's `insert_after_number`/`insert_after_title`/`should_add` fields, read by `toReviewClauseFromRow`; no other stored JSON path carries an add place | 1 (already a claim, t.01) |
| used-by | grep for `addAt`, `addLabel`, `addPoint` across `app/src`: only reviewClauseRows → reviewClauses → playbookOptions/appliedPositions/CardControls/SuggestionCard/useWordActions → useWordHost read or set them | 0 new |
| history | an add writes no new history table; it is recorded the same way any apply is (the clause record), which legal-document.apply-suggestion.r.history already covers | 0 |
| timer | none | 0 |
| shared-code | `ApplyMenu`/`ApplyModeItem` and `toEngineClause`/`selectedOption` are shared by the ordinary Apply path; both paths were read to confirm the `verb`/`addAt` branches do not change ordinary Apply behaviour | 0 |
| copy | the request page's side pane reads the same `ReviewedClause.detail.suggestion`, so `addLabel` and the "Add"/"Added" wording show there too; only the insert itself needs `host.addPoint`, which that host lacks | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- Before this slice's commit (5d72261c), `hideSuggestion` was unconditionally true for a missing
  clause and no `addAt`/`addPoint`/`ADD_MODE_LABEL` code existed; t.01 to t.09 hold only on this
  branch's commit.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The request page's web `DocumentHost` has no `addPoint`, so a missing clause's card there shows the place but offers no Add; this is recorded as a gap, not fixed here, since `should_add` needs a pending QA backend change before the web host can be built against it. | no | t.09 |

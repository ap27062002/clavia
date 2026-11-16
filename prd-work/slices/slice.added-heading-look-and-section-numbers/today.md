---
slice: slice.added-heading-look-and-section-numbers
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-secnum
made_at: 2026-11-16T12:48:02Z
status: draft
slice_kind: bug
---

# Today: a clause's own number shown once, a bulleted clause's number found, an added clause's number shown, an added heading's look copied

The code was read on this branch (fix/section-number-shown-once), merge base origin/main (HEAD
f7438348: "An added section heading looks like the heading it follows; an added clause's card
shows its number; bullets do not count in the number look-back").

## 1. The ask
> Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026 (Mutual NDA; no Atlas ticket):
> 1. A clause title that already opens with its own number showed it twice ("6 6. No Warranty",
>    "7 7. Remedies").
> 2. An added section's heading ("8. Indemnification and Liability") took the body style of the
>    paragraph it followed, not the heading look.
> 3. An added missing clause's card showed no section number.
> 4. A clause starting at the 4th or later bullet under a numbered clause showed no number (the
>    look-back of 3 counted bullets).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.a-clause-shows-its-section-number.doubled-numbers-missing-adds-and-bullets | rule-differs | legal-document.run-playbook.r.a-clause-shows-its-section-number | a title already carrying its number got it put in front again; a clause several bullets into a list showed no number; an added clause's own number was never looked up |
| rule-differs:legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number.heading-takes-body-style | rule-differs | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | an added heading's paragraph kept the look of the wording it followed, not the heading it is the next of |

Seeds given to find_touched.py: legal-document.run-playbook.r.a-clause-shows-its-section-number,
legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | part-4-requests/legal-document/apply-suggestion.md | changes | seed; target text kept; the code must follow it for the heading's own style; why: d.02 | t.04, t.05, t.06 |
| legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3 | part-4-requests/legal-document/apply-suggestion.md | not touched | named by the rule, but it is the already-working case (a numbered clause inside a section, Word numbers the list); not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook.r.a-clause-shows-its-section-number | part-4-requests/legal-document/run-playbook.md | changes | seed; target text kept; the code must follow it for a title that already opens with its number, for a clause several bullets into a list, and for a clause once it is added; why: d.01, d.03 | t.01, t.02, t.03 |
| legal-document.run-playbook.x.ana-sees-section-numbers | part-4-requests/legal-document/run-playbook.md | not touched | named by the rule; not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-number | part-4-requests/legal-document/apply-suggestion.md | not touched | answered (Apoorva Ankit, Atlas LB-632, 14 Nov); in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-section-number | part-4-requests/legal-document/run-playbook.md | not touched | answered (Sujal Aggarwal, in chat, 13 Nov, Atlas LB-644); in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | `titleHasNumber` (new) compares the number the host reads for a clause against the number already read out of the clause's own title; the return at the end of the hook no longer always spreads `section` onto the clause, only `section && !titleHasNumber(clause, section)`; added this commit |
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | `placeText` (new, replacing `hasPlace`) reads a non-missing clause's own `clauseText`, and for a missing clause reads `added.get(clause.id)` instead of returning nothing; the hook takes a new 4th parameter `added: ReadonlyMap<string, string> = NONE`, threaded into `placed`, the read's own text list, and the final map lookup; changed this commit |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | `isBullet` (new) reads a paragraph's `list` mark and is true when it is non-empty and holds no letter or digit (a plain bullet glyph, not "a." or "1)"); `LOOK_BACK`'s own doc comment now says "in paragraphs that are not bullets"; added this commit |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | `sectionNumbersFor`'s look-back loop now keeps two counters, `steps` and `bullets`, and only `steps` (non-bullet paragraphs) is bounded by `LOOK_BACK`; a bullet increments `bullets` (bounded by `MAX_BULLETS`, 40) instead of `steps`, so a list of bullets under a numbered paragraph no longer uses up the look-back; changed this commit |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | `addPointFor`'s empty-section branch (no numbered or lettered clause of its own) now returns `headingIndex: heading.index` alongside `heading: true` and the typed `prefix`: the place of the section heading paragraph the new one is the next of; added this commit |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | the `AddPoint` interface gets a new optional field `headingIndex?: number`, documented as "the place of the section heading the new one is the next of... the added heading takes its look, not that of the wording it follows"; added this commit |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | `toAddEngineClause` takes a new 5th parameter `headingFrom?: number` and spreads `{ headingFrom }` onto the returned `EngineClause` when it is not undefined, with the comment "a new section's heading looks like the heading it follows, not like the wording above it"; changed this commit |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | the add path's call becomes `toAddEngineClause(clause, point.after, text, point.index, point.headingIndex)`, so `AddPoint.headingIndex` reaches `EngineClause.headingFrom`; changed this commit |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | new `addedTexts`, a memoised `ReadonlyMap<string, string>` built from `Object.entries(records)` keeping only records whose `addText` is a non-empty string, keyed by clause id, returned from the hook alongside `appliedClauseIds`; added this commit |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | `useSectionNumbers(host, review.clauses, isRunning, word.addedTexts)`: the fourth argument, `word.addedTexts`, is new; changed this commit |
| fe:word/engine/types.ts | n/a | n/a | yes | `EngineClause` gets a new optional field `headingFrom?: number`, documented "the place of the paragraph whose style and font the first added paragraph takes: the section heading a new section's heading follows. Unset, it reads as the paragraph it was added after"; added this commit |
| fe:word/engine/apply/word/writePlan.ts | n/a | n/a | yes | new exported function `styleAsHeading(context, added, headingAt, writeMode)`: loads the heading paragraph at `headingAt` and its font (name, size, bold, italic, color); turns `changeTrackingMode` to `'Off'`, sets `added.style = heading.style` and copies each loaded font property onto `added.getRange('Content').font`, then restores `changeTrackingMode` to `writeMode` in a `finally`; returns `false` when there is no paragraph at `headingAt`, `true` once the copy succeeds |
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | `commit` now reads `const added = run.clause.addsAfter ? [...queued.firstNew.values()][0] : undefined`; when `added` exists and `run.clause.headingFrom !== undefined`, it calls `styleAsHeading(run.context, added, run.clause.headingFrom, writeMode)` inside a try/catch that falls back to tracing `'heading', 'SKIPPED'` on failure, with the comment "the look is a help: a heading left in body style never fails an apply" |
| fe:review/logic/__tests__/addMissingClause.test.ts | n/a | n/a | yes | the empty-section case's expected `AddPoint` now includes `headingIndex: 5`; the "the number and heading an added clause takes (G6)" describe block's own case now expects `headingIndex: 0` too; changed this commit |
| fe:review/logic/__tests__/sectionNumbers.test.ts | n/a | n/a | yes | new describe block "a clause inside a bulleted list": one test shows `sectionNumbersFor` returns `'1.3'` for a clause read from the 5th bullet under "1.3 Confidential Information does not include...", another shows a clause 4 plain (non-bullet) paragraphs above any number still returns `undefined`; added this commit |
| fe:review/session/__tests__/useSectionNumbers.test.ts | n/a | n/a | yes | new describe block "an added missing clause": a fake host whose `sectionNumbers` returns `'8'` only for text starting "8. Indemnification"; a clause `{ id: 'indemnity', position: 'missing' }` with `added = new Map([['indemnity', '8. Indemnification and Liability\n...']])` passed as the hook's 4th argument now shows `section: '8'`, while a second missing clause with no entry in `added` shows `undefined`; added this commit |
| fe:word/dev/__tests__/missingClausePlace.test.ts | n/a | n/a | yes | "the add point names the paragraph by its place, the last of section 3" now expects `headingIndex: 4` added to the result; changed this commit |
| fe:word/dev/__tests__/addedHeadingStyle.test.ts | n/a | n/a | yes | new file: `describe('an added section heading looks like the heading it follows')`; for each of 3 apply modes it opens a fake Word document with "6. No Warranty" and "7. Remedies" as `Heading 2` paragraphs, builds an `AddPoint` from `addPointFor`, applies an add of "Indemnification and Liability" after "7. Remedies", and asserts the written paragraph is at `Heading 2` style, the paragraph below it stays `Normal`, the paragraph it followed is untouched, and `doc.changes().every((change) => change.kind !== 'format')` is true (no tracked format change); a second test shows a clause added inside a section ("2.4") gets `point.heading` and `point.headingIndex` both `undefined` |

(`touched.json`'s `code` list is empty: these two rule rows' own `sources:` lines name no `fe:`
file, so `find_touched.py`'s grep over the seed rules alone found none; the files above are the
ones this commit actually changed, found by reading `git show 6c65bb12 f7438348` directly, as the
reader must when a fix is already committed before this skill run.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A clause's title is read for its own number before the document's number is put in front of it: `titleHasNumber(clause, number)` parses the title the same way a document paragraph's number is parsed (`paragraphNumber`), and the hook's own final map only adds `section` when the title does NOT already carry that same number. Before this fix, the hook spread `section` onto every clause that had one, however its title read, so a title read straight from the document's own heading ("6. No Warranty") showed the number twice. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useSectionNumbers.ts "A title that already opens with the number" | no |
| t.02 | The look-back that finds an unnumbered clause's section number now walks past bullets for free: only a non-bullet paragraph counts against the limit of 3 (`steps`), while a bullet paragraph counts against a separate, much larger limit (`bullets`, 40). Before this fix every paragraph walked, bullet or not, counted against the same limit of 3, so a clause starting at the 4th bullet of a list (4 bullets back to the list's own numbered line) found nothing. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/sectionNumbers.ts "the items of a bulleted list under" | no |
| t.03 | A missing clause's number is now looked up too, once it has been added: `placeText` reads `added.get(clause.id)` for a clause whose `position` is `'missing'`, where `added` is a new map of clause id to the text each add actually wrote (`addedTexts` in `useWordActions.ts`, built from `records[id].addText`), passed from `PlaybookReviewScreen.tsx` as `useSectionNumbers`'s 4th argument. Before this fix, a missing clause's `clauseText` is never set (a missing clause has none), so it was never sent to the host to look up a number at all, added or not. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useWordActions.ts "what each added clause wrote (LB-632), so its card can show" | no |
| t.04 | `addPointFor`'s empty-section branch (the clause it follows is itself a section with no numbered or lettered clause of its own) now returns `headingIndex: heading.index`, the place of that section's own heading paragraph, alongside the existing `heading: true` and typed `prefix`. `toAddEngineClause`'s new 5th parameter `headingFrom` carries it onto `EngineClause.headingFrom`, and `useWordActions.ts`'s add path passes `point.headingIndex` there. Before this fix, `AddPoint` and `EngineClause` carried no such place, so nothing downstream could find the heading paragraph whose look the new one should take. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/sectionNumbers.ts "the added heading takes its look, not that of" | no |
| t.05 | `writePhase.ts`'s `commit` step, once the clause's own paragraph is written, reads the first newly-queued paragraph (`queued.firstNew`) and, when `run.clause.headingFrom` is set, calls the new `styleAsHeading(run.context, added, run.clause.headingFrom, writeMode)` to copy that paragraph's `style` and font (name, size, bold, italic, color) from the heading paragraph at `headingFrom`, with change tracking turned off for the copy and restored after, inside a try/catch that traces `'SKIPPED'` on failure rather than failing the apply. Before this fix, a new added paragraph kept whatever default style Word gave it (the look of the paragraph it was inserted after, body text), with no style or font copy at all. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:word/engine/apply/run/writePhase.ts "the look is a help: a heading left in body" | no |
| t.06 | `addedHeadingStyle.test.ts` (new) drives a real add through `applyClause` on a fake Word document with "6. No Warranty" and "7. Remedies" as `Heading 2` paragraphs, and shows the added "8. Indemnification and Liability" paragraph is written at `Heading 2` style, the wording paragraph below it stays `Normal`, no tracked format change is recorded (`doc.changes().every((change) => change.kind !== 'format')`), and Undo puts the document back exactly (`looksOf(doc)` equal to `before`) for all 3 apply modes (`tracked`, `untracked`, `tracked+comment`). Ran `npx vitest run src/word/dev/__tests__/addedHeadingStyle.test.ts`: 4 passed, 0 failed. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:word/dev/__tests__/addedHeadingStyle.test.ts "no formatting change is tracked: that would stop Word" | yes |
| t.07 | `sectionNumbers.test.ts`'s and `useSectionNumbers.test.ts`'s new describe blocks exercise exactly the bullet and added-clause QA cases and pass on this branch; the rewritten `addMissingClause.test.ts` and `missingClausePlace.test.ts` cases pass with `headingIndex` in their expected results. Ran `npx vitest run` across `src/review`, `src/word` and `src/ask` on this branch (HEAD f7438348): 938 passed, 0 failed. | legal-document.run-playbook.x.ana-sees-section-numbers | fe:review/logic/__tests__/sectionNumbers.test.ts "takes the number above the list, however many bullets" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored `AddPoint`/`EngineClause` field; not a json-stored path, every field here (`heading`, `headingIndex`, `headingFrom`, `addedTexts`) is a plain object or in-memory map, never read through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `addPointFor`, `toAddEngineClause`, `useSectionNumbers` and `useWordActions`'s return value | 2 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer or clock reading is involved in showing or copying a number or a style | 0 |
| shared-code | grep for every other reader of `EngineClause.headingFrom` and of `ReviewedClause.section` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `addPointFor` (`sectionNumbers.ts`) | `engineClauseFor`'s `toAddEngineClause(..., point.headingIndex)` call (`useWordActions.ts`), and `missingClausePlace.test.ts`'s own `addPoint()` helper | the `AddPoint` object returned in memory, never persisted | both callers now receive a `headingIndex` field they did not before; `useWordActions.ts` reads it and passes it on, and the dev test asserts on it directly; neither caller ignored `AddPoint`'s shape before this commit, so no caller silently dropped the new field | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/session/useWordActions.ts "toAddEngineClause(clause, point.after, text, point.index, point.headingIndex)" |
| h.02 | used-by | `records[id].addText` (set by `useWordActions.ts`'s apply path, read by `afterAddUndone`, LB-632) | `addedTexts` (new, same file), read by `PlaybookReviewScreen.tsx`'s `useSectionNumbers` call | the `records` map kept for Undo (in memory for this review session) | `afterAddUndone` already reads `addText` to find the last added line for a later Undo's re-point (G6); this commit adds a SECOND reader of the same field, for the section-number lookup of a missing-now-added clause. Neither reader changes what the other sees (both read, neither writes), but a missing clause whose `addText` is empty or whitespace-only (`addedText` can return just a prefix with empty wording) is filtered out of `addedTexts` by its own `.trim()` check, so such a clause shows no number, same as before this fix (not a new gap, since the book's own rule already says a clause with no place shows no number) | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useWordActions.ts "typeof record?.addText === 'string' && record.addText.trim()" |
| h.03 | shared-code | `AddPoint.headingIndex` (`sectionNumbers.ts`) | `EngineClause.headingFrom` (`types.ts`) | nowhere persisted; both are in-memory object shapes | the two fields carry the same place (a paragraph index) under two different names across the `toAddEngineClause` boundary; a future reader that assumes the names match across both types (for example a generic serializer keyed by field name) would miss the rename. `writePhase.ts` and `addedHeadingStyle.test.ts` both read it correctly by its `EngineClause` name, `headingFrom` | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:word/engine/types.ts "the section heading a new section's heading follows. Unset, it reads" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.run-playbook.r.a-clause-shows-its-section-number | "show before each clause's title the section number the document shows for that clause", with no exception for a title that already carries that number | before this fix, the number was shown before the title even when the title already opened with it, so the row carried the number twice ("6 6. No Warranty") | wrong-fact |
| d.02 | t.04, t.05 | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | an inserted clause's heading has "a heading with the next number at that clause's level, in that clause's style" | before this fix, the added heading's paragraph kept the look of the wording paragraph it was inserted after (body style and font), because nothing copied the style or font of the section heading it is the next of | wrong-fact |
| d.03 | t.02, t.03 | legal-document.run-playbook.r.a-clause-shows-its-section-number | "a clause missing from the document... shall show no number" (and otherwise shows the document's own number, implying any clause with a place in the document gets one) | before this fix, a clause several bullets into a list showed no number even though the document does show one for it (the look-back ran out on bullets), and a missing clause that was added and now has a place in the document still showed none, because it was never looked up at all | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and the test in `useSectionNumbers.test.ts` ("is left off a title that already opens with
  it") show the doubled-number gap was real before `titleHasNumber` existed, and is fixed on this
  branch (6c65bb12). t.02 and `sectionNumbers.test.ts`'s bullet tests show the look-back gap was
  real and is fixed (f7438348). t.03 and `useSectionNumbers.test.ts`'s "an added missing clause"
  test show the no-lookup gap was real and is fixed. t.04, t.05 and t.06 (`addedHeadingStyle.test.ts`)
  show the body-style gap was real and is fixed. t.07 shows the whole suite passes on this branch
  (HEAD f7438348): `npx vitest run` across `src/review`, `src/word` and `src/ask`, 938 passed, 0
  failed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `MAX_BULLETS` (40) caps how many bullets the look-back will walk past before giving up; a list of more than 40 bullets under one numbered clause (not seen in either QA document) would show no number for a clause deep enough into it, the same as the old gap for a shorter list. Is 40 the right cap, or should the look-back walk past every bullet with no limit? | no | t.02 |
| o.02 | `styleAsHeading` copies `style`, `name`, `size`, `bold`, `italic` and `color` from the heading paragraph, but not every font property Word can carry (underline, highlight, spacing). A heading styled with one of those left out would copy its paragraph style but not that one look. Is the 5-property copy enough, or should it copy the heading's whole font object? | no | t.05, t.06 |

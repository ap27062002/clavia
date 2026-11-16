---
slice: slice.new3-4-undo-of-one-of-two-adds
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-new34
made_at: 2026-11-16T11:27:33Z
status: draft
slice_kind: bug
---

# Today: undoing one of two clauses added at one place glues nothing and leaves no empty line

The code was read on this branch (fix/two-adds-one-place), merge base origin/main
(HEAD 964b7536: "LB-897: a gateway's 504 keeps the clauses on screen; no failure shows a web page; the pane waits 10 minutes (#719)"), after fix commits 1b94f8a0
("NEW 3, NEW 4: undoing one of two clauses added at one place glues nothing and leaves no empty line")
and e184b9cb ("A second clause added at the same place goes after the first, with the next number") on top of it.

## 1. The ask
> Sujal Aggarwal, QA in real Word on the web after #715 (16 Nov 2026): two missing clauses with the
> same place "Add after 3 Compelled Disclosure" went in as 3.1 then 3.2 (NDA copy B, 1,040 to 1,067
> to 1,106 words). NEW 3: undoing 3.1 alone glued 3.2 onto section 3's last paragraph ("...legally
> required.3.2 Either Party..."). NEW 4: undoing 3.2 alone left an empty paragraph between 3.1 and
> section 4. Undoing both, in either order, was clean.

> Sujal Aggarwal, QA in real Word on the web (NDA copy C, 16 Nov 2026), found by the Addin test
> session: a run named the same place, "Add after 3 Compelled Disclosure", for two missing clauses,
> "Term and Survival" and "Termination". Ana inserted "Term and Survival" first, as "4. Term and
> Survival". Inserting "Termination" next put it BEFORE "Term and Survival", also as "4.": two
> clauses sharing one number, with the second landing ahead of the first.

Seeds given to find_touched.py: legal-document.undo-suggestion.r.undo-takes-the-apply-back (Undo
must put the clause's words back as they were before the apply), legal-document.undo-suggestion.r.undo-takes-an-insert-out
(Undo of an inserted missing clause takes the whole clause back out and leaves the clauses before
and after it as they were), legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number
(what number an inserted clause takes), legal-document.apply-suggestion.r.where-a-missing-clause-goes
(the card says where the missing clause goes).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | part-4-requests/legal-document/apply-suggestion.md | changes | added by reader: its own sentence is unchanged (target text kept); the same book id LB-632's sibling end-of-document bug also pointed its own fix at; "as a clause of its own after that one" did not hold through Undo for a second clause added right after the first one, at a place in the middle or at the document's end | t.01, t.02, t.03, t.05 |
| legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | part-4-requests/legal-document/apply-suggestion.md | changes | added by reader: not in touched.json (a brand new row); added to the book directly through write-prd (chg.2026-11-16.second-add-order), as a book bug must, before this row was read here; status unknown, blocked on q.legal-document-missing-clause-second-add-order | t.06, t.07, t.08 |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | part-4-requests/legal-document/apply-suggestion.md | reads | added by reader: not in touched.json (a second seed); its own sentence is unchanged (decided, untouched by this slice) -- "the next number after the clause it follows" did not say which clause a SECOND add follows when one is already inserted at the same place; the new rule above covers that case | t.06, t.07, t.08 |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | part-4-requests/legal-document/run-playbook.md | reads | added by reader: not in touched.json (a second seed); its own sentence is unchanged (decided, untouched by this slice); it names one place for a missing clause, and says nothing about two missing clauses from the same run sharing one place -- the precondition both this slice's bugs share. Already named as a predicted similar miss (sm.14) by the hunt for bug.undo-of-one-of-two-adds | t.06, t.08 |
| legal-document.undo-suggestion.r.undo-takes-an-insert-out | part-4-requests/legal-document/undo-suggestion.md | reads | seed; its own sentence is unchanged (decided, untouched by this slice) -- "leave the clauses before and after it as they were" did not hold for a second clause added right after the first one, at a place in the middle or at the document's end; the code must now follow it there too | t.01, t.02, t.03, t.05 |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | part-4-requests/legal-document/undo-suggestion.md | reads | seed; its own sentence is unchanged (decided, untouched by this slice); Undo must still put the clause's own words back exactly, with no tracked change of the undo left glued onto a clause that stays | t.01, t.04 |
| legal-document.undo-suggestion.t.undo | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.x.ana-undoes-an-insert | part-4-requests/legal-document/undo-suggestion.md | reads | the nearest book example to this bug: undoing one inserted clause when another is not involved; the new tests add the two-clauses-at-one-place case beside it | t.05 |
| legal-document.undo-suggestion.x.ana-undoes-fallback-1 | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion~legal-document.l.artifact | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-second-add-order | part-4-requests/legal-document/apply-suggestion.md | changes | added by reader: not in touched.json (a brand new question); added to the book directly through write-prd (chg.2026-11-16.second-add-order); open, for Apoorva Ankit, recommended option is Sujal Aggarwal's call | t.06, t.08 |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-how-inserted | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/undo/collect.ts | n/a | n/a | yes | `classifyChange` marks a bare inserted paragraph mark (`newParagraph`, no words, one more line than the original) with `bare: true`; `collectOurs` now splits `bareMarks` out of `fitAll`/`sweep` so a bare mark of mine is never swept into `ours` by the ordinary fit test (changed this commit) |
| fe:word/engine/undo/runUndo.ts | n/a | n/a | yes | new `rejectBareMarks`: for each bare mark, reads the paragraph after it; if that paragraph still holds words it `accept()`s the mark (keeps the break, drops only its tracking -- NEW 3); if the paragraph after is empty it `reject()`s the mark. New `removeEmptyLeftover`: once a bare mark is rejected, a paragraph it leaves empty is deleted with Track Changes off; at the document's end the anchor's own mark is removed instead so the anchor becomes the last paragraph again (NEW 4) (changed this commit) |
| fe:word/engine/undo/readChanges.ts | n/a | n/a | yes | `readClauseChanges` now also returns `paragraphOf`, which paragraph (by index) each tracked change was listed on, so `rejectBareMarks` can find the right `Word.Paragraph` for each bare mark's position (changed this commit) |
| fe:word/engine/undo/undoApply.ts | n/a | n/a | yes | `undoApply` now passes `addedFirstLine` (the add's own first added line, `clause.proposedText.split('\n')[1]`) into `runUndo` whenever the clause is an insert (`clause.addsAfter`), so `runUndo` can tell whether the paragraph after the anchor was this add's own line before the reject (changed this commit) |
| fe:word/dev/fakeWord/ranges.ts | n/a | n/a | yes | the fake Word's paragraph-insert now places the new mark on the paragraph itself everywhere in the document (not only away from the document's last paragraph, as before): the inserted mark goes on the OLD paragraph's own position, the new paragraph keeps the old mark, and a second insert right after one already by the same author joins its own mark into that insertion, matching the Script Lab probe of Word on the web, 16 Nov (changed this commit) |
| fe:word/dev/fakeWord/base.ts | n/a | n/a | yes | `FakeObject._read` now answers `isNullObject: false` for any object that was loaded for some other field, once loaded, so code written to call `getNextOrNullObject()` and then load `text` also gets `isNullObject` answered, as real Word does (changed this commit) |
| fe:word/dev/__tests__/twoAddsAtOnePlace.test.ts | n/a | n/a | yes | new file this commit, 4 tests (`describe.each` over "in the middle" / "at the end of the document"): adds two missing clauses at the same place, then undoes the first alone (the second stays its own paragraph, the anchor is unchanged -- NEW 3) or the second alone (no empty paragraph is left after the first -- NEW 4); all 4 fail on main (pre-fix) and pass on this branch |
| fe:word/engine/undo/__tests__/collect.test.ts | n/a | n/a | yes | describe block "a paragraph mark the apply added" changed: the bare mark of a new paragraph is now asserted into `bareMarks` and out of `ours` (`expect(collected.ours).toEqual([1]); expect(collected.bareMarks).toEqual([0])`), and the no-new-paragraph case now also asserts `bareMarks` is empty (changed this commit) |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | new `afterEarlierAdds(point, records, self)`: walks `records` for an earlier add whose own `addAfter` matches the current add point's `after`, moves the point past that earlier add's last line, and numbers the new point after the earlier add's own number (`restyle(lines[0], nextNumber(theirs))`); loops (`seen` set) so a third add chains after a second the same way (changed this commit, e184b9cb) |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | `engineClauseFor` now calls `afterEarlierAdds(found, records, clause.id)` on the add point `host.addPoint` returns, before building the clause's text, so a second add at the same place is numbered and placed after any clause the pane's own `records` already shows added there (changed this commit, e184b9cb) |
| fe:word/dev/__tests__/twoAddsNumbered.test.ts | n/a | n/a | yes | new file this commit (e184b9cb), tests "a second clause added at the same place" (direct `afterEarlierAdds` unit cases, a third chaining after a second) and `describe.each` over "in the middle" / "at the end of the document" x tracked/untracked: adds "Term and Survival" then "Termination" at the same anchor and asserts "4." then "5." in that order; all pass on this branch |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:App.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/bindings.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/contracts.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/signing.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |

(Every `be:` and `fe:` file above that find_touched.py listed by its table-name grep, and that this
commit does not change, is marked skipped: this fix touches only the Word add-in's undo engine, its
fake-Word test double and their tests, files the grep cannot find because they name no
`legal_document`/`legal_request`/`legal_comment` table literally. The 101 code files of
touched.json are all accounted for, either read above by name or in the `WORKFLOW_DEFINITION` rows
above.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `classifyChange` now sets `bare: true` on a bare inserted paragraph mark, and `collectOurs` keeps every `bare` candidate out of `fitAll` (so out of `ours`) and returns it separately as `bareMarks`. Before this fix, a bare mark that fit the "new paragraph" test was swept straight into `ours` with every other change the apply made, so Undo rejected it unconditionally along with the clause's own words. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/collect.ts "bareMarks = cands.filter((cand) => cand.bare && inSession(cand))" | no |
| t.02 | `runUndo`'s new `rejectBareMarks` reads the paragraph after each bare mark before deciding: when that paragraph still holds words (a second clause added right after the first, or the document going on), it calls `.accept()` on the mark, which drops only the tracking and keeps the paragraph break; only when the paragraph after is left empty does it call `.reject()`, which is the only case where rejecting the mark does what the book already asks (take the inserted clause out whole, leaving the clauses before and after it as they were). Before this fix, the bare mark was always rejected, which always joined the two paragraphs, gluing a clause added after the undone one onto the clause before it (NEW 3). | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:word/engine/undo/runUndo.ts "const keep = next !== undefined && lineKey(next) !== ''" | no |
| t.03 | `runUndo`'s new `removeEmptyLeftover` runs after a bare mark is rejected: if the paragraph after the anchor is now empty (its own mark carried no change of its own), it deletes that paragraph outright with Track Changes off, or, at the document's end, removes the anchor's own mark instead so the anchor becomes the document's last paragraph again. Before this fix, nothing removed that empty paragraph, so Undo of one add at the end of two back-to-back adds left a blank line behind (NEW 4). | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:word/engine/undo/runUndo.ts "if (after.isNullObject) anchor.getRange('Content').getRange('End').expandTo(next.getRange('Start')).delete();" | no |
| t.04 | `readClauseChanges` now returns `paragraphOf`, the paragraph index each tracked change was listed on; `rejectBareMarks` uses it to find the real `Word.Paragraph` object for a bare mark's position, rather than assuming the mark sits on the same paragraph queried for the clause's own changes. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/readChanges.ts "const paragraphOf = lists.flatMap((list, index) => list.items.map(() => index));" | no |
| t.05 | `twoAddsAtOnePlace.test.ts` (new, 4 tests) exercises exactly the QA case: two missing clauses added at one place (middle of the document, and at its end), undone one at a time in either order. All 4 fail on main (pre-fix: NEW 3 glues the second clause onto the paragraph before it; NEW 4 leaves an empty paragraph) and pass on this branch. | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:word/dev/__tests__/twoAddsAtOnePlace.test.ts "the second stays a paragraph of its own, and the anchor" | yes |
| t.06 | `afterEarlierAdds` (new, `sectionNumbers.ts`) walks the pane's `records` for an earlier add whose `addAfter` matches the current add point, moves the new point past that earlier add's own last line, and numbers the new clause after the earlier one's own number (a number typed by hand follows theirs; a list number Word draws, for the paragraph itself). Before this fix, nothing did this: a second add at the same place used the place the run named as-is, ahead of any clause already inserted there, with the same number. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/sectionNumbers.ts "export function afterEarlierAdds(" | not-in-book |
| t.07 | `useWordActions.ts`'s `engineClauseFor` calls `afterEarlierAdds(found, records, clause.id)` on the place `host.addPoint` returns, before building the clause's text, so the written clause's own heading already carries the moved-past number, not only the record kept afterward. | legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | fe:review/session/useWordActions.ts "const point = found ? afterEarlierAdds(found, records, clause.id) : undefined" | not-in-book |
| t.08 | `twoAddsNumbered.test.ts` (new, this commit) proves the QA case directly: "Term and Survival" then "Termination" at the same anchor read "4. Term and Survival" then "5. Termination" in that order, in the middle of the document and at its end, tracked and untracked; undoing either first and then the other puts the document back exactly. | legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | fe:word/dev/__tests__/twoAddsNumbered.test.ts "a second clause added at the same place" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored apply/undo record's `addAfter`/`addText`/`addIndex` fields; not a json-stored path, these are plain `ClauseRecord` fields kept in memory, never through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `collectOurs`, `classifyChange`, `readClauseChanges`, `rejectBareMarks`, `removeEmptyLeftover` | 2 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: Word's own to-the-minute or to-the-ms tracked-change timestamp is read, not a timer this code sets | 0 |
| shared-code | grep for every reader of `ClauseRecord.addsAfter`/`proposedText` outside `reviewClauses.ts`/`useWordActions.ts` and `undoApply.ts` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `collectOurs`'s new `bareMarks` field | `runUndo`'s `rejectBareMarks` | the returned `Collected.bareMarks` array | every other reader of `Collected` (none outside `runUndo.ts` and its tests) must still read `ours`/`formatOurs`/`runWindow` the same way; adding a field broke no existing reader, since none destructured `Collected` with a fixed key list | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/runUndo.ts "paragraphOf, bare: collected.bareMarks" |
| h.02 | used-by | `readClauseChanges`'s new `paragraphOf` field | `runUndo`'s `rejectBareMarks` | the returned `ClauseChanges.paragraphOf` array, same length and order as `proxies`/`changes` | `rejectBareMarks` indexes `args.paragraphOf[position]`; any future change to how `proxies` or `changes` are ordered must keep `paragraphOf` in the same order, or a bare mark's reject/accept would be applied to the wrong paragraph | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:word/engine/undo/readChanges.ts "const paragraphOf = lists.flatMap((list, index) => list.items.map(() => index));" |
| h.03 | shared-code | `ClauseRecord.addsAfter` / `proposedText` | `undoApply`'s new `addedFirstLine` (read to build `RunUndoArgs`) | the in-memory `ClauseRecords` map kept by the review session, never persisted outside it | a third reader that changes what `proposedText`'s first line means (for example dropping the leading section-number line) would silently change what `addedFirstLine` is compared against in `runUndo`'s `sameLine` check | legal-document.undo-suggestion.r.undo-takes-an-insert-out | fe:word/engine/undo/undoApply.ts "clause.proposedText.split('\n')[1] ?? ''" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03, t.04 | legal-document.undo-suggestion.r.undo-takes-an-insert-out | Undo of an inserted missing clause shall "take the whole inserted clause ... back out ... leave the clauses before and after it as they were", with no exception for a second clause added right after the first at the same place | before this fix, undoing one of two clauses added at the same place either glued the surviving clause onto the paragraph before it (undoing the first) or left an empty paragraph behind (undoing the second), in the middle of the document and at its end; the rule's promise to "leave the clauses before and after it as they were" broke in exactly this case | wrong-fact |
| d.02 | t.06, t.07, t.08 | legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | the rule is `unknown`, with an open question (q.legal-document-missing-clause-second-add-order, for Apoorva Ankit) over whether a second add at a place that already has an earlier add goes after it with the next number, goes exactly where the run named ahead of the earlier add, or is refused until the earlier one is settled | `afterEarlierAdds` already settles it: a second add walks the pane's own records and moves past any earlier add at the same place, numbering it after theirs -- the recommended option, live in QA (NDA copy C, 16 Nov 2026) ahead of the PM's answer | unknown-settled |

## 7. Already true?
Answer: no
- t.01 to t.04 show the gap was real before this fix: a bare paragraph mark was always rejected
  unconditionally, which either glued two surviving paragraphs together (NEW 3) or left an empty
  paragraph with no change of its own behind (NEW 4), depending on which of the two back-to-back
  adds was undone. t.05 shows the merged fix (commit 19ee63bf) now passes 4 new tests covering
  exactly this case (middle of the document and its end, undoing the first clause or the second),
  which fail on main.
- t.06 to t.08 show the second gap was also real: before commit e184b9cb, a second add at the same
  place went in exactly where the run named, ahead of any clause already added there, with the same
  number (QA, NDA copy C, 16 Nov 2026). The book said nothing about this case at all (d.02), so this
  part was not a question of whether the code already matched a decided rule; it is a book bug,
  fixed through write-prd first (chg.2026-11-16.second-add-order). t.08 shows the merged fix now
  passes new tests proving "4." then "5." in that order, in the middle of the document and at its
  end, tracked and untracked. The PM's answer to q.legal-document-missing-clause-second-add-order
  is still open.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `rejectBareMarks` decides to `accept()` a bare mark (rather than reject it) whenever the paragraph after it still holds words, reasoning that an accepted mark is "this person's own mark from this session" (LB-889's rule about not accepting someone else's pending change is about a DIFFERENT author's change, which `isForeign` already excludes earlier in `collectOurs`; a bare mark only ever reaches `bareMarks` for the current reviewer's own authored marks). Is accepting one's own bare mark, rather than ever leaving a tracked change of the undo behind, the right default, or should a reviewer be told a mark was silently accepted? This was reasoned from the Script Lab probe (16 Nov), not yet retested with a live round-trip against Word on the web itself. | no | t.02 |
| o.02 | `removeEmptyLeftover` deletes the leftover empty paragraph with `context.document.changeTrackingMode = 'Off'`, so its own deletion is never itself a tracked change, even when the document's own Track Changes setting is on for everyone else. Is an untracked deletion of a paragraph the add itself created (and that carries no words of anyone else's) the right behaviour, or should this removal show as a tracked change too, for a counterparty reviewing with Track Changes on? | no | t.03 |

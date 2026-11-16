---
slice: slice.lb-895-896-missing-clause-at-its-place
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb895896
made_at: 2026-11-16T09:27:33Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: a missing clause is added, undone and shown at its place, not found by its words

The code was read on this branch (fix/lb-895-896-missing-clause-place), merge base origin/main
(HEAD 581cb477: "LB-895, LB-896: a missing clause is added, undone and shown at its place, not
found by its words").

## 1. The ask
> Atlas LB-896 (QA, 16 Nov 2026), "Error when applying position.": the first change applied after
> a playbook run, a missing-clause card "Definition of Confidential Information", Starting
> Position, failed with "This wording appears in more than one place, so nothing was changed. Go
> to the clause and apply it there."
>
> Atlas LB-895 (QA, 16 Nov 2026), "Missing clauses suggestion highlighting wrong text": "Changes
> are made somewhere else when applied."

Seeds given to find_touched.py: legal-document.apply-suggestion.r.where-a-missing-clause-goes (the
rule that names the place a missing clause's card shows and inserts into),
legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted (the rule the insert itself
must satisfy at that place), legal-document.undo-suggestion.r.undo-takes-the-apply-back (the rule
Undo must still satisfy once a tie between two copies of the same words exists).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it | decisions/dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | part-4-requests/legal-document/apply-suggestion.md | reads | seed; its own sentence is unchanged (decided); the insert must still put the picked wording in "at the card's place" even when that place's words also sit elsewhere in the document (LB-896) | t.01, t.02, t.05, t.06 |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | part-4-requests/legal-document/apply-suggestion.md | reads | seed; its own sentence is unchanged (decided); the place it names is what the insert, and now Go to, must land on | t.01, t.02, t.03, t.04, t.07 |
| legal-document.apply-suggestion.x.ana-inserts-after-9-2 | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed (an insert where the paragraph before it is unique), not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.no-place-found | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed (LB-632's own example, the end-of-document case), not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.the-place-changed-since | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | part-4-requests/legal-document/undo-suggestion.md | reads | seed; its own sentence is unchanged (decided, untouched by this slice); Undo must still put the clause's words back exactly when two copies of the words it was added after tie, by breaking the tie on the place the add itself used | t.03, t.04 |
| legal-document.undo-suggestion.t.undo | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.x.ana-undoes-fallback-1 | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion~legal-document.l.artifact | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-how-inserted | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-place | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

No book row for Go to (opening a missing clause's card and moving Word to it): grepped prd/ for
`goToClause`, "opening a card", "moves Word", "scrolls", "marks the paragraph" — none name it.
Go to is read here against legal-document.apply-suggestion.r.where-a-missing-clause-goes, the only
book row that names "the place" a missing clause's card shows, since Go to's job is to land on
that same place.

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | `AddPoint` gains `index`: the place (counting every non-empty paragraph from 0) of the paragraph the clause goes after; `addPointFor` returns it alongside `after` on every branch (changed this commit) |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | `toAddEngineClause` takes an optional `index` and puts it on the `EngineClause` as `paragraphIndex`; `afterAddUndone` now also carries the undone clause's `addIndex` onto the clause that followed it (changed this commit) |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | `doAdd` passes `point.index` into `toAddEngineClause` and stores it on the record as `addIndex`; new `addedEngineClause` rebuilds a record's `EngineClause` (now with its `paragraphIndex`) for Undo and for a comment on an added clause (changed this commit) |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | `goToClause` now takes `(clauseId, text)`: for a clause with an `addAt` place (missing from the document), it calls `host.gotoAddPoint(addAt)` instead of `host.goto(text)`; with no `gotoAddPoint` on the host it refuses with "nowhere in the document to go to" (changed this commit) |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | opening a clause's card now calls `session.goToClause(clause.id, clause.clauseText ?? clause.title)`, passing the clause's id so the session can tell a missing clause (no `clauseText`) from one already in the document (changed this commit) |
| fe:word/useWordHost.ts | n/a | n/a | yes | new `gotoAddPoint`: re-derives the add point from the document's current paragraphs and calls the bridge's `selectParagraph(point.index)`; with no add point it refuses "nowhere in the document to go to" (added this commit) |
| fe:word/bridge/wordActions.ts | n/a | n/a | yes | new `selectParagraph(index)`: runs Office.js to load `context.document.body.paragraphs`, select the one at `index`, and report `not-found` if the document no longer has that many paragraphs; exported on `WORD_ACTIONS` (added this commit) |
| fe:word/bridge/types.ts | n/a | n/a | yes | `PlaybookBridge` gains optional `selectParagraph: (index: number) => Promise<BridgeResult>` (changed this commit) |
| fe:documentHost/types.ts | n/a | n/a | yes | `DocumentHost` gains optional `gotoAddPoint?: (place) => Promise<HostResult>`, documented as "Only Word has it so far" (changed this commit) |
| fe:word/engine/types.ts | n/a | n/a | yes | `EngineClause` gains optional `paragraphIndex`: "a paragraph there that reads as the clause wins over a copy, or a look-alike, elsewhere" (changed this commit) |
| fe:word/engine/apply/run/locatePhase.ts | n/a | n/a | yes | new `atPlace(anchor, place)`: picks the candidate at `run.clause.paragraphIndex` only when its `cov` and `fit` are both >= 0.95 (`READS_AS`); `locateClause` uses that candidate alone when found, and only falls back to `breakByNeighbours`/`resolveTies` when it is not, so a stale or wrong place is never forced (changed this commit) |
| fe:word/engine/undo/locateClause.ts | n/a | n/a | yes | `LocateArgs` gains optional `place`; once `pickAnchor` ties more than one candidate, the one at `args.place` is taken alone when exactly one tied candidate sits there, before falling back to `breakTieBySelection` (changed this commit) |
| fe:word/engine/undo/runUndo.ts | n/a | n/a | yes | `RunUndoArgs` gains optional `place`, passed straight into `locateClause` (changed this commit) |
| fe:word/engine/undo/undoApply.ts | n/a | n/a | yes | `runArgs.place` is set from `clause.paragraphIndex` when the apply's `EngineClause` carries one (changed this commit) |
| fe:word/dev/__tests__/missingClausePlace.test.ts | n/a | n/a | yes | new file this commit, 7 tests: an add whose paragraph-before words sit in two places now lands on the one at its own `paragraphIndex`; Undo breaks the same tie by `place`; Go to with no place refuses rather than guessing |
| fe:review/logic/__tests__/addMissingClause.test.ts | n/a | n/a | yes | every existing `addPointFor` case now also expects `index`; new test for `afterAddUndone` carrying `addIndex` onto the clause that followed the undone one |
| fe:word/dev/__tests__/addMissingClauseUndo.test.ts | n/a | n/a | yes | the fixed clock (`2026-11-16T09:00:00Z`) is replaced with `start = Date.now()` read in `beforeEach`, so the 9 existing tests no longer depend on the real clock being before 09:00 UTC on 16 Nov (changed this commit, #706) |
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
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |

(Every `be:` and `fe:` file above that find_touched.py listed by its table-name grep, and that this
commit does not change, is marked skipped: this fix touches only the Word add-in's add/apply/undo
engine, the review logic that wraps it, and the bridge/host layers between them, files the grep
cannot find because they name no `legal_document`/`legal_request`/`legal_comment` table literally.
The 101 code files of touched.json are all accounted for, either read above by name or in the
`WORKFLOW_DEFINITION` rows above.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `addPointFor` now returns `index`, the place (0-based, counting every non-empty paragraph) of the paragraph the clause goes after, on every branch: the end-of-document fallback, the found heading, and the last clause of a section. | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:review/logic/sectionNumbers.ts "the words alone can sit in more than one place, or read like another paragraph" | yes |
| t.02 | `locatePhase.ts`'s `atPlace` picks the candidate paragraph at `run.clause.paragraphIndex` only when it reads as the anchor (its `cov` and `fit` are both >= 0.95); when it does, `locateClause` uses that candidate alone and skips the words-only tie-break (`breakByNeighbours`/`resolveTies`) that LB-896 failed in. Before this fix, a clause whose paragraph-before words sat in two places always fell to the words-only tie-break, which refused with "This wording appears in more than one place" whenever it could not pick one. | legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | fe:word/engine/apply/run/locatePhase.ts "the place the pane named wins when the paragraph there reads as the clause" | no |
| t.03 | `undo/locateClause.ts` breaks a tie between candidates the same way: when `pickAnchor` ties more than one paragraph and exactly one of them sits at `args.place`, that one is taken alone, before `breakTieBySelection` (a Word selection prompt) runs. `undoApply.ts` sets `place` from the apply's own `clause.paragraphIndex`. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/locateClause.ts "breaks a tie between copies (LB-895, LB-896)" | yes |
| t.04 | The place survives a clause added right before another clause being undone: `afterAddUndone` now also copies the undone clause's own `addIndex` onto the clause that followed it, alongside its `addAfter`, so that clause's own Undo (and a later Apply on it) keeps breaking ties by the right place. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "addAfter, ...(typeof addIndex === 'number' ? { addIndex } : {})" | yes |
| t.05 | Opening a missing clause's card (one with no `clauseText`) now calls `host.gotoAddPoint(clause.addAt)` instead of searching the document for the clause's title. `gotoAddPoint` re-derives the add point from the document's current paragraphs and selects the paragraph at its `index` through a new bridge action, `selectParagraph`; it never searches by words. With no place (`addAt` undefined, or no `gotoAddPoint` on the host), it refuses "nowhere in the document to go to" rather than guessing. | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:review/session/useReviewSession.ts "A missing clause has no words there: its title" | no |
| t.06 | `selectParagraph` refuses before it ever calls Office.js when its index is not a usable paragraph place (`!Number.isInteger(index) \|\| index < 0`); otherwise its Office.js call loads `context.document.body.paragraphs`, selects `paras.items[index]`, and reports "not-found" if the document no longer has that many paragraphs. It is never passed any words to search for. | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:word/bridge/wordActions.ts "if (!Number.isInteger(index) \|\| index < 0) return refused('no paragraph to go to')" | no |
| t.07 | `missingClausePlace.test.ts` (new, 7 tests) exercises both bugs directly: an add whose paragraph-before words sit in two places now lands on the one named by its own place instead of refusing as ambiguous (LB-896); Undo breaks the same kind of tie by place; Go to on a missing card with no place refuses instead of marking a look-alike paragraph (LB-895). All 7 fail on main (171c28cd) and pass on this branch. | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:word/dev/__tests__/missingClausePlace.test.ts "the add knew its place only by the words of the paragraph before it" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory `json_id_paths` for a stored add/undo record's `addAfter`/`addText`/`addIndex` fields; not a json-stored path, `addIndex` is a plain in-memory field on `ClauseRecord`, the same shape as `addAfter`/`addText` (LB-632), never read through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `addPointFor`, `toAddEngineClause`, `afterAddUndone`, `locateClause` (both the apply and the undo one), `selectParagraph`, `gotoAddPoint` | 3 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer this code sets; `addMissingClauseUndo.test.ts`'s clock fix reads the real clock instead of a fixed date, which is a test-only change, not a product timer | 0 |
| shared-code | grep for every other reader of `ClauseRecords`/`ClauseRecord.addAfter`/`addText`/`addIndex`, and of `EngineClause.paragraphIndex`, outside `reviewClauses.ts`, `useWordActions.ts` and the locate files | 2 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `addPointFor`'s new `index` field | `useWordActions.ts`'s `doAdd` (reads `point.index`) and `useWordHost.ts`'s `gotoAddPoint` (reads the same `addPointFor` return to drive `selectParagraph`) | the `AddPoint` object returned in memory, never persisted | both callers already read the new field by name (`point.index`); a third caller added later that destructures `AddPoint` without `index` still compiles (it is optional on nothing read elsewhere) but would silently lose the place if it builds its own `EngineClause` | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:review/session/useWordActions.ts "the place too: the words of the paragraph before may sit in more than one place" |
| h.02 | used-by | `EngineClause.paragraphIndex` | `locatePhase.ts`'s `atPlace` (apply) and `undoApply.ts`'s `runArgs.place` (undo) | the `EngineClause` object built per call, never persisted | both read sites already guard with `=== undefined` before using it, so a clause built with no `paragraphIndex` (every clause that is not a missing-clause add) runs the old words-only path unchanged | legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | fe:word/engine/apply/run/locatePhase.ts "The candidate at the paragraph the pane named, when that paragraph reads as the anchor line." |
| h.03 | used-by | `afterAddUndone`'s `addIndex` on the undone clause's own record | the clause record that followed it (matched by `addAfter` text, LB-632's own mechanism, unchanged) | the in-memory `ClauseRecords` map kept by the review session | the match is still LB-632's plain string match on `addAfter`; LB-895/LB-896 only widen what is copied onto the match (now `addIndex` too), so the same open point LB-632 left (o.01 there: two clauses whose wording happens to end in the same line would both be repointed) now also carries the wrong place onto both | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "the paragraph it goes after, by its place: its words may sit in more than one place" |
| h.04 | shared-code | `ClauseRecord.addIndex` / `EngineClause.paragraphIndex` | `addedEngineClause` (new in `useWordActions.ts`, reads `record.addIndex` to rebuild the `EngineClause` for Undo and for "apply with comment" on an added clause) | the same in-memory `ClauseRecords` map | a third reader of `addIndex` added later must keep its meaning (the paragraph-before's place at the time of the add) or `addedEngineClause`'s rebuilt `EngineClause` silently stops carrying the place into Undo | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/session/useWordActions.ts "the place too: the words of the paragraph before may sit in more than one place (LB-895, LB-896)" |
| h.05 | shared-code | `DocumentHost.gotoAddPoint` | `useReviewSession.ts`'s `goToClause` (the only caller) | nothing stored; a bridge/host capability check (`Boolean(host.gotoAddPoint)`) | the web document host (`documentHost/web/webHost.ts`) defines no `gotoAddPoint` and no `addPoint`; on the web reviewer, Go to on a missing clause with a named place now always refuses "nowhere in the document to go to" instead of the pre-fix behaviour of searching for the clause's title (see similar misses sm.01) | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:review/session/useReviewSession.ts "Promise.resolve({ ok: false, error: 'nowhere in the document to go to', data: null })" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | the picked wording "shall go in as a new clause at the card's place", with no exception for the paragraph before it sharing its words with another paragraph | before this fix, the insert located "the card's place" only by matching the paragraph-before's words; when those words sat in more than one paragraph, the insert refused outright ("This wording appears in more than one place, so nothing was changed") instead of landing at the card's own place, even though the run had already named that place | wrong-fact |
| d.02 | t.05, t.06 | legal-document.apply-suggestion.r.where-a-missing-clause-goes | the card "shall show ... the place the run named for the clause", which a person opening the card expects Go to to land on | before this fix, opening a missing clause's card called Go to with the clause's title (`clause.clauseText ?? clause.title`; a missing clause has no `clauseText`), so Word's fuzzy word search marked whichever paragraph happened to mention those words most, which could be a different clause entirely, not the place the card showed | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.06 show the gap was real before this fix: Apply's insert refused outright when the
  paragraph-before's words were not unique (LB-896), and Go to on a missing clause's card marked
  whatever text happened to match its title most closely, not the place the card named (LB-895).
  t.07 shows the merged fix (HEAD 581cb477) now passes the new test file covering exactly these
  cases, which fails on main (171c28cd).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The web document host (`documentHost/web/webHost.ts`) defines no `addPoint` and no `gotoAddPoint`. Before this fix, opening a missing clause's card on the web reviewer called `host.goto(title)`, the same wrong-text risk LB-895 fixes for Word; after this fix, it refuses outright with "nowhere in the document to go to" whenever the clause has a named place. Is a flat refusal the right behaviour for the web reviewer until it gets its own `gotoAddPoint`, or should Go to keep falling back to the old (unreliable) title search there meanwhile? | no | t.05, h.05 |
| o.02 | `afterAddUndone`'s repoint (LB-632's own mechanism, widened here to also carry `addIndex`) still matches by comparing `addAfter`'s trimmed text against the undone clause's last added line, a plain string match, not a stored id, as LB-632's own open point o.01 already flagged. Now that the match also carries a place onto both records, two different added clauses that happen to share wording ending in the same line would be repointed to the same wrong place as well as the same wrong text. Is a text match still good enough, or does a record need its own id to chain on? | no | h.03 |

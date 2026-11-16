---
slice: slice.b1-11-a-changed-clause-is-refused
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-b111
made_at: 2026-11-16T16:20:00Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: Apply and Undo refuse a clause that changed since (B1.11)

The code was read on this branch (fix/b1-11-a-changed-clause-is-refused), merge base origin/main
(HEAD 5c72e05a: "B1.11: Apply and Undo refuse a clause that changed since, and the card offers
Re-run").

## 1. The ask
> Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026 (case B1.11/H7): ran "Cority – Mutual NDA",
> opened the 9.2 Notices card, typed " QAEDIT" at the end of the clause in Word, pressed Apply as
> tracked change: it applied anyway, the proposal written over the edited clause, " QAEDIT" left
> after it, and the card said Applied. No Atlas ticket. legal-document.apply-suggestion.r.a-changed-clause-is-refused
> and legal-document.undo-suggestion.r.a-changed-clause-is-not-undone already say a changed clause
> is refused, with "the Doc API's paragraph guard" named as the mechanism; nothing compared the
> clause with what the run read in the Word add-in, since the engine finds a clause by a fuzzy
> match, so a few extra words still match and get rewritten.

Seeds given to find_touched.py: legal-document.apply-suggestion.r.a-changed-clause-is-refused (the
rule Apply must satisfy), legal-document.undo-suggestion.r.a-changed-clause-is-not-undone (the rule
Undo must satisfy).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.a-changed-clause-is-not-overwritten | decisions/dec.2026-11-10.a-changed-clause-is-not-overwritten.md | reads | the decision both seed rules cite (`decision:`); unchanged, not edited by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of both seed rules | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | action of seed 1 | n/a: not touched by this slice |
| legal-document.apply-suggestion.k.call-fails | part-4-requests/legal-document/apply-suggestion.md | not touched | named by seed 1's cases list | n/a: not touched by this slice |
| legal-document.apply-suggestion.k.changed-while-open | part-4-requests/legal-document/apply-suggestion.md | not touched | named by seed 1's cases list | n/a: not touched by this slice |
| legal-document.apply-suggestion.k.input-while-busy | part-4-requests/legal-document/apply-suggestion.md | not touched | named by seed 1's cases list | n/a: not touched by this slice |
| legal-document.apply-suggestion.k.same-time | part-4-requests/legal-document/apply-suggestion.md | not touched | named by seed 1's cases list | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | changes | seed; the Word add-in now checks whether the clause's paragraphs changed since the run before writing | t.01, t.02, t.03, t.07 |
| legal-document.apply-suggestion.x.ben-typed-in-the-clause-first | part-4-requests/legal-document/apply-suggestion.md | reads | the exact example this fix covers for Apply; now exercised directly by the new test (as a QA case in Word rather than the web request page the example is written against) | t.07 |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | named by both seed rules' `uses:` | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | named by both seed rules' `states:` | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | action of seed 2 | n/a: not touched by this slice |
| legal-document.undo-suggestion.k.changed-while-open | part-4-requests/legal-document/undo-suggestion.md | not touched | named by seed 2's cases list | n/a: not touched by this slice |
| legal-document.undo-suggestion.k.same-time | part-4-requests/legal-document/undo-suggestion.md | not touched | named by seed 2's cases list | n/a: not touched by this slice |
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | part-4-requests/legal-document/undo-suggestion.md | changes | seed; the Word add-in now refuses Undo when the applied paragraphs no longer read as the apply left them | t.04, t.05, t.06, t.08 |
| legal-document.undo-suggestion.x.ben-accepted-it-first | part-4-requests/legal-document/undo-suggestion.md | reads | the example of an accepted change since the apply; in Word an accepted tracked insertion reads the same as it did right after the apply, so this fix's guard (a text-key compare) does not catch that one case there — open point o.01 | t.08, o.01 |
| q.legal-document-apply-suggestion-clause-changed-since | part-4-requests/legal-document/apply-suggestion.md | not touched | named by both seed rules' `questions:` | n/a: not touched by this slice |

(`find_touched.py` listed 101 code files by its table-name grep for `legal_document`/`legal_request`/
`legal_comment`; none of them is a file this commit changes — this fix touches only the Word
add-in's apply/undo engine, review session and card files, which name no backend table literally.
Every code file of `touched.json` is accounted for below, either read by name under "Code read" or
listed in the note at the end of that section as grep-found but unchanged.)

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/apply/run/locatePhase.ts | n/a | n/a | yes | new `changedSinceRun(run, region)`, called from `checkSpan` right before the pending-redlines check: when `run.clause.documentAtRun` is held and the clause is not an add, every region paragraph's current text (normalised) must be found inside the run's own held reading; if any is not, `checkSpan` returns `{ status: 'preflight-failed', code: 'changed-since', reason: 'The clause changed in the document since the playbook ran' }` and nothing is written. Skipped for a clause this pane already wrote (`run.records[id]` has a code in `WROTE`) and for an add (its paragraph is read at add time, not from the run) |
| fe:word/engine/types.ts | n/a | n/a | yes | `EngineClause` gets a new optional field `documentAtRun`: "The whole document as the playbook run read it, when the pane still holds it. A clause whose paragraph no longer reads as it did then changed since the run... and the apply is refused rather than writing over it (legal-document.apply-suggestion.r.a-changed-clause-is-refused)" |
| fe:review/session/store.ts | n/a | n/a | yes | new `keepSessionReading(key, playbookId, text)` writes `session.readingByPlaybook[playbookId] = text`; new session field `readingByPlaybook?: Record<string, string>`, "the document as each playbook's last run here read it... A review opened later, not run here, has none" |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | the run's `analyse` step now calls `keepSessionReading(sessionKey, row.id, documentText)` right after reading the document; the hook now also returns `documentAtRun: playbookId ? session.readingByPlaybook?.[playbookId] : undefined` to `useWordActions` |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | takes a new `documentAtRun` option; `engineClauseFor`'s non-add branch now returns `withReading(toEngineClause(clause))`, where `withReading` spreads `documentAtRun` onto the engine clause only when the pane holds one. Separately: `applySuggestion` clears any prior `undoRefusedIds` entry for the clause before applying; `undoSuggestion` sets `undoRefusedIds` for the clause when `undone.code === 'changed-since'`; a new `undoRefusedIds` set is returned alongside `appliedClauseIds` |
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | `writeAndVerify` now reads the written region through `readThroughLines` (one clean string per paragraph) instead of the old whole-string `readBackMatches`, computes `matches = sameText(lines.join('\n'), edits.expectedAfter)`, and builds `afterKeys = paragraphKeys(run.clause.addsAfter ? lines.slice(1) : lines)` — "how the clause reads now, so Undo can tell when it was changed after this apply. An add guards only what it added: the paragraph it follows may go". `afterKeys` is carried on both the `verification-failed` and `verified` results |
| fe:word/engine/apply/word/verify.ts | n/a | n/a | yes | new export `readThroughLines` (the same read `readThrough` did, one string per paragraph instead of one joined string); new export `paragraphKeys(lines)`: "One key per non-empty paragraph, for 'does the clause still read as the apply left it?': whitespace, quote and dash style aside, as a hash, so the record keeps no wording" (squash+invisible, then `textHash`); `same` is re-exported as `sameText` |
| fe:word/engine/apply/types.ts | n/a | n/a | yes | `ApplyResult` gets `afterKeys?: string[]`, "The clause's paragraphs as the read-back found them, as keys: Undo refuses once they differ (B1.11)" |
| fe:word/engine/apply/outcome/record.ts | n/a | n/a | yes | `buildOutcome` now spreads `...(result.afterKeys?.length ? { afterKeys: result.afterKeys } : {})` into the stored record, "the clause's paragraphs as left, as keys: Undo refuses once they read otherwise (B1.11)" |
| fe:word/engine/apply/outcome/messages.ts | n/a | n/a | yes | `APPLY_CODES` gets `'changed-since'`; `CODE_LEVEL['changed-since'] = 'error'` |
| fe:word/unapplied/unapplied.ts | n/a | n/a | yes | `CARD_STATE['changed-since'] = 'failed'`; `APPLY_MESSAGES['changed-since'] = 'This clause changed in the document since the playbook ran, so nothing was changed. Run the playbook again.'` |
| fe:word/unapplied/UnappliedCard.tsx | n/a | n/a | yes | new `onRerun` prop; `retry = mayHaveChanged \|\| onRerun ? undefined : onRetry` (Re-run replaces Try again whenever a rerun handler is given); a new Re-run button, shown `{onRerun && !mayHaveChanged ? ... : null}` |
| fe:word/engine/undo/runUndo.ts | n/a | n/a | yes | new `changedSinceApply(context, record)`, called right after `locateClause` succeeds: when `canReview` and the record's `afterKeys` are non-empty, every paragraph of the WHOLE document (not only the located region) is read and keyed the same way as the apply; if any recorded key is not among the current keys, `runUndo` returns `{ status: 'changed-since', reason: 'the applied words changed since the apply' }` before touching anything. An apply recorded before this fix has no `afterKeys` and `changedSinceApply` returns `false` (undone as before) |
| fe:word/engine/undo/types.ts | n/a | n/a | yes | `UndoStatus` gets `\| 'changed-since'` |
| fe:word/engine/undo/messages.ts | n/a | n/a | yes | `UNDO_CODES` gets `'changed-since'`; `UNDO_LEVELS['changed-since'] = 'warning'` |
| fe:review/parts/SuggestionCard.tsx | n/a | n/a | yes | new exported constant `UNDO_CHANGED_SINCE` ("This clause changed in the document since it was applied, so Undo changed nothing. Run the playbook again."); `SuggestionActions` gets `onRerun?` and `undoRefusedWhy?`; the unapplied branch passes `onRerun={unappliedCode === CHANGED_SINCE ? actions.onRerun : undefined}`; `AppliedCard` gets `onRerun`/`undoRefusedWhy` props and, when `undoRefusedWhy` is set, draws a `word-rv-applied-note` with that text and a Re-run button, above the existing applied-state row |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | imports `UNDO_CHANGED_SINCE` alongside `SuggestionActions`; the row-to-actions builder now sets `onRerun: session.onRerun` and `undoRefusedWhy: word.undoRefusedIds.has(id) ? UNDO_CHANGED_SINCE : undefined` on every suggestion's actions (`session.onRerun` is the existing `rerun` the "Run again" button already used; not new) |
| fe:review/logic/mergeRecords.ts | n/a | n/a | yes | unchanged by this commit; read for h.02: `onlyThisRun` folds a changed clause's whole record (before/after) into the live records map by spreading it, so `afterKeys` rides along with every other field, with no allowlist to drop it |
| fe:review/review.css | n/a | n/a | yes | new `.word-rv-applied-note` rule (the changed-since note's layout on the applied card) |
| fe:word/dev/__tests__/changedSinceRun.test.ts | n/a | n/a | yes | new file this commit, 14 tests (run: `npx vitest run` on this branch, 14 passed): "QA, real Word on the web: the Notices clause was typed in after the run, and Apply wrote the proposal over it anyway." Two describes: "Apply on a clause that changed since the run" (typed in with/without tracking via `it.each`, an accepted change, a clause as the run read it applies fine, the other side's own tracked changes are not a change, a clause this pane already applied may be applied again, no reading held applies as before, a change in another clause does not stop this one) and "Undo on a clause changed after the apply (B1.11, H7)" (typed in since refused, a tracked change rejected by hand refused, left as the apply left it undoes fine, a change elsewhere does not stop it, an apply recorded before this guard is undone as before, an added clause typed in since its add is refused). All fail on main (pre-fix) and pass on this branch |
| fe:word/unapplied/__tests__/changedSinceCard.test.ts | n/a | n/a | yes | new file this commit, 2 tests (run on this branch: 2 passed): `changed-since` renders `failed`, says "changed in the document since the playbook ran", shows Re-run and not Try again, and keeps Dismiss; any other failure code keeps Try again, with no Re-run |
| fe:review/parts/__tests__/undoRefusedCard.test.ts | n/a | n/a | yes | new file this commit, 2 tests (run on this branch: 2 passed): the applied card with `undoRefusedWhy` set to `UNDO_CHANGED_SINCE` shows that text, Re-run, and keeps Applied and Undo; with no `undoRefusedWhy` it shows neither the note nor Re-run |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:App.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/bindings.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/contracts.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix (this is the mechanism the rules' own words, "the Doc API's paragraph guard", name — see o.01) |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:data/signing.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: in touched.json by a wider grep, not touched by this slice's fix |

(Every `be:` and `fe:` file above that `find_touched.py` listed by its table-name grep, and that this
commit does not change, is marked skipped: this fix touches only the Word add-in's apply/undo
engine, review session and card files, files the grep cannot find because they name no `legal_document`/
`legal_request`/`legal_comment` table literally. All 101 code files of `touched.json` are accounted for,
either read above by name or in the `WORKFLOW_DEFINITION` rows above.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `changedSinceRun(run, region)` (new, in `locatePhase.ts`) compares every region paragraph's current, normalised text against the whole document as the run read it (`run.clause.documentAtRun`): if any paragraph's current text is not found inside that held reading, `checkSpan` refuses with code `changed-since` before any write happens. Skipped for a clause this pane already wrote and for an add. | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/engine/apply/run/locatePhase.ts "The clause's paragraphs no longer read as the run read them" | no |
| t.02 | The pane now keeps the document each playbook run read (`keepSessionReading`, called from `useReviewSession.ts`'s `analyse` step) and hands it to every apply of that playbook as `documentAtRun`, through `useWordActions.ts`'s `withReading`. A review opened later, with no run in this pane, holds none, so t.01's check is skipped there. | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:review/session/store.ts "Keeps the document a run read, for the applies that follow it" | no |
| t.03 | A refused apply (`changed-since`) is shown as a failed card whose text names the reason and whose primary action is Re-run, not Try again: `unapplied.ts`'s `APPLY_MESSAGES['changed-since']` and `UnappliedCard`'s `retry = mayHaveChanged \|\| onRerun ? undefined : onRetry` (Re-run is drawn instead of Try again whenever a rerun handler is passed, which `SuggestionCard.tsx` does only for this code). | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/unapplied/unapplied.ts "This clause changed in the document since the playbook ran, so nothing was changed" | no |
| t.04 | `writeAndVerify` now records, on every apply result, `afterKeys`: one hash per non-empty paragraph the clause now occupies, read fresh right after the write (`paragraphKeys(readThroughLines(...))`). An add records only the paragraphs it added, not the one it followed, since that neighbour's own Undo could remove it later. | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/apply/word/verify.ts "One key per non-empty paragraph, for" | no |
| t.05 | `changedSinceApply` (new, in `runUndo.ts`) reads the WHOLE document's paragraphs (not only the located region, since the apply's own paragraphs may have moved) right before Undo would act, keys them the same way the apply did, and refuses with `{ status: 'changed-since', reason: 'the applied words changed since the apply' }` the moment any one of the apply's own recorded `afterKeys` is no longer present. An apply recorded before this fix has no `afterKeys` and is undone exactly as before. | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/undo/runUndo.ts "a paragraph the apply left is no longer anywhere in the document, so Undo" | no |
| t.06 | The applied card shows the refusal: `useWordActions.ts` tracks `undoRefusedIds`, set for a clause the moment its Undo answers `changed-since`, and `PlaybookReviewScreen.tsx` turns that into `undoRefusedWhy={UNDO_CHANGED_SINCE}` on the clause's `SuggestionActions`. `AppliedCard` then shows that sentence and a Re-run button, above the usual applied-state row, while Applied and Undo stay as they were. | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:review/parts/SuggestionCard.tsx "This clause changed in the document since it was applied, so Undo changed nothing" | no |
| t.07 | `changedSinceRun.test.ts`'s "Apply on a clause that changed since the run" describe block (8 tests via `it`/`it.each`) and `changedSinceCard.test.ts` (2 tests) exercise t.01-t.03 directly: typed in with and without Track Changes, an accepted change, the other side's own tracked changes (not a change), a repeat apply, no reading held, and a change elsewhere not blocking this clause. All 10 fail on main (pre-fix) and pass on this branch (`npx vitest run`: 10 passed of this block + card file). | legal-document.apply-suggestion.x.ben-typed-in-the-clause-first | fe:word/dev/__tests__/changedSinceRun.test.ts "the Notices clause was typed in after the run, and Apply wrote" | yes |
| t.08 | `changedSinceRun.test.ts`'s "Undo on a clause changed after the apply (B1.11, H7)" describe block (6 tests) and `undoRefusedCard.test.ts` (2 tests) exercise t.04-t.06 directly: typed in since, a tracked change rejected by hand, left as the apply left it, a change elsewhere, an apply recorded before this guard, and an added clause typed into since its own add. All 8 fail on main and pass on this branch. | legal-document.undo-suggestion.x.ben-accepted-it-first | fe:word/dev/__tests__/changedSinceRun.test.ts "Undo on a clause changed after the apply (B1.11, H7)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored `documentAtRun`/`afterKeys` field; not a json-stored path, both are in-memory fields (`EngineClause.documentAtRun`, `ClauseRecord.afterKeys`), never written through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `changedSinceRun`, `changedSinceApply`, `paragraphKeys`, `readThroughLines`, `withReading`, `keepSessionReading` | 1 |
| history | grep for an Activity line this change writes, in the touched files | 0 |
| timer | n/a: no timer this code sets; the "last 2 seconds" window belongs to the unrelated live-sync loop (`word/live/loop.ts`), not this fix | 0 |
| shared-code | grep for every reader of `ClauseRecords`/`ClauseRecord.afterKeys` outside `writePhase.ts` and `runUndo.ts` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `writePhase.ts`'s `afterKeys = paragraphKeys(...)` (the producer, right after a successful write) | `runUndo.ts`'s `changedSinceApply`, via `record?.afterKeys` (the reader, on the next Undo) | `ClauseRecord.afterKeys` on the session's in-memory records | both sides must agree on what one "key" is: `paragraphKeys` always normalises with `squash(invisible(...))` before hashing, so a later change to that normalising (whitespace/quote/dash handling) on one side without the other would make every recorded key compare false forever, refusing every Undo as "changed since" even when nothing changed | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:word/engine/undo/runUndo.ts "const now = new Set(paragraphKeys(texts.map((text) => cleanReviewed(text.value))));" |
| h.02 | shared-code | `ClauseRecord.afterKeys` (written by `buildOutcome` in `record.ts`) | `onlyThisRun` (`review/logic/mergeRecords.ts`), which folds `after[key]` whole into the live records map whenever a clause's record changed this run | the session's live `recordsByPlaybook` map (in-memory; not persisted to a backend table) | `onlyThisRun` spreads the whole record object, so `afterKeys` rides along with every other field with no allowlist to drop it; a third place that reads `ClauseRecords` and rebuilds a record from named fields only (instead of spreading it) would silently lose `afterKeys` and every later Undo of that clause would be undone as before this fix, with no refusal | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | fe:review/logic/mergeRecords.ts "const written = [...thisRun].filter((key) => key in after).map((key) => [key, after[key]] as const)" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId,
legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | legal-document.apply-suggestion.r.a-changed-clause-is-refused | a changed clause shall refuse the apply with the Doc API's paragraph guard, overwrite nothing, and the card shall say the clause changed since and offer Re-run, with no exception for the Word add-in | before this fix, the Word add-in's own Apply had no guard of this kind at all: a clause located by a fuzzy word match was written over whatever changed in it since the run, with the card then saying Applied; the rule's promise held only on the web request page | wrong-fact |
| d.02 | t.04, t.05, t.06 | legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | words changed since the apply shall refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card shall say the clause changed since and offer Re-run, with no exception for the Word add-in | before this fix, the Word add-in's own Undo had no guard of this kind: it took the apply back out whatever changed in the clause since, with no refusal and no note on the card; the rule's promise held only on the web request page | wrong-fact |

Both disagreements describe the gap this slice's fix closes, not a book change: the rules already
said what the code must do, so no row of either rule's text changes (chg.md's rows keep the target
text, unchanged). See section 8 for the one open point this gap's own wording raises (the rule names
"the Doc API's paragraph guard" as the mechanism, which is the web request page's; the Word add-in's
guard is its own, different mechanism reaching the same rule, and does not catch every case the
Doc API's guard catches).

## 7. Already true?
Answer: no
- t.01 to t.06 show the gap was real before this fix: the Word add-in had no check at all that a
  clause's paragraphs still read as the run (for Apply) or the apply (for Undo) left them, so a few
  typed-in words were enough for the fuzzy locate to match and overwrite. t.07 and t.08 show the
  merged fix (HEAD 5c72e05a) now passes 18 new tests covering exactly these cases, which fail on
  main.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Both rules name "the Doc API's paragraph guard" as the mechanism that refuses a changed clause; that guard is the web request page's own (`fe:data/liveDoc.ts`'s server-side `ifRev`/`ifHash` check on every op). This fix gives the Word add-in its own, different guard (`documentAtRun`/`changedSinceRun` for Apply, `afterKeys`/`changedSinceApply` for Undo) that reaches the same rule's outcome by its own means, since Word has no Doc API revision/hash to compare against. One case the two guards do not answer alike: `legal-document.undo-suggestion.x.ben-accepted-it-first` (Undo after Ben accepted the tracked change) is refused on the request page, because the Doc API's hash changes once Word (or the backend) marks the paragraph accepted; in the Word add-in, once a tracked insertion is accepted, the paragraph's own text reads exactly as `afterKeys` recorded it (an accepted insertion reads the same), so `changedSinceApply` finds no key missing and Undo answers as it did before this fix — not refused. Is this acceptable (Word's guard answers "did the words change", not "did tracking state change"), or does Undo-of-an-Accept need its own signal in Word? | no | t.02, t.04, t.05 |


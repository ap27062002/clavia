---
slice: slice.split-clause-section-numbers
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-split-clause
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: a clause the document holds in two places shows each section, and Go to finds its quoted words

The code was read on this branch (fix/split-clause-numbers), merge base origin/main (HEAD
c0473b72: "A clause the document holds in two places shows each section ('8.3, 8.5'), and Go to
finds its quoted words").

## 1. The ask
> Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026, Mutual NDA: "General Provisions" is 8.3
> Entire Agreement and 8.5 Severability in the document, with 8.4 Assignment between, so the run's
> analysis sends no `clauseText` for it. The card showed no number and Go to searched its title.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.a-clause-shows-its-section-number.split-clause-no-number | rule-differs | legal-document.run-playbook.r.a-clause-shows-its-section-number | numbers such a clause from its reasons' quotes, one number per section in document order, joined ", "; Go to opens Word at the first quote |

Seeds given to find_touched.py: legal-document.run-playbook.r.a-clause-shows-its-section-number
(the rule saying what number a clause shows).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook.r.a-clause-shows-its-section-number | part-4-requests/legal-document/run-playbook.md | changes | seed; already carried into the book by chg.2026-11-16.split-clause-section-numbers (done); why: d.01 | t.01, t.02, t.03, t.04 |
| legal-document.run-playbook.x.ana-sees-section-numbers | part-4-requests/legal-document/run-playbook.md | not touched | named by the rule, but it is the already-working one-place case; not touched by this slice's fix | n/a: not touched by this slice |
| q.legal-document-run-playbook-section-number | part-4-requests/legal-document/run-playbook.md | not touched | answered (Sujal Aggarwal, in chat, 13 Nov); in touched.json by a wider seed, not the new question this slice adds | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | new `lookupTexts(clause, added)`: with no place text (`placeText` returns undefined), and the clause is not `missing`, returns every reason quote, trimmed and filtered for emptiness, in place of the old single place text. `placed` now maps each clause to one entry per lookup text, so a clause with several quotes contributes several rows to the `read()` call (changed this commit) |
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | new `byNumber(a, b)`: sorts two section strings by splitting on "." and comparing as numbers, part by part. The number-building loop now collects every distinct number a clause's quotes were found at into a list (`all`), then sorts that list with `byNumber` and joins it with ", " before storing it as the clause's single `numbers` entry (added this commit) |
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | the final map step now treats a clause as "looked up" (eligible to show a number) when `lookupTexts(...).length`, not only when `placeText(...)` is set, so a quotes-only clause can now get a `section` on its row (changed this commit) |
| fe:review/logic/reviewClauseRows.ts | n/a | n/a | yes | `toReviewClauseFromRow` now adds a `quotes` field (`quotesOf(row)`, the reasons' raw quote text) to the returned clause whenever `clauseText` is empty, the clause is not `missing`, and `quotesOf(row)` is non-empty; `quotesOf` itself does not check a quote against the document, it only reads `reason.quote` off each reasoning row (changed this commit) |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | `toReviewedClause` now copies `clause.quotes` onto the `ReviewedClause` it returns whenever `clauseText` is empty and `quotes` is non-empty, so the field reaches `useSectionNumbers` and the screen (changed this commit) |
| fe:review/types.ts | n/a | n/a | yes | `ReviewedClause` gains `quotes?: string[]`, documented as "the words its reasons quote from the document, by which it is numbered and gone to" (added this commit) |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | opening a clause now calls `session.goToClause(clause.id, clause.clauseText ?? clause.quotes?.[0] ?? clause.title)` in place of the old `clause.clauseText ?? clause.title`: with no wording, Go to is given the clause's first quote (`quotes[0]`, the reasons' own array order) before it falls back to the title (changed this commit) |
| fe:review/logic/__tests__/reviewClauseRows.test.ts | n/a | n/a | yes | new test: a row with no sent wording and reasoning quotes gets `quotes` on the returned clause, in reasoning order, with no `clauseText` (added this commit) |
| fe:review/session/__tests__/useSectionNumbers.test.ts | n/a | n/a | yes | new describe block "a clause found only by its quotes (in two places)": builds a clause whose `quotes` array is `['If any provision...', 'This Agreement is the entire...', 'Each party waives...', 'Not in the document.']`, where the first quote resolves to 8.5 and the second to 8.3; asserts `shown[0].section` is `'8.3, 8.5'` (sorted into document order for display) and a clause with a quote not in the document shows `undefined` (added this commit) |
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

(All 101 code files of `touched.json` are listed above with `read: no`, skipped: the fix touches
only the review-logic and session files added above by name, which the grep cannot find by table
name because they name no `legal_document`/`legal_request` table literally.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A clause with no wording of its own (no `clauseText`), not itself a missing clause, is now looked up by every quote its reasons carry, instead of nothing. Before this fix, such a clause was never looked up at all, so it never got a number. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useSectionNumbers.ts "(clause.quotes ?? []).map((quote) => quote.trim())" | not-in-book |
| t.02 | When a clause's quotes resolve to more than one section number, each distinct number is kept once, sorted into document order by `byNumber` (splitting on "." and comparing part by part as numbers), and joined with ", " — so the Mutual NDA's "General Provisions" (8.3 and 8.5) shows "8.3, 8.5", not "8.5, 8.3" even though its first quote (`quotes[0]`) resolves to 8.5. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useSectionNumbers.ts "a clause found by several quotes takes each number once" | not-in-book |
| t.03 | `quotesOf(row)` (`reviewClauseRows.ts`) copies a reason's `quote` text as written, with no check against the document at that point; whether a quote actually counts ("kept by the run only when word for word in the document", the commit message) is decided later, at render time, by `host.sectionNumbers`'s own text search silently returning no number for a quote it cannot find in the live document. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/reviewClauseRows.ts "const quote = asText(reason?.quote).trim()" | not-in-book |
| t.04 | Opening a clause with no wording now calls Go to with `clause.quotes?.[0]` before falling back to the title; `quotes[0]` is the first quote in the REASONS array order the clause's row carries, never reordered into document order (document order is computed only for the displayed `section` string, in `useSectionNumbers.ts`, and never applied back to `clause.quotes`). | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/PlaybookReviewScreen.tsx "clause.clauseText ?? clause.quotes?.[0] ?? clause.title" | not-in-book |
| t.05 | `reviewClauseRows.test.ts` and `useSectionNumbers.test.ts` are both changed/added this commit (4 new assertions total) and pass on this branch (`npx vitest run src/review`: 42 files, 390 tests, all passing, 16 Nov). Both fail if `useSectionNumbers.ts`/`reviewClauseRows.ts`/`reviewClauses.ts`/`types.ts` are reverted to their pre-commit state. | legal-document.run-playbook.x.ana-sees-section-numbers | fe:review/session/__tests__/useSectionNumbers.test.ts "a clause found only by its quotes (in two places)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored `quotes`/`section` field; not a json-stored path, `ReviewedClause.quotes` and `.section` are in-memory object fields, never read through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `useSectionNumbers`, `toReviewClauseFromRow`, `toReviewedClause` and `clause.quotes` | 2 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer or clock reading is involved in choosing a number or a Go to target | 0 |
| shared-code | grep for every other reader of `ReviewedClause.quotes` outside `useSectionNumbers.ts` and `PlaybookReviewScreen.tsx` | 0 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `toReviewClauseFromRow`/`toReviewedClause` (`reviewClauseRows.ts`, `reviewClauses.ts`) | `useSectionNumbers` (`useSectionNumbers.ts`) and `PlaybookReviewScreen.tsx`'s open-row handler | the `quotes` array kept in memory on `ReviewClause`/`ReviewedClause`, never persisted | both callers now receive a `quotes` field they did not before; neither ignored the clause shape before this commit, so no caller silently drops the new field; `useSectionNumbers` reads it through `lookupTexts`, `PlaybookReviewScreen.tsx` reads it directly (`clause.quotes?.[0]`) | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/PlaybookReviewScreen.tsx "clause.clauseText ?? clause.quotes?.[0] ?? clause.title" |
| h.02 | used-by | `quotesOf` (`reviewClauseRows.ts`) | `clauseWordingFromQuotes` (`clauseWording.ts`, unchanged this commit) and the new `quotes` field | `quotesOf(row)`'s return value is read twice now: once (unchanged) to try to find a single clauseText, and once (new) to become `clause.quotes` when that first attempt finds nothing | the same raw quotes feed both paths; a quote `clauseWordingFromQuotes` could not anchor to a proposal (no sent wording) still reaches `clause.quotes` unverified against the document, caught only later by `host.sectionNumbers` | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/reviewClauseRows.ts "const quote = asText(reason?.quote).trim()" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03, t.04 | legal-document.run-playbook.r.a-clause-shows-its-section-number | "a clause missing from the document, or one whose place is not found, shall show no number" — no case for a clause the document holds in two places with no wording of its own | such a clause now shows a number, read from its reasons' quotes, one per section in document order, joined ", "; Go to opens Word at the first quote | missing-in-book |

## 7. Already true?
Answer: no
- t.01 through t.04 show the gap was real: before this fix a clause with reasons but no single
  place in the document was never looked up at all (the book's "missing, or whose place is not
  found" case, as the book is worded today, covers it, and that case shows no number). t.05 shows
  the merged fix (HEAD c0473b72) now passes new tests covering exactly this case, and that the
  review test suite passes on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `clause.quotes[0]` (Go to's fallback) is the first quote in REASONS order, not document order; `useSectionNumbers.test.ts`'s own fixture shows `quotes[0]` can resolve to the LATER section (8.5) while the card's number reads the earlier one first ("8.3, 8.5"). Should Go to open the quote whose section sorts first in document order, instead of the first quote in reasons order? (finders/code.md code.1) | no | t.02, t.04 |
| o.02 | `byNumber` splits a section string on "." and reads each part with `Number(...)`; a lettered or non-numeric section part becomes `NaN`, and the comparison then falls through to "equal" for that pair, so a split clause numbered with a letter would not reliably sort into document order. Is every playbook document's numbering purely numeric, or can a section be lettered? (finders/code.md code.2) | no | t.02 |

---
slice: slice.g6-an-added-clause-takes-its-number
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-g6
made_at: 2026-11-16T11:09:11Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: an added clause after a section with no numbered clauses is the next section, with a heading

The code was read on this branch (fix/g6-added-clause-number), merge base origin/main (HEAD
2604957f: "G6: an added clause after a section with no numbered clauses is the next section, with
a heading").

## 1. The ask
> Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026 (case G6, no Atlas ticket). On the Mutual
> NDA (typed numbers, "3. Compelled Disclosure"), "Add after 3 Compelled Disclosure" inserted "3.1
> This Agreement…", a sub-clause of 3 with no heading; the book
> (legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number) wants a heading with the
> next number at that clause's level, in that clause's style ("4. Term and Survival"). On the MSA,
> "Add after 5 Payment Terms" inserted right under the heading as a second "5.1", a duplicate of
> the existing 5.1: a typed "8.1" paragraph inside section 5 was read as the section's end.

Seeds given to find_touched.py: legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number
(the rule saying what number and style an inserted clause takes).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | part-4-requests/legal-document/apply-suggestion.md | changes | seed; target text kept; the code must follow it where the clause it follows is itself a section with no numbered clause of its own, and where a deeper number sits inside the section but outside its own reach; why: d.01 | t.01, t.02, t.03 |
| legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3 | part-4-requests/legal-document/apply-suggestion.md | not touched | named by the rule, but it is the already-working case (a numbered clause inside a section, Word numbers the list); not touched by this slice's fix | n/a: not touched by this slice |
| q.legal-document-missing-clause-number | part-4-requests/legal-document/apply-suggestion.md | not touched | answered (Apoorva Ankit, 14 Nov); in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | `addPointFor`'s section-end loop now tests `inside` (the next number is inside the named section) before breaking: it breaks only on a number that is NOT inside the section AND is at the section's own level or higher (`number.split('.').length <= depth`); a deeper number not inside the section (G6's stray "8.1" inside MSA section 5, itself outside `5.`'s own prefix test because `isInside` only matches the dotted form) is read as the section's own text, not its end. Only a number that IS inside the section and exactly one level deeper (`depth + 1`) is counted as one of its clauses (`lastClause`) (changed this commit) |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | when the section has no `lastClause` and no lettered clause of its own, `addPointFor` no longer writes `${sectionNumber}.1 ` (the old "3.1" that read as a sub-clause of 3 with no heading); it now returns early with `prefix: restyle(heading.paragraph.text, nextNumber(sectionNumber))` (the NEXT section's number, "4. ", styled like the heading it follows) and `heading: true` (changed this commit) |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | new export `addedText(title, wording, point)`: when `point.heading` is not set, unchanged (`prefix + wording`, "2.4 after 2.3" stays one line); when it is set, the number and the clause's own title go on their own line before the wording, UNLESS the wording's first line already reads the title (squashed to lower-case words), so a drafted clause that already opens with its own title is not given it twice (added this commit) |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | `engineClauseFor`'s add path now builds its text with `addedText(clause.title, wording, point)` instead of the old `` `${point.prefix ?? ''}${wording}` ``, so the heading-and-title line `addPointFor` now asks for is actually written into the insert (changed this commit) |
| fe:review/logic/__tests__/addMissingClause.test.ts | n/a | n/a | yes | the "a section with no numbered clause yet gets its first one" case is rewritten: `addPointFor(nda, { number: '3', title: 'Term and Survival' })` now expects `{ after: ..., index: 6, prefix: '4. ', heading: true }`, not the old `prefix: '3.1 '`; a second rewritten case (letters) expects `{ prefix: '10. ', heading: true }` where it used to expect `'9.1 '`; new describe block "the number and heading an added clause takes (G6)" (4 tests: heading case, no-double-title case, one-line case inside a numbered section, and the stray-deeper-number case) (changed and added this commit) |
| fe:word/dev/__tests__/missingClausePlace.test.ts | n/a | n/a | yes | "the add point names the paragraph by its place, the last of section 3" now expects `{ after: SECRET, index: 6, prefix: '4. ', heading: true }`, not `prefix: '3.1 '` (changed this commit) |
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

(Every other `be:` and `fe:` file `touched.json` listed by its table-name grep, and that this
commit does not change, is skipped above: this fix touches only the review-logic and Word-session
files named with `read: yes`, which the grep cannot find because they name no
`legal_document`/`legal_request` table literally. All 101 code files of `touched.json` are
accounted for above, either read by name or skipped.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `addPointFor`'s section-end test is now `inside` first: a number is the section's end only when it is NOT inside the named section and its own depth is at or above the section's depth. A number inside the section, one level deeper, is a clause of the section (`lastClause`); a number inside the section but deeper than one level (or a number outside the section but deeper than its level, such as a stray "8.1" typed inside MSA section 5) is neither the end nor a counted clause, so it is read as part of the section's own text, not a signal to stop. Before this fix, any numbered paragraph not inside the section broke the loop regardless of its depth, so the MSA's "8.1" (not inside "5", but one level deeper than "5", so still caught by the old unconditional break) ended section 5 early, right after its own "5.1", and the next add duplicated "5.1". | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/sectionNumbers.ts "a deeper number from elsewhere (a" | no |
| t.02 | When a named section has no numbered clause of its own and no lettered clause, `addPointFor` no longer writes `${sectionNumber}.1 ` as a typed prefix on one more line of the section's own last paragraph. It now returns `{ after, index, prefix: restyle(heading.paragraph.text, nextNumber(sectionNumber)), heading: true }`: the clause it follows is the section itself, so the new clause is the NEXT section, numbered and styled like the section's own heading, and flagged `heading: true` so the caller writes it as a heading of its own. Before this fix, "3. Compelled Disclosure" (no numbered sub-clause) always got "3.1 ", read by Word (and by a person) as part of section 3 with no heading, not the book's own next-section-with-a-heading case. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/sectionNumbers.ts "no numbered clause in the section: the clause it follows is the section" | no |
| t.03 | `addedText(title, wording, point)` (new): for a non-heading point, unchanged, `prefix + wording` on one line. For a heading point, it puts the number and the clause's own title on their own line before the wording, UNLESS the wording's first line, squashed to lower-case words, already reads the same as the title (so a drafted clause that already opens with its own title is not given it twice). `engineClauseFor` in `useWordActions.ts` now calls `addedText(clause.title, wording, point)` to build the text an add writes, in place of the old one-line `` `${point.prefix ?? ''}${wording}` ``, so a heading point's number and title actually reach the document as their own line. | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/reviewClauses.ts "the number and the clause's title on a line of their own first" | no |
| t.04 | `addMissingClause.test.ts` (changed, +4 tests, 2 updated) and `missingClausePlace.test.ts` (1 updated) exercise exactly the two QA cases: a section with no numbered clause of its own now expects `{ prefix: '4. ', heading: true }` (not the old `'3.1 '`), and a section whose only deeper number is outside it (the MSA's stray "8.1" inside section 5) now expects the add to land after "5.2", prefixed "5.3 ", not after the stray paragraph. All of these fail if `sectionNumbers.ts`/`reviewClauses.ts` are reverted to their pre-commit state, and pass on this branch (`npx vitest run`: 871 passed, 0 failed, across the review, word and ask suites). | legal-document.apply-suggestion.x.the-clause-goes-in-as-9-3 | fe:review/logic/__tests__/addMissingClause.test.ts "the number and heading an added clause takes (G6)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored `AddPoint`/add-text field; not a json-stored path, `prefix`/`heading`/`after`/`index` are plain object fields returned in memory from `addPointFor`, never read through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `addPointFor` and `addedText` | 2 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer or clock reading is involved in choosing a number or a heading | 0 |
| shared-code | grep for every other reader of `AddPoint.prefix`/`AddPoint.heading` outside `reviewClauses.ts` and `useWordActions.ts` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `addPointFor` (`sectionNumbers.ts`) | `engineClauseFor`'s `host.addPoint(clause.addAt)` call (`useWordActions.ts`), and the dev tool's own `addPoint()` test helper (`word/dev/__tests__/missingClausePlace.test.ts`) | the `AddPoint` object returned in memory, never persisted | both callers now receive a `heading` field they did not before; `useWordActions.ts` reads it (through `addedText`) and the dev test asserts on it directly; neither caller ignored `AddPoint`'s shape before this commit, so no caller silently dropped the new field | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/session/useWordActions.ts "const text = addedText(clause.title, wording, point)" |
| h.02 | used-by | `addedText` (`reviewClauses.ts`) | `engineClauseFor`'s add path (`useWordActions.ts`) | the `text` passed into `toAddEngineClause`, kept on the clause record for Undo | `afterAddUndone` (LB-632) reads a different clause's `addText` to decide what a later Undo re-points at; it keys off the undone clause's own last added LINE, so a heading add whose added text is now two lines (title line, then wording) changes what `afterAddUndone`'s line split sees as the "last added line" compared with a one-line add; `addedText`'s own tests show the shape (title line + wording), and `afterAddUndone`'s existing tests (from LB-632) use one-line adds only, so this combination is untested, not broken | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "undone.addText.split('\n').map((line) => line.trim())" |
| h.03 | shared-code | `AddPoint.heading`/`AddPoint.prefix` (`sectionNumbers.ts`) | `addedText`'s `point: { prefix?: string; heading?: boolean }` parameter (a narrower inline type, not `AddPoint` itself) | nowhere persisted; both are in-memory object shapes | `addedText` reads only `point.prefix` and `point.heading`, so a future field added to `AddPoint` needs no change here, but a reader that destructures `AddPoint` by position rather than by name would break; no such reader was found | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | fe:review/logic/reviewClauses.ts "point: { prefix?: string; heading?: boolean }" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | an inserted clause "shall give it a heading with the next number at that clause's level, in that clause's style", with no exception for a section that has no numbered clause of its own, or for a deeper number typed somewhere else inside the section | before this fix, a section with no numbered clause of its own got `${sectionNumber}.1 ` on one line with the wording (no heading of its own, no next-section number), and a deeper number typed inside the section but outside the section-end test's reach (the MSA's "8.1" inside "5") ended the section early, so the next add landed right after the heading, duplicating the section's own first clause number; the rule's promise held only for a section that already had a numbered clause and no stray deeper number inside it | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02 show the gap was real before this fix: a section with no numbered clause of its own
  got "N.1" with no heading, and a deeper, out-of-section-reach number ended a section early. t.03
  shows `addedText` now writes the heading and title on their own line. t.04 shows the merged fix
  (HEAD 2604957f) now passes the rewritten and new tests covering exactly the two QA cases, and that
  the full review/word/ask suite (871 tests) passes on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The new heading paragraph takes the STYLE of the paragraph it follows (the clause-before's own Word style), not necessarily a heading style, because a style change under Track Changes is a tracked format change that Word on the web refuses to reject later (writePlan's own [P15] note). The book's rule says the inserted clause gets "a heading... in that clause's style", which this commit reads as the number's typed style (restyle of the heading paragraph's own text), not Word's paragraph style (Heading 1, Heading 2, ...). Is a heading number in the right typed style, but not Word's own heading paragraph style, enough to count as "a heading"? | no | t.02 |
| o.02 | `addedText`'s no-double-title check squashes the wording's first line and the clause's title to lower-case words and compares them for equality; a drafted wording whose first line is the title plus trailing punctuation or a short lead-in ("Term and Survival." or "Re: Term and Survival") would not match and would get the title written twice. Is an exact squashed-word match enough, or does the check need to tolerate trailing punctuation or a short prefix? | no | t.03 |

---
id: proof-review.intake-documents.round-2
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-fresh-2
round: 2
status: done
---

# Proof review: feat.intake-documents, round 2

Slice: prd-work/slices/slice.legal-document-view-only-docx-preview. Five rows read, each rewritten since round 1. The check output (P20 to P30) is 0. Round 1's six findings are checked against the rows now in prd/proofs.md: all six hold (fixed). Two new blocking findings and one new non-blocking finding. A fixed finding's blocking cell reads "no (fixed, was yes)" so only open ones count.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 2 |
| findings, not blocking | 1 |

(Open findings only. Round 1's six, pr1.01 to pr1.06, are fixed and listed in section 3 with their status.)

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.v2-shows-bens-change-and-takes-no-typing | a build that marks only the first change, names everyone Ben, draws the Word comment only until the comments pane opens, or types into the pane and discards it on reload | the seed holds two changes by two people on two dates (Ben, 12 Nov; Cara, 13 Nov) and a Word comment on another clause, so "first only" and "everyone Ben" both fail; the typing is read before and after the reload, and H2, R0, 2 versions and A0 are read before and after | no: each tracked-change name and date, the comment text, and the stored reads catch each build | pass |
| proof.ask-and-playbook-on-v2-answer-the-whole-document | a build that highlights or outlines every clause when the Playbook runs (before the picture I0 is taken), or answers about the selected words only | the file is 30 pages with Governing law on page 12, so a scroll is seen; the answer must name Notices, which only a whole-document read reaches; but S0 and I0 are read after Ask and after Run, so a highlight drawn at Ask or Run is already in the baseline | yes for a highlight or mark drawn at Ask or Run time: the baseline holds it | fix |
| proof.clavias-change-is-settled-in-word | a build that hides marks after any Word session, ignores a reject, or settles both changes as accepted | the seed holds 2 Clavia changes, round 1 is a Word session closed with no accept (both must stay, stored 2 open), round 2 accepts one and rejects the other, and the stored live doc is read for the accepted and the rejected words | no: round 1 catches hidden marks, round 2's stored words catch accept-all and ignore-reject | pass |
| proof.the-chat-panel-shows-the-nda-read-only | a build that gives Email with Outlook to every lawyer, to the sender only, or to the assignee only | Ana is the assignee, Ben is a lawyer who is neither assignee nor admin, Mia is a legal admin who is not the assignee, each sends from her or his own browser, and each header is read | no: Ben's missing Email, and Mia's and Ana's present, separate each build | pass |
| proof.a-long-nda-in-the-view-and-the-panel | a build that pushes Email with Outlook, Compare or Open RQ-1750 out of the 390 px header, or lets the table widen the page | the title is 200 characters, 12 versions have 120-character names, the table is 12 columns, the word is 600 characters, and both widths and a 700 px height are read | no for the header and the page; but the chat prompt does not name the document or its first clause, so the panel may never open | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.v2-shows-bens-change-and-takes-no-typing | wrong-build-passes | round 1: one change by one author. Status: fixed, the seed now holds Ben's change on 12 Nov and Cara's on 13 Nov, each name and date read on hover | none | no (fixed, was yes) |
| pr1.02 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-answer | round 1: "no marks" failed a right build. Status: fixed, expected now allows Ben's tracked change only | none | no (fixed, was yes) |
| pr1.03 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-build-passes | round 1: the document fitted the pane. Status: fixed, a 30-page file with Governing law on page 12 and the scroll position S0 read after each row press | none | no (fixed, was yes) |
| pr1.04 | proof.clavias-change-is-settled-in-word | wrong-build-passes | round 1: one change, no stored check. Status: fixed, two changes, an accept and a reject, a no-accept session, and stored live-doc reads | none | no (fixed, was yes) |
| pr1.05 | proof.the-chat-panel-shows-the-nda-read-only | missing-person | round 1: no legal admin who is not the assignee. Status: fixed, Mia is seeded and her header must hold Email with Outlook | none | no (fixed, was yes) |
| pr1.06 | proof.a-long-nda-in-the-view-and-the-panel | weak-expected | round 1: Compare, Email and Open RQ-1750 not measured, and "scrolls" without a height. Status: fixed, all four header controls are named and the list is read at 700 px high | none | no (fixed) |
| pr2.01 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-build-passes | the picture I0 and the scroll S0 are taken after Ask Clavia has answered and after the Playbook has run, and the pass condition is "no word gains a highlight it did not have in I0". A build that highlights or outlines the clauses when the Playbook runs, or marks the selection after the Ask, has it already in I0 and passes. The rule says no clause highlight on the page | take S0 and I0 right after Ana drags over 'three years', before she presses Ask Clavia, and compare every later picture with that one; add the Playbook run and the Ask answer to the points where the pane must still match it | yes |
| pr2.02 | proof.a-long-nda-in-the-view-and-the-panel | wrong-answer | the chat prompt reads "asks Clavia to make the first clause's term three years" and names neither RQ-1750 nor the document. Other rows name "RQ-1750's Northwind NDA". The long file's first clause is not said to hold a term. A right build can ask which document, or find no term, and no panel opens, so the panel half of the row never runs | name the request and document in the prompt ("In RQ-1750's <the 200-character title>, make the term three years") and say in the setup that the file's first clause holds a term | yes |
| pr2.03 | proof.clavias-change-is-settled-in-word, proof.the-chat-panel-shows-the-nda-read-only | weak-expected | both rows need Clavia to write exactly 'two years' struck, 'three years' inserted and ' and its affiliates' with a leading space; a right build whose model words it a little differently fails. The setup does not say what the tester does then | say the tester re-asks until the wording matches the prompt, or write the expected from what the first panel shows | no |

---
id: proof-review.intake-documents.round-3
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-fresh-3
round: 3
status: done
---

# Proof review: feat.intake-documents, round 3

Slice: prd-work/slices/slice.legal-document-view-only-docx-preview. Five rows read. The check output (P20 to P30) is 0. All nine earlier findings (pr1.01 to pr1.06, pr2.01 to pr2.03) are checked against prd/proofs.md now: all hold (fixed). No new finding.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

(Open findings only. Earlier findings are listed in section 3 with their status.)

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.v2-shows-bens-change-and-takes-no-typing | marks only the first change, names everyone Ben, draws the Word comment, keeps typed 'xyz' on reload, or writes a new version or Activity line | two changes by two people on two dates (Ben 12 Nov, Cara 13 Nov) and a Word comment on another clause; each name and date read on hover; H2, R0, 2 versions and A0 read before and after typing and the reload | no: names, dates, comment text and stored reads catch each build | pass |
| proof.ask-and-playbook-on-v2-answer-the-whole-document | highlights or marks clauses at Ask or Run, scrolls to page 12, or answers about the selected words only | S0 and I0 are now taken before Ana selects 'three years' or presses Ask, so a later highlight differs from I0; the file is 30 pages with Governing law on page 12; the answer must name Notices, reached only by a whole-document read | no: any mark, scroll or quote of the selection fails | pass |
| proof.clavias-change-is-settled-in-word | hides marks after any Word session, ignores a reject, settles both as accepted, or shows Accept or Reject in the app | 2 Clavia changes; round 1 is a Word session with no accept (2 open stored); round 2 accepts one and rejects the other; stored live doc words read; retry rule for the model's wording is stated | no: round 1 and round 2 stored reads catch each build | pass |
| proof.the-chat-panel-shows-the-nda-read-only | gives Email with Outlook to every lawyer, the sender only, or the assignee only; panel edits or shows an older version | Ana is assignee, Ben a lawyer neither assignee nor admin, Mia a legal admin not the assignee; each asks from her or his own browser and each header is read; 'xyz' typed and Download file read in Word | no: Ben's missing Email and Mia's and Ana's present separate each build | pass |
| proof.a-long-nda-in-the-view-and-the-panel | pushes a header control or the version number out at 390 px, lets the table widen the page, or never opens the panel | title 200 characters, 12 versions with 120-character names, 12-column table, 600-character word; the prompt now names RQ-1750 and the document title and the first clause is Term with 'two years'; both widths and a 700 px height read | no: cut controls, sideways scroll and a missing panel fail | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.v2-shows-bens-change-and-takes-no-typing | wrong-build-passes | round 1: one change by one author. Status: fixed, seed holds Ben 12 Nov and Cara 13 Nov, each name and date read on hover | none | no (fixed, was yes) |
| pr1.02 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-answer | round 1: "no marks" failed a right build. Status: fixed, expected allows Ben's tracked change only | none | no (fixed, was yes) |
| pr1.03 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-build-passes | round 1: the document fitted the pane. Status: fixed, 30-page file, Governing law on page 12, scroll S0 read after each press | none | no (fixed, was yes) |
| pr1.04 | proof.clavias-change-is-settled-in-word | wrong-build-passes | round 1: one change, no stored check. Status: fixed, two changes, accept and reject, a no-accept session, stored live-doc reads | none | no (fixed, was yes) |
| pr1.05 | proof.the-chat-panel-shows-the-nda-read-only | missing-person | round 1: no legal admin who is not the assignee. Status: fixed, Mia seeded and her header must hold Email with Outlook | none | no (fixed, was yes) |
| pr1.06 | proof.a-long-nda-in-the-view-and-the-panel | weak-expected | round 1: Compare, Email and Open RQ-1750 not measured, no height. Status: fixed, all header controls named, list read at 700 px high | none | no (fixed) |
| pr2.01 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-build-passes | round 2: I0 and S0 taken after Ask and Run. Status: fixed, both are read before the selection and the Ask | none | no (fixed, was yes) |
| pr2.02 | proof.a-long-nda-in-the-view-and-the-panel | wrong-answer | round 2: prompt named neither RQ-1750 nor the document. Status: fixed, prompt names both and the first clause holds the term | none | no (fixed, was yes) |
| pr2.03 | proof.clavias-change-is-settled-in-word, proof.the-chat-panel-shows-the-nda-read-only | weak-expected | round 2: model wording may differ. Status: fixed, setup says to ask again up to 3 times, then record not run | none | no (fixed) |

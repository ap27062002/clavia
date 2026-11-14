---
id: proof-review.intake-documents.round-1
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-fresh-1
round: 1
status: done
---

# Proof review: feat.intake-documents, round 1

Slice: prd-work/slices/slice.legal-document-view-only-docx-preview. Five draft rows read; the check output (P20 to P30) is 0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 5 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.v2-shows-bens-change-and-takes-no-typing | a build that marks only the first tracked change, or marks every change as Ben's | the seed holds one change by one author (a strike and an insert by Ben), so "only the first" and "everyone is Ben" are both true; the rule says "every tracked change marked by who made it" | yes: one author, one change, nothing tells the builds apart | fix |
| proof.ask-and-playbook-on-v2-answer-the-whole-document | a build that scrolls to or highlights the clause when a card opens | the document has 5 short clauses and fits the pane, so a scroll cannot be seen; Ben's tracked change marks the Term clause, so the expected "no words marked" fails a right build too | yes for the scroll; and a right build fails "marked" | fix |
| proof.clavias-change-is-settled-in-word | a build that hides the marks once Open in Word was pressed, or after any Word session, with no real accept | the seed has one change; the row ends with it accepted, and only the screen and the version count are read, never the stored file; 129 closes Open in Word with no change but reads nothing after | yes: the screen shows no mark and the count stays 2 | fix |
| proof.the-chat-panel-shows-the-nda-read-only | a build that shows Email with Outlook to the assignee only, not to a legal admin | the seed holds Ana (assignee) and Ben (neither assignee nor admin); Mia, the legal admin who is not the assignee, never opens the panel | yes: Ana has it, Ben has not | fix |
| proof.a-long-nda-in-the-view-and-the-panel | a build that pushes Email with Outlook or Open RQ-1750 out of the 390 px header | the title is 200 characters and the header is read at 390 px, but only Download and Open in Word are measured | yes: the two named buttons stay whole | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.v2-shows-bens-change-and-takes-no-typing | wrong-build-passes | one change by one author; a build that marks only the first change, or names everyone Ben, passes the "every tracked change, who and when" rule | add a second change by another person on a second date (Ben struck a Liability word, Cara inserted one on 13 Nov 2026); expected: each shows its own name and date on hover | yes |
| pr1.02 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-answer | expected says "no words in the pane are highlighted, marked or scrolled to", but the Term clause carries Ben's tracked change, so a right build fails | say "no highlight or mark beyond Ben's tracked change, and the pane's scroll position is as before" | yes |
| pr1.03 | proof.ask-and-playbook-on-v2-answer-the-whole-document | wrong-build-passes | the document fits the pane, so a build that scrolls to the clause passes | use a file long enough to scroll (the Governing law clause on page 2 or later); read the pane's scroll position before and after pressing the row | yes |
| pr1.04 | proof.clavias-change-is-settled-in-word | wrong-build-passes | no stored check of v2's file, and only an accept is tried; a build that hides marks after Open in Word, or ignores a reject, passes | seed 2 Clavia changes; in Word accept one and reject the other; expected: stored v2's file holds the accepted words and not the rejected ones; also a run where Ana opens Word and closes it with no accept: both marks stay | yes |
| pr1.05 | proof.the-chat-panel-shows-the-nda-read-only | missing-person | the rule gives Email with Outlook to the assignee or a legal admin; no legal admin who is not the assignee is seeded | add Mia (actor.legal-admin, not the assignee) opening the panel; expected: her header holds Email with Outlook | yes |
| pr1.06 | proof.a-long-nda-in-the-view-and-the-panel | weak-expected | Email with Outlook, Compare and Open RQ-1750 are not measured; the version list "scrolls" though 12 rows may fit | add those controls to the "whole and inside the header" part; give a height where 12 rows do not fit, or drop "scrolls" | no |

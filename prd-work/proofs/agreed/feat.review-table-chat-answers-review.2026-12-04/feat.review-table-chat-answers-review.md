---
id: proof-review.review-table-chat-answers.round-1
kind: proof-review
slice: feat.review-table-chat-answers
reviewed_by: proof-reviewer-review-table-chat-answers-r1-2026-12-04
round: 1
status: done
---

# Proof review: feat.review-table-chat-answers, round 1

Scope: `--slice prd-work/slices/slice.legal-review-chat-answer-dates-and-order-edge` (LB-1792). Read from:
`feature_proofs.py list|check prd --feature feat.review-table-chat-answers --slice ...` (1 rule, all P checks 0), the
2 draft rows in `prd/data/proofs.json`, the states rows of screen.composer and screen.bot-turn, the slice's `chg.md`
and `today.md` (t.01 to t.04), the rule and its example legal-review-chat.answer-dates-and-order.x.renew-before-january,
legal-review-table.c.may-open-the-document, and conv.review-table-chat.x.lena-asks-about-the-whole-table. I wrote no
row and build nothing.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | (a) the LB-1792 build, a link with no column, opening at the top: caught; (b) a link that always names the first answer column of the small table, or the lowest-numbered cited clause, whatever was asked; (c) a value press that opens the document: caught | T is made fresh with Renewal date (clause 14.1) and Notice deadline (clause 14.2) for 3 files; the question asks about renewals, so all 3 rows show; the Brook name, Cedar's Renewal date value and Alpha's Notice deadline value are pressed, so both columns and two rows are told apart for the value press | yes, for (b): the asked column (Renewal date) is also the first answer column and the lower clause (14.1 before 14.2), and t.02's last fallback is "the first answer column", so a build that ignores the asked column passes | fix |
| proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | (a) a reply that shows Brook and Cedar names to L2 that open their documents: caught; (b) a link hidden in the reply while the document view still opens Brook's file for L2 when asked for it directly; (c) the first-answer-column build of the row above | L2 (second test user) gets Review and is assigned only the Alpha row through the assign menu, so may-open-the-document allows Alpha's file and refuses Brook's and Cedar's; L2 asks the same renewal question and presses every name and chip shown | (a) no; (b) yes, but opening the document view directly is that action's own rule and row, so not blocking here; (c) yes, the same gap as the row above, covered once that row is fixed | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.rt-chat-small-table-name-opens-the-document-at-the-clause-and-a-value-selects-its-cell | wrong-build-passes | the rule opens the document "at that column's clause", and t.02 picks the asked column, else the sort column, else a condition's column, else the first answer column. The only question asks about Renewal date, which is also the first answer column and the lower clause, so a build that always links the first answer column (or the first cited clause) passes. | add a second question whose column is not the first answer column, for example 'Which notice deadlines fall before 1 January 2027?', and press '<tag> Alpha MSA' in that reply; expected: the document view opens at clause 14.2 with 'notice is due by 1 December 2026' lit; fail if: it opens at clause 14.1 or at the top | yes |
| pr1.02 | proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | wrong-build-passes | brother of pr1.01: L2's Alpha press is checked only at clause 14.1 for a renewal question, so the first-answer-column build passes here too. The rule is covered once pr1.01 is fixed, so this row need not change. | none needed if pr1.01 adds the second question; optional: L2 also asks the notice question and the Alpha name opens at 14.2 | no |
| pr1.03 | proof.rt-chat-small-table-a-review-person-opens-only-their-own-rows-document | wrong-build-passes | no part asks for Brook's document as L2 with no screen, so a build that hides the links but serves the file to anyone who asks passes. Opening the document view is its own action with its own who-may rule, so this belongs to that action's rows. | optional: add `api:` asking for '<tag> Brook MSA.pdf' in the document view as L2 is refused; or check that the document view action's rows hold this case | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr1.01 | F-2026-12-04-179204: a build that always links the first answer column passed the row; the writer added a Notice deadline question that must open clause 14.2 | a light slice gets one round, so no fresh reviewer has read the fix; a person confirms it |

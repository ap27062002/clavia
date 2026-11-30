---
id: proof-review.feat.request-doc-playbook-ask.round-3
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb1178-r3
round: 3
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 3

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.run-playbook.r.where-a-run-is-kept.
Rounds 1 and 2 are kept as feat.request-doc-playbook-ask-review-round-1.md and -round-2.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 0 |
| findings, not blocking | 3 |

Rules and journey steps checked: legal-document.run-playbook.r.where-a-run-is-kept, journey.ana-runs-the-nda-playbook steps 2 and 10.

Round 2 findings: pr2.04 fixed (the setup now has Ana add Ben, a Legal Junior, to RQ-1750's deal team on its Deal Team tab before Ben's run; legal-request.r.who-may-read-a-request lets a Legal person read a request whose Deal Team they are on, and legal-request.r.roles-widen-who-may-read gives a Legal person the legal view once it is open, so Ben may run and delete). pr2.01 needs nothing (agree writes the hash). pr2.02 still open, not blocking (pr3.02). pr2.03 still open, not blocking, and now carries more weight (pr3.01).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.run-lists-the-nda-worst-first | the run writes a second contract each press, names v1 instead of v2, writes clause rows for some clauses only, draws the rows in the document's order, or adds an Activity line | 0 contracts for Ana, the NDA and the NDA playbook before Run; v1 and v2 differ ('one year' vs 'two years', Notices); Confidentiality matches no position and Term matches the Starting Position, and the row reruns unless at least 2 positions show with Confidentiality worse than Term, so document order (Term first) fails; A0 and contractId read before Run | no: the order part, the stored contract and clause-row parts, contractId and A0 catch each | pass |
| proof.a-reload-starts-the-pane-clean | the pane reopens C1's list after a reload, or the reload clean-up deletes C1 or Ana's tracked change | C1 noted after a finished run with Fallback 1 applied, then a real reload; the rule says the pane does not reopen it and the contract stays | no: the empty picker parts, "C1 still there" and the tracked change check catch each | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run moves C1 to v3 but appends v3's clause rows beside v2's; or makes a second contract; or the pane clears when v3 lands | C1 names v2; v3 adds Non-solicitation, which v2's run cannot have; 3 readings 10 s apart after Ben's upload; walked with these values "updates that contract" leaves C1 naming v3 with the Re-run's rows only | no: the 3 readings, "same record C1, naming v3" and "the Re-run's only, none left over" catch each | pass |
| proof.one-contract-per-playbook | the contract is keyed on reader and document only, so the short playbook's run overwrites C1 | C1 exists for the NDA playbook with its version and rows noted; the second run is the same reader and document with another live playbook | no: "exactly 2 contracts" and "C1 unchanged" catch it | pass |
| proof.a-delete-takes-the-runs | the delete removes contracts but leaves their clause rows; deletes every contract of the request; or only the deleter's own | 3 contracts by real runs: Ana and Ben on the NDA, Ana on the MSA, same request; Ben is put on RQ-1750 by Ana through the Deal Team tab before his run, so his run and delete are allowed; Ben (not the maker of C-ana-nda) deletes the NDA | no: C-ana-nda gone catches "deleter's own only", 0 clause rows catches orphans, C-ana-msa unchanged catches "every contract of the request" | pass |
| proof.two-runs-at-once-keep-one-contract | the key comes from the execution id so each run makes its own contract; or the losing run answers no key; or its rows are written twice | 0 contracts name the NDA; both calls start within 200 ms, before either answers, and a run takes seconds to minutes, so a build that looks up at the start sees none in both | no for those builds; a build that looks up just before its write at the end may still pass by luck (pr3.02) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | all 6 rows | not-runnable | carried from pr2.03: no setup says how Ana (a Legal Senior) is on RQ-1750; she uploads there, and in proof.a-delete-takes-the-runs she now also adds Ben to the deal team, which legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes allows only the assignee or a deal-team member. It runs if routing assigns RQ-1750 to Ana, so it is a gap in the words | say in each setup that RQ-1750 is assigned to Ana (or how she is on it) | no |
| pr3.02 | proof.two-runs-at-once-keep-one-contract | wrong-build-passes | carried from pr2.02: no black-box step forces both look-ups before either write for a build that looks up at the end of a long run; no part says the losing run's pane shows a finished list (F-2026-11-30-473840) | consider repeating the pair on 3 fresh documents, and a screen row with two Run presses in two tabs | no |
| pr3.03 | proof.a-delete-takes-the-runs | weak-expected | Ben is added with the Deal Team tab's default side, business; legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own gives a person whose only part is the deal team the requester's side, while legal-request.r.roles-widen-who-may-read gives a Legal person the legal view. The row follows the newer rule; the book's two rules pull apart | none for the row; the book may want a note that a Legal person on the deal team gets the legal view | no |

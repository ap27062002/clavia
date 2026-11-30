---
id: proof-review.feat.request-doc-playbook-ask.round-2
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb1178-r2
round: 2
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 2

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.run-playbook.r.where-a-run-is-kept.
Round 1 is kept as feat.request-doc-playbook-ask-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 1 |
| findings, not blocking | 3 |

Rules and journey steps checked: legal-document.run-playbook.r.where-a-run-is-kept, journey.ana-runs-the-nda-playbook steps 2 and 10.

Round 1 findings: pr1.01 fixed (the row now reads C1's review clause rows after Re-run: "the Re-run's only, one per clause the list shows, a Non-solicitation row among them, no clause twice and none left over", with a matching fail if). pr1.02 still open, not blocking (see pr2.02).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.run-lists-the-nda-worst-first | the run writes a second contract each press, names v1 instead of v2, writes clause rows for some clauses only, or adds an Activity line | 0 contracts for Ana, the NDA and the NDA playbook before Run; v1 and v2 differ ('one year' vs 'two years', Notices); A0 and contractId read before Run, so "exactly 1 contract naming v2, a row per scored clause, no Activity line" only holds for a right build | no: the stored parts and A0 catch each | pass |
| proof.a-reload-starts-the-pane-clean | the pane reopens C1's list after a reload, or the reload clean-up deletes C1 | C1 noted after a finished run, then a real reload; the rule says the pane does not reopen it and the contract stays | no: the empty pane parts and "C1 still there" catch both | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run moves C1 to v3 but appends v3's clause rows beside v2's, or leaves v2's rows untouched | C1 names v2; v3 adds Non-solicitation, so the Re-run's rows differ from v2's by a clause the v2 run cannot have; walked with these values the rule's "updates that contract" leaves C1 with v3's rows only | no: the new stored part (rows of the Re-run only, Non-solicitation among them, none left over) and its fail if catch both | pass |
| proof.one-contract-per-playbook | the contract is keyed on reader and document only, so the short playbook's run overwrites C1 | C1 exists for the NDA playbook with its rows noted; the second run is the same reader and document with another live playbook | no: "exactly 2 contracts" and "C1 unchanged" catch it | pass |
| proof.a-delete-takes-the-runs | the delete removes contracts but leaves their clause rows, or deletes every contract of the request, or only the deleter's own | 3 contracts made by real runs: Ana and Ben on the NDA, Ana on the MSA, same request; Ben deletes the NDA | no: 0 clause rows for the two NDA contracts and the MSA contract unchanged catch each; but Ben, a Legal Junior who is not on RQ-1750, cannot run or delete there under a right build (pr2.04) | fix |
| proof.two-runs-at-once-keep-one-contract | the key comes from the execution id so each run makes its own contract; or the losing run answers no key; or its rows are written twice | 0 contracts name the NDA; both calls start within 200 ms, before either answers, and a run takes seconds to minutes, so a build that looks up at the start sees none in both | no for those builds; a build that looks up just before its write at the end may pass by luck (pr2.02) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.a-new-version-keeps-the-run-on-show | weak-expected | round 1 pr1.01 is fixed; noted only that the source cell still carries the old agreed hash beside "to be agreed again" | nothing for the row; agree will write the new hash | no |
| pr2.02 | proof.two-runs-at-once-keep-one-contract | wrong-build-passes | carried from pr1.02: no black-box step forces both look-ups before either write for a build that looks up at the end of a long run; also F-2026-11-30-473840 says the losing run ends COMPLETED_WITH_FAILURE, and no part says the pane treats it as a finished run | consider repeating the pair 3 times on 3 fresh documents; consider a screen row (two Run presses in two tabs) whose pane shows the list, not a failure | no |
| pr2.03 | all 6 rows | not-runnable | the setups never put Ana (a Legal Senior) on RQ-1750 (assigned, Deal Team, shared or raised); legal-request.r.who-may-read-a-request lets a Senior read only those, so a right build could refuse her upload unless routing assigns her. Ana may be the routed assignee, so this is a gap in the words, not a contradiction; book-wide setup habit | say in each setup how Ana is on RQ-1750, for example Priya's request is assigned to Ana | no |
| pr2.04 | proof.a-delete-takes-the-runs | not-runnable | Ben is in Legal Juniors and the setup never puts him on RQ-1750; legal-request.r.roles-widen-who-may-read says a Junior sees only the requests he is on, and the request's assignee is Ana's role in every row, so a right build refuses Ben's run and his delete and the row cannot be run as written (proof.two-opens-at-once-share-one-file shows the way: "Mia is on RQ-1750") | add to the setup, before Ben's run, the way a user puts Ben on RQ-1750 that the book names, for example Ana adds Ben to RQ-1750's Deal Team | yes |

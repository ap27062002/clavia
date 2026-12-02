---
id: proof-review.feat.request-doc-playbook-ask.round-1
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb1178
round: 1
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 1

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.run-playbook.r.where-a-run-is-kept. No
earlier round file exists outside `agreed/`, so this is round 1.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

Rules and journey steps checked: legal-document.run-playbook.r.where-a-run-is-kept, journey.ana-runs-the-nda-playbook steps 2 and 10.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.run-lists-the-nda-worst-first | the run writes a second contract each press, or names the version the pane had open first (v1), or writes clause rows only for some clauses, or writes an Activity line | 0 contracts for Ana, the NDA and the NDA playbook before Run, and v1 and v2 differ ('one year' vs 'two years', Notices), so "exactly 1 contract naming v2, a clause row per scored row, source RQ-1750" can only hold if the run made one contract from v2; A0 and contractId are read before Run | no: the stored parts catch each, and A0 catches an Activity line | pass |
| proof.a-reload-starts-the-pane-clean | the pane reopens the stored contract's list after a reload, or the reload clean-up deletes C1 | C1 is noted after a finished run with an applied tracked change, then a real reload; the rule says the pane does not reopen it and the contract stays | no: "no clause list, no risk bar counts, no Undo" and "C1 still there" catch both | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run updates C1's version field to v3 but appends v3's review clause rows to v2's (or leaves v2's rows), so C1 holds rows of two runs while the screen lists the new run from its answer | C1 names v2 before; v3 adds Non-solicitation; the rule says the later run by the same reader of the same playbook "updates that contract", walked with these values C1 should then hold v3's clause rows only, one per clause, Non-solicitation among them | yes: the row checks only that C1 is the same record and names v3; nothing reads C1's clause rows after Re-run (finding pr1.01) | fix |
| proof.one-contract-per-playbook | the contract is keyed on reader and document only, so the short playbook's run overwrites C1 | C1 exists for the NDA playbook with its clause rows noted; the second run is the same reader and document with a different live playbook | no: "exactly 2 contracts" and "C1 names the same version and the same clause rows" catch it | pass |
| proof.a-delete-takes-the-runs | the delete removes the contracts but leaves their review clause rows, or deletes every contract of the request (the MSA's too), or only the deleter's own contract | 3 contracts seeded by real runs: two readers (Ana, Ben) on the NDA and Ana on the MSA in the same request; Ben deletes the NDA | no: 0 clause rows pointing at C-ana-nda or C-ben-nda, and C-ana-msa unchanged, catch each | pass |
| proof.two-runs-at-once-keep-one-contract | the key comes from the run (execution id), so each run makes its own contract; or the losing run refuses with no key; or its clause rows are written twice | 0 contracts name the NDA before; two Run calls as Ana start within 200 ms and before either answers, while a run takes seconds to minutes, so a build that looks up the contract at the start sees none in both runs; v1 and the playbook share the same 4 clauses, so "4 clause rows" follows from the rule | no for those builds: one contract, one key in both answers and 4 rows catch them. A build that looks up just before its write at the end of a long run may still pass by luck (finding pr1.02) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.a-new-version-keeps-the-run-on-show | weak-expected | the rule says a later run of the same reader and playbook updates that contract, but nothing reads C1's review clause rows after Re-run, so a build that keeps v2's rows and adds v3's beside them (or never rewrites them) passes | add `stored: C1's review clause rows are those of the Re-run only: one per clause the new list shows, a Non-solicitation row among them, no clause twice and none left from the v2 run`; add to fail if: "C1 holds a clause row twice or a row of the v2 run" | yes |
| pr1.02 | proof.two-runs-at-once-keep-one-contract | wrong-build-passes | "within 200 ms, before either answers" makes both lookups come before either write only for a build that looks up at the start; a build that looks up and creates at the end of a long run can pass because the two runs end seconds apart. No black-box step can force the order more tightly | consider repeating the pair 3 times on 3 fresh documents (each its own contract), so a lucky pass is less likely; keep the row as it is otherwise | no |

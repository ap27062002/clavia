---
id: proof-review.<slice slug>.round-<n>
kind: proof-review
slice: slice.<thing>-<slug>
reviewed_by: <fresh proof reviewer agent name>
round: <n>
status: done
---
<!-- TEMPLATE for <work>/slices/<slice-id>/proof-review.md (round 2 and later: proof-review-round-<n>.md).
     The fresh proof reviewer writes it. It never edits proofs.md.
     Section 1: the counts. Section 2: one row per proof, all of them.
     wrong build: one bad build you tried to imagine that would still pass this proof. "none found" only after you tried.
     verdict: pass, or fix. A proof with any blocking finding is fix.
     Section 3: one row per finding. kind: weak-expected, wrong-build-passes, missing-state, missing-person,
       seeded-wrong, not-runnable, wrong-answer, missing-proof.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proof review: slice.<thing>-<slug>, round <n>

## 1. Counts
| measure | count |
|---|---|
| proofs read | 0 |
| proofs with a wrong build tried | 0 |
| cases.md rows checked against their proof | 0 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
<!-- EXAMPLE ROW below. -->
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.archive-cancels-waiting-reminder | archive hides the reminder on the screen but leaves the row waiting, so the email still goes | no: the stored check of the reminder row catches it | pass |

## 3. Findings
<!-- EXAMPLE ROW below. -->
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.archive-cancels-waiting-reminder | missing-person | no person whose reminder was already sent; a build that deletes every reminder row passes | add Bo with a sent reminder; Then: his row stays sent | yes |

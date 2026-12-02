---
id: proof-review.<feature page>.round-<n>
kind: proof-review
slice: feat.<page>
reviewed_by: <fresh proof reviewer agent name>
round: <n>
status: done
---
<!-- TEMPLATE for <work>/proofs/<feature>-review.md (round 2 and later: <feature>-review-round-<n>.md).
     The fresh proof reviewer writes it. It never edits <book>/data/proofs.json. feature_proofs.py agree reads it:
     status done, slice: the feature id, a reviewed_by, a section 2 row per proof, and no blocking finding.
     Section 1: the counts. Section 2: one row per proof, all of them.
     wrong build: one bad build you tried to imagine that would still pass this proof. "none found" only after you tried.
     how the setup forces it: how the setup reaches the exact condition the row claims: a cap crossed by how much,
       the order that makes both reads of a race come before either write, the caller's wrong value, the rule walked
       with the setup's own values. agree refuses a row of the feature with no line here, or a blank cell
       (empty, n/a, none, or <...>). "none found" fills the wrong build cell only. agree checks only that a cell is
       filled, never that its words are right.
     verdict: pass, or fix. A proof with any blocking finding is fix.
     Section 3: one row per finding. kind: weak-expected, wrong-build-passes, missing-state, missing-person,
       seeded-wrong, not-runnable, wrong-answer, missing-proof.
     Open findings: round 3 only, written by the main session, never the reviewer. One row per blocking finding
       still open after the last round, handed to the person: what names the F- id of its row in
       <book>/data/findings.json. agree passes those findings and names them. Leave the section out when there are none.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proof review: feat.<page>, round <n>

## 1. Counts
| measure | count |
|---|---|
| proofs read | 0 |
| proofs with a wrong build tried | 0 |
| rules and journey steps checked against their row | 0 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
<!-- EXAMPLE ROW below. -->
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.archive-cancels-waiting-reminder | archive hides the reminder on the screen but leaves the row waiting, so the email still goes | Ana's reminder waits for 09:00 and the archive runs at 08:55, so the rule's "still waits" holds when it runs | no: the stored check of the reminder row catches it | pass |

## 3. Findings
<!-- EXAMPLE ROW below. -->
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.archive-cancels-waiting-reminder | missing-person | no person whose reminder was already sent; a build that deletes every reminder row passes | add Bo with a sent reminder; Then: his row stays sent | yes |

## Open findings
<!-- EXAMPLE ROW below. Round 3 only. -->
| finding | what | why left open |
|---|---|---|
| pr3.02 | F-2026-11-12-482910: the book does not say what the archived project's reminder line shows | only the person can say which words the line shows |

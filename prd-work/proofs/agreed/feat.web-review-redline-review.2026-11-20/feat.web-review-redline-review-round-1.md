---
id: proof-review.feat.web-review-redline.round-1
kind: proof-review
slice: feat.web-review-redline
reviewed_by: proof-reviewer-r2
round: 1
status: done
---

# Proof review: feat.web-review-redline, round 1

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams,
with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start: every P check at 0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.review-controls-only-for-the-legal-side-eight-people | (1) today's code kept beside the new read: "legalAccess side OR the old Legal app role OR one of the two workspace Admin roles", the very gap the rule names ("a Non-Legal workspace Admin passes"); (2) controls hidden on screen only; (3) Admin level counted as Legal | Sara accepts Term and Jay rejects Liability on screen; Nadia (Non-Legal app Admin), Omar, Nick and Shay (share Admin on PB) each send decide, start and complete by hand; empty case as Lena; then Lena presses Finish review with Governing law still open | (1) yes: nobody in the fixture holds a workspace Admin role or the old Legal role (Nadia holds the app's Admin level role, not a workspace Admin), so the union build passes; (2) no: twelve hand-sent calls must be refused; (3) no: Nadia's calls must be refused. The last step fails a right build (pr1.02) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.review-controls-only-for-the-legal-side-eight-people | missing-person | the rule's own gap is that a Non-Legal workspace Admin passes today; no one in the fixture holds a workspace Admin role or the old Legal app role, so a build that keeps those three coded ids beside the legalAccess read (or falls back to them when legalAccess is empty) passes every part | add Dev, in Non-Legal Juniors, given the old Legal app role and one of the two workspace Admin roles; expected: no control, the reason shown, decide/start/complete as Dev refused, with legalAccess set and with it empty | yes |
| pr1.02 | proof.review-controls-only-for-the-legal-side-eight-people | wrong-answer | Lena presses Finish review while Governing law is still open (every accept of it was refused); obj-lb-document-version.finish-review.r.open-changes-are-asked-about is unknown with "refuse, naming how many changes are still open" recommended, so a right build may refuse and the row's "after Lena's Finish review the review is complete" fails it | have Lena accept or reject Governing law (after L0 is written back) before Finish review, or drop the completion part | yes |
| pr1.03 | proof.review-controls-only-for-the-legal-side-eight-people | wrong-answer | the start-review call is sent on a contract already under review, and the row wants the refusal to read "Only a person with a Legal role in this app may"; a right build that checks the review's state before the caller answers with a state reason and fails the row | send the start call on a second contract not under review, or accept any refusal for start that writes nothing and leaves K0 | yes |
| pr1.04 | proof.review-controls-only-for-the-legal-side-eight-people | not-runnable | the fail-if "the gate reads a team id, a role name or an id kept in the code" is not seen on its own; it is covered only through the empty case | reword to the empty-case behaviour that shows it | no |

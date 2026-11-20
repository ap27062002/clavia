---
id: proof-review.feat.web-review-redline.round-2
kind: proof-review
slice: feat.web-review-redline
reviewed_by: proof-reviewer-r2-2
round: 2
status: done
---

# Proof review: feat.web-review-redline, round 2

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams,
with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start of this round: every P check at 0.
Round 1 (prd-work/proofs/feat.web-review-redline-review-round-1.md) re-checked: all four findings fixed.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.review-controls-only-for-the-legal-side-eight-people | (1) today's three coded ids kept beside the new read ("legalAccess side OR old Legal app role OR a workspace Admin role"); (2) a fallback to coded ids when `legalAccess` is empty or absent; (3) the Admin level (any side) or a share Admin counted as Legal; (4) controls hidden on screen only, server open; (5) Admin-only gate (reads adminRoleIds, not legalSideRoleIds) | who CAN: Lena (Legal Admin) finishes, Sara (Legal Senior) accepts Term, Jay (Legal Junior) rejects Liability, all on screen. Who CANNOT: Nadia (Non-Legal Admin), Omar (Non-Legal Senior), Nick (Non-Legal Junior), Shay (Non-Legal Junior with a share Admin on PB), Dev (no team, holding the old Legal app role, old Legal team, Teams by Roles Admin and a workspace Admin role) each send decide, start (on msa2's contract, not under review) and complete by hand, so 15 server calls. Empty and absent `legalAccess`: Lena and Dev both refused, so a fallback to the new ids (Lena passes) or to the old ids (Dev passes) is seen. Governing law is decided by Lena after L0 is written back, so Finish review runs with no open change | (1) no: Dev's three calls must be refused; (2) no: Lena or Dev passing while empty/absent is a fail; (3) no: Nadia's and Shay's calls refused; (4) no: 15 hand-sent calls and C0/K0/N0 read back; (5) no: Sara and Jay must decide | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.review-controls-only-for-the-legal-side-eight-people | missing-person | round 1: nobody held the old Legal app role or a workspace Admin role. Fixed in round 2: Dev holds the old Legal app role, the old Legal team, the Teams by Roles Admin role and a workspace Admin role, and must be refused with `legalAccess` set, empty and absent | none, fixed | no |
| pr1.02 | proof.review-controls-only-for-the-legal-side-eight-people | wrong-answer | round 1: Finish review ran with Governing law still open (an `unknown` rule). Fixed: Lena accepts Governing law after L0 is written back, then presses Finish review | none, fixed | no |
| pr1.03 | proof.review-controls-only-for-the-legal-side-eight-people | wrong-answer | round 1: start was sent on a contract already under review and wanted the role words. Fixed: start is sent on <tag>-msa2's contract (N0 = 0 review rows) and any refusal in words counts | none, fixed | no |
| pr1.04 | proof.review-controls-only-for-the-legal-side-eight-people | not-runnable | round 1: the "reads a team id or a role name" fail-if was not seen on its own. Fixed: reworded to Lena or Dev passing while `legalAccess` is empty or absent | none, fixed | no |

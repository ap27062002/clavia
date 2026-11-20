---
id: proof-review.feat.repository-add.round-3
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-r3-2
round: 3
status: done
---

# Proof review: feat.repository-add, round 3

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams,
with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start of this round: every P check at 0.
Round 1 and round 2 findings re-checked in section 3: every blocking one is fixed; pr1.07 (the land's empty
`legalAccess`) and pr2.03 (custom-field calls, which belong to feat.repository-details) stay open as book gaps,
not blocking.

Eight cases: Lena (Legal Admin), Sara (Legal Senior), Jay (Legal Junior), Nadia (Non-Legal Admin), Omar (Non-Legal
Senior), Nick (Non-Legal Junior), Shay (share-role Admin, also a Non-Legal Junior), and the empty and absent
`legalAccess` cases (Lena and Dev) in proof.repository-only-legal-roles-and-where-it-sits. Dev, Nadia, Sara and Kim
hold the four old markers, so a build reading the old Legal app role, the old Legal team or any Admin role, alone or
in a union, is caught in all three rows. Every hidden control has its server call sent by hand: list read, by-id read,
End date write and the Upload Files import.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 0 |
| findings, not blocking | 12 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-viewers-are-copied-once | (1) the copy reads "Legal side OR old Legal app role / team / an Admin role"; (2) any Admin level or a share Admin copied as Legal; (3) owner or Viewers follow the request after the land; (4) the assignee also copied as a Viewer; (5) only the Senior and Junior levels copied | RQ <tag> assigned to Sara (Legal Senior, holding the old markers); deal team Jay (Legal Junior), Nadia (Non-Legal Admin, old markers), Omar, Shay (share Admin on PB), Dev (no team, old markers); shared with Lena (Legal Admin); requester Nick. Walking the rule: owner Sara; Viewers = Legal-side deal team, request owner and shares, not the assignee, so exactly Jay and Lena. After the land Jay is taken off and Tess (Legal Senior) made assignee | (1) no: Dev and Nadia must not be in sharedWith; (2) no: Nadia and Shay must not be; (3) no: owner and sharedWith read again unchanged, Tess sees nothing; (4) no: Sara must not be in sharedWith; (5) no: Lena, an Admin, must be. Empty `legalAccess` at the land is not tested (book gap, pr1.07) | pass |
| proof.repository-no-owner-without-a-legal-assignee | (1) the land reads the side cached at assign time; (2) the land reads the old Legal team / role / any Admin; (3) a name-only assignee written as owner; (4) a share Admin or an old Admin marker counted as Legal Admin for Share or edit | RQ-A assigned to Kim while Legal Senior, then Kim moved to Non-Legal Admins and given the four old markers before the land; RQ-B no assignee; RQ-C assigned to Jay (Legal Junior); RQ-D's assignee written as old data 'Pat <tag>' with no user; Sara holds a share Admin on PB and the old Admin markers | (1) no: MSA-A must have no owner; (2) no: Kim holds every old marker at the land and MSA-A stays ownerless; (3) no: MSA-D ownerless, Sara's details show Owner empty with no name and no raw id; (4) no: Sara offered no Share and read-only fields | pass |
| proof.repository-only-legal-roles-and-where-it-sits | (1) union with the old Legal role / team / Admin roles; (2) only the list read gated at the server; (3) fallback to coded ids when empty or absent; (4) the import left open, gated by the old role, or gated by `adminRoleIds` instead of the Legal side | Nadia, Omar, Nick, Shay, Dev type /repository and <tag>-doc's address and send a list read, a by-id read, an End date write and an Upload Files call (20 calls); Sara (Senior) and Jay (Junior) upload on screen; empty and absent cases as Lena and Dev with reads and Upload Files; E0 and L0 read before | (1) no: Dev and Nadia refused with `legalAccess` set; (2) no: by-id read, write and import sent; (3) no: Lena refused while empty or absent; (4) no: every Non-Legal and empty-case import refused and no <tag>-x document exists, and Sara's and Jay's uploads must each make one document | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.repository-clavia-viewers-are-copied-once | weak-expected | "RQ <tag> is shared with Lena" names no screen or call that makes the share, while every other link in the setup is made the way a user makes it; Lena in sharedWith hangs on it | name the control or call that shares the request with Lena | no |
| pr1.07 | proof.repository-clavia-viewers-are-copied-once | weak-expected | still open: the book does not say what the land does with an empty `legalAccess`; the row says so in its setup. Book gap | write-prd: settle the land's empty-setting behaviour, then add the case | no |
| pr2.03 | proof.repository-only-legal-roles-and-where-it-sits | weak-expected | still open: the custom-field read and write named in every-call-is-checked-at-the-server are not sent; they belong to feat.repository-details. Book gap | leave to feat.repository-details' rows | no |
| pr1.06 | proof.repository-only-legal-roles-and-where-it-sits | weak-expected | round 1: custom field and import calls not sent. Import part fixed (see pr2.01); custom field part is pr2.03 | none here | no |
| pr1.01 | proof.repository-only-legal-roles-and-where-it-sits | missing-person | round 1. Fixed: Dev holds all four old markers and is refused set, empty and absent | none, fixed | no |
| pr1.02 | proof.repository-clavia-viewers-are-copied-once | missing-person | round 1. Fixed: Dev on the deal team, not in sharedWith | none, fixed | no |
| pr1.03 | proof.repository-no-owner-without-a-legal-assignee | missing-person | round 1. Fixed: Kim given the four old markers at the move | none, fixed | no |
| pr1.04 | proof.repository-no-owner-without-a-legal-assignee | missing-proof | round 1. Fixed: RQ-D with 'Pat <tag>' as old data | none, fixed | no |
| pr1.05 | proof.repository-only-legal-roles-and-where-it-sits | wrong-build-passes | round 1. Fixed: the by-id read is sent as the five and in the empty and absent cases | none, fixed | no |
| pr1.08 | all three | not-runnable | round 1. Fixed: reworded to Lena or Dev passing while empty or absent, and Dev passing while set | none, fixed | no |
| pr2.01 | proof.repository-only-legal-roles-and-where-it-sits | wrong-build-passes | round 2. Fixed: the Upload Files call is sent as Nadia, Omar, Nick, Shay, Dev and as Lena and Dev while empty and absent; each refused and no <tag>-x document exists | none, fixed | no |
| pr2.02 | proof.repository-only-legal-roles-and-where-it-sits | missing-person | round 2. Fixed: Sara (Senior) and Jay (Junior) each upload and each make one document | none, fixed | no |

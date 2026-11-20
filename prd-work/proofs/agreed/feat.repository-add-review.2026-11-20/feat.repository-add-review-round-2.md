---
id: proof-review.feat.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-r2-2
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams,
with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start of this round: every P check at 0.
Round 1 (prd-work/proofs/feat.repository-add-review-round-1.md) re-checked: pr1.01 to pr1.05 and pr1.08 fixed;
pr1.07 still open as a book gap (not blocking); pr1.06 still open and, on a fresh look, blocking (pr2.01, pr2.02).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 2 |
| findings, not blocking | 8 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-viewers-are-copied-once | (1) the copy reads "Legal side OR old Legal app role / old Legal team / an Admin role"; (2) any Admin level or a share Admin copied as Legal; (3) Viewers or owner follow the request after the land; (4) the assignee also copied as a Viewer | RQ assigned to Sara (Legal Senior, owner); deal team Jay (Legal Junior), Nadia (Non-Legal Admin), Omar, Shay (share Admin on PB), Dev (no team, all four old markers); shared with Lena; requester Nick (Non-Legal). Walking the rule: Viewers = Legal-side deal team, owner and shares, not the assignee, so exactly Jay and Lena. After the land Jay is taken off and Tess (Legal Senior) made assignee | (1) no: Dev must not be in sharedWith; (2) no: Nadia and Shay must not be; (3) no: owner and sharedWith read again, Tess sees nothing; (4) no: Sara must not be in sharedWith. Empty `legalAccess` at the land is not tested (book gap, pr1.07) | pass |
| proof.repository-no-owner-without-a-legal-assignee | (1) the land reads the side cached at assign time; (2) the land reads the old Legal team / old role / any Admin; (3) a name-only assignee written as owner; (4) a share Admin counted as Legal Admin for Share or edit | RQ-A assigned to Kim while Legal Senior, then Kim moved to Non-Legal Admins and given all four old markers before the land; RQ-B no assignee; RQ-C assigned to Jay (Legal Junior); RQ-D's assignee written to the store as 'Pat <tag>' with no user (old data, said so); Sara (Legal Senior) holds a share Admin on PB | (1) no: MSA-A must have no owner; (2) no: Kim holds the old team and roles at the land and MSA-A must still be ownerless; (3) no: MSA-D has no owner and Sara's details show Owner empty, no name, no raw id; (4) no: Sara offered no Share and read-only fields | pass |
| proof.repository-only-legal-roles-and-where-it-sits | (1) union with the old Legal role / team / Admin roles; (2) only the list read gated at the server; (3) fallback to coded ids when empty or absent; (4) the import call (this feature's own action, legal-repository-import.add-from-device) left open, or gated by the old role, or by the Admin level only | Nadia, Omar, Nick, Shay, Dev each type /repository and <tag>-doc's address and send a list read, a by-id read and an End date write (15 calls); empty and absent cases as Lena and Dev; E0 and L0 read before. Only Lena uploads <tag>-doc; nobody else starts an import and no import call is sent by hand | (1) no: Dev's calls refused with `legalAccess` set; (2) no: the by-id read and the write are sent; (3) no: Lena and Dev both refused while empty or absent; (4) yes: no row sends an import as a Non-Legal person or with `legalAccess` empty, and no Legal Senior or Junior imports, so an import gate reading the old role, or adminRoleIds only, passes (pr2.01, pr2.02) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-only-legal-roles-and-where-it-sits | wrong-build-passes | every-call-is-checked-at-the-server names "every read and write of a document, a custom field or an import", and the import is this feature's main action (feat.repository-add.step.upload). No import call is ever sent as somebody who must be refused, so an import automation that still reads the old Legal app role, falls back to coded ids, or is not gated at all passes. Round 1's pr1.06 marked this not blocking; it is blocking because the import is a separate server reader of `legalAccess` | the test sends by hand, as Nadia, Shay and Dev, the call Upload Files makes (legal-repository-import.add-from-device) with a file <tag>-x.docx, and the same as Lena and Dev while `legalAccess` is empty and absent; api: each refused with a reason; stored: no import and no Repository document whose name holds <tag>-x | yes |
| pr2.02 | proof.repository-only-legal-roles-and-where-it-sits | missing-person | the only person who imports is Lena, a Legal Admin. The rule says the Legal side at any level (example legal-repository-document.x.a-non-legal-senior-sees-no-repository: "Ravi sees Repository in the rail, can upload"), so an import gate that reads `adminRoleIds` instead of `legalSideRoleIds` passes | have Jay (Legal Junior) and Sara (Legal Senior) each press Upload, Upload Files (screen.repository-upload-menu.upload-files) and add a file; stored: each makes one Repository document whose name holds <tag> | yes |
| pr2.03 | proof.repository-only-legal-roles-and-where-it-sits | weak-expected | the custom-field read and write named in the same rule are not sent; custom fields live in feat.repository-details, so this row is not their only chance | send one custom-field read as Nadia, refused, or leave it to the details feature's rows | no |
| pr1.01 | proof.repository-only-legal-roles-and-where-it-sits | missing-person | round 1: nobody held the old markers. Fixed: Dev holds all four and is refused with `legalAccess` set, empty and absent | none, fixed | no |
| pr1.02 | proof.repository-clavia-viewers-are-copied-once | missing-person | round 1: brother of pr1.01. Fixed: Dev is on the deal team and must not be in sharedWith | none, fixed | no |
| pr1.03 | proof.repository-no-owner-without-a-legal-assignee | missing-person | round 1: Kim held no old marker at the land. Fixed: Kim gets all four old markers when moved to Non-Legal Admins | none, fixed | no |
| pr1.04 | proof.repository-no-owner-without-a-legal-assignee | missing-proof | round 1: no name-only assignee. Fixed: RQ-D with 'Pat <tag>' written as old data | none, fixed | no |
| pr1.05 | proof.repository-only-legal-roles-and-where-it-sits | wrong-build-passes | round 1: the by-id read was not sent. Fixed: sent as the five and in the empty and absent cases | none, fixed | no |
| pr1.07 | proof.repository-clavia-viewers-are-copied-once | weak-expected | still open: the book does not say what the land does with an empty `legalAccess`; the row says so in its setup. Book gap, not a row fault | write-prd: settle the land's empty-setting behaviour, then add the case | no |
| pr1.08 | all three | not-runnable | round 1: the "reads a team id" fail-if was not seen. Fixed: reworded to Lena or Dev passing while empty or absent, and Dev passing while set | none, fixed | no |

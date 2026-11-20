---
id: proof-review.feat.repository-add.round-1
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-r2
round: 1
status: done
---

# Proof review: feat.repository-add, round 1

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams,
with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start: every P check at 0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 5 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-viewers-are-copied-once | (1) the copy reads "Legal side OR old Legal app role / old Legal team"; (2) the copy counts any Admin level or a share Admin as Legal; (3) Viewers follow the request after the land | RQ assigned to Sara (owner), deal team Jay, Nadia (Non-Legal Admin), Omar, Shay (share Admin on a playbook), shared with Lena; after the land Jay is taken off and Tess made assignee | (1) yes: nobody in the fixture holds the old role or team, so the fail-if "copied only because they hold the old Legal app role" cannot fire; (2) no: sharedWith must be exactly Jay and Lena; (3) no: owner and sharedWith read again after the changes, Tess sees nothing | fix |
| proof.repository-no-owner-without-a-legal-assignee | (1) the land reads the side cached at assign time; (2) union with the old Legal role/team; (3) a name-only assignee becomes the owner (its name written as owner) | Kim is Legal at assign and moved to Non-Legal Admins before the land; RQ-B has no assignee; RQ-C assigned to Jay (Legal Junior) | (1) no: MSA-A must have no owner; (2) yes: Kim holds no old role at the land, so a union build also leaves MSA-A ownerless, and nobody else tests it; (3) yes: no request has a name-only assignee | fix |
| proof.repository-only-legal-roles-and-where-it-sits | (1) union with the old Legal role/team; (2) only the list read and the field write are gated at the server, the single-document read by id is not; (3) empty legalAccess falls back to ids in the code | four Non-Legal people (incl. Non-Legal Admin and share Admin) type the addresses and send a list read and an End date write; empty-case list read as Lena; E0 read before | (1) yes, no old-role holder seeded; (2) yes: <tag>-doc's address is only typed (a screen check); no read of that one document is sent by hand; (3) no if the coded ids are the new Legal access id (Lena would pass), yes if they are the old ids (see pr1.01) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-only-legal-roles-and-where-it-sits | missing-person | nobody holds the old Legal app role or is on the old Legal team, so a gate reading "legalAccess side OR the old role/team", or one falling back to the old coded ids when legalAccess is empty, passes; legal-request.x.the-same-person-read-two-ways says such a person passes nothing | add Dev, in Non-Legal Juniors (or in no team), with the old Legal app role and on the old Legal team; expected: no rail item, no page, list read and End date write refused, with legalAccess set and with it empty | yes |
| pr1.02 | proof.repository-clavia-viewers-are-copied-once | missing-person | brother of pr1.01 for the copy at the land | put Dev on the deal team; expected: sharedWith does not hold Dev | yes |
| pr1.03 | proof.repository-no-owner-without-a-legal-assignee | missing-person | brother of pr1.01: Kim at the land holds no old role, so a union build is not tested | when Kim is moved to Non-Legal Admins, also give Kim the old Legal app role (and put Kim on the old Legal team), and take both back at the end; expected unchanged: MSA-A has no owner | yes |
| pr1.04 | proof.repository-no-owner-without-a-legal-assignee | missing-proof | the rule names three cases (no assignee, an assignee held as a name only with no user, an assignee not on the Legal side); no row has a name-only assignee, so a build that writes the name as owner, or counts a name-only assignee as Legal, passes | add RQ-D with an assignee held as a name only (written to the store as old data if no screen makes one, and say so); expected: MSA-D has no owner and Owner shows empty, with no name and no raw id | yes |
| pr1.05 | proof.repository-only-legal-roles-and-where-it-sits | wrong-build-passes | the rule says every read and write; the row sends a list read and one field write only, and checks the typed document address on screen only, so a build that leaves the one-document read open passes | add: the test sends, as each of Nadia, Omar, Nick and Shay, the read of <tag>-doc by its id; api: refused, no field of <tag>-doc returned | yes |
| pr1.06 | proof.repository-only-legal-roles-and-where-it-sits | weak-expected | custom field and import calls are named in the rule but not sent | add one custom-field read and one import call as Nadia, refused | no |
| pr1.07 | proof.repository-clavia-viewers-are-copied-once | weak-expected | the copy at the land is a separate reader of legalAccess and has no empty-setting case; the book does not say what the land does with an empty setting (copy nobody, or refuse the land) | ask write-prd what an empty legalAccess does at the land, then add the case | no |
| pr1.08 | all three | not-runnable | "the copy/land/gate reads a team id or a role name" cannot be seen on its own; it is covered only through the empty case | reword to name the empty-case behaviour that shows it | no |

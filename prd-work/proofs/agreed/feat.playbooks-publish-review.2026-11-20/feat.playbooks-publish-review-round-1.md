---
id: proof-review.feat.playbooks-publish.round-1
kind: proof-review
slice: feat.playbooks-publish
reviewed_by: proof-reviewer-r4
round: 1
status: done
---

# Proof review: feat.playbooks-publish, round 1

Change under review: chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams.
Eight cases checked for each rule whose meaning changed: Legal Admin, Legal Senior, Legal Junior, Non-Legal Admin, Non-Legal Senior, Non-Legal Junior, a holder of only a share Admin role, and empty legalAccess.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 3 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-publish-owner-or-legal-admin-matrix | publish gate = owner OR admin OR senior list, or unioned with old ids | refused set Jay (Contributor, Legal Junior), Shay, Nadia, Omar, Nick with 5 hand calls; Lena publishes NDA she does not own; no non-owner Legal Senior; no refused person holds old ids | yes: both wrong builds pass | fix |
| proof.playbook-publish-owner-publishes-a-fast-typed-64-character-name | publish that sends before the typed name is saved | N64 typed without a pause, then Publish pressed at once; reload reads the name and 1 version row | no: the reloaded title and the stored name catch a lost key | pass |
| proof.playbook-publish-refused-when-legal-access-is-empty | publish gate falling back to the coded Legal team + Admin role id when legalAccess is empty | legalAccess emptied; Lena (not owner, Legal Admins only) reads the header and calls publish; Lena holds no coded or old id | yes: the fallback refuses her as well | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.playbook-publish-owner-or-legal-admin-matrix | missing-person | F5: for owner-or-Legal-Admin rules (publish, restore, change owner) the only Legal Senior in the row is the owner, so a non-owner Legal Senior is never refused; a gate that joins seniorRoleIds to adminRoleIds passes | add Sam in Legal Seniors, not owner, no chat role; expected: no control on screen, hand-sent call refused, nothing written | yes |
| pr1.02 | proof.playbook-publish-owner-or-legal-admin-matrix | wrong-build-passes | F1: no refused person holds the old Legal app role, the old Legal team or the workspace (tenant) Admin role, so a gate that reads legalAccess OR any of them (the union kept while the old teams stay, decision point 7) passes; on UAT every user is a tenant Admin, so this is a real build | add an extra person who is refused but also still holds the old Legal app role, sits in the old Legal team and holds the workspace (tenant) Admin role (e.g. Omar in Non-Legal Seniors also in the old Legal team with the old Legal app role and workspace Admin); expected: still refused on screen and by the hand-sent call, nothing written | yes |
| pr1.03 | proof.playbook-publish-refused-when-legal-access-is-empty | seeded-wrong | F2: Lena is placed in Legal Admins only, so she holds none of the ids today's code reads (old Legal team, old Admin role id, old Legal app role, workspace Admin roles); a build that falls back to them when legalAccess is empty still refuses her and passes | seed Lena so she also holds the old Legal team, the old Legal app role and the workspace Admin role (the coded ids) before legalAccess is emptied; expected unchanged: refused while empty | yes |

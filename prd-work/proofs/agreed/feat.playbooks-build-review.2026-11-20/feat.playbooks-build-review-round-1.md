---
id: proof-review.feat.playbooks-build.round-1
kind: proof-review
slice: feat.playbooks-build
reviewed_by: proof-reviewer-r4
round: 1
status: done
---

# Proof review: feat.playbooks-build, round 1

Change under review: chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams.
Eight cases checked for each rule whose meaning changed: Legal Admin, Legal Senior, Legal Junior, Non-Legal Admin, Non-Legal Senior, Non-Legal Junior, a holder of only a share Admin role, and empty legalAccess.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-build-manually-makes-a-blank-draft-and-keeps-a-fast-typed-name | title box that saves on each key and drops one character, or creates with a default name or 0 clauses | 64-character N64 typed without a pause, read back after a reload in the list and the reopened draft; N0 count of rows actor.lawyer owns | no: reload read of all 64 characters and N0+1 with exactly 1 clause row catch it | pass |
| proof.playbook-create-only-on-the-legal-side-matrix | create gate = legal side OR old Legal app role / old Legal team / workspace Admin role (today's three coded ids kept beside legalAccess) | Lena, Sara, Jay create; Nadia, Omar, Nick, Shay refused on screen and by 4 hand calls with N0 counts; but no refused person holds the old role, team or workspace Admin | yes: the union refuses all four Non-Legal people anyway | fix |
| proof.playbook-create-refused-when-legal-access-is-empty | create gate that falls back to today's three coded ids (old Legal app role, two workspace Admin roles) when legalAccess is empty | legalAccess emptied; Lena (Legal Admins only) reads the header and calls create; Lena holds none of the coded ids | yes: the fallback refuses Lena too, so the row cannot tell it from the right build | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.playbook-create-only-on-the-legal-side-matrix | wrong-build-passes | F1: no refused person holds the old Legal app role, the old Legal team or the workspace (tenant) Admin role, so a gate that reads legalAccess OR any of them (the union kept while the old teams stay, decision point 7) passes; on UAT every user is a tenant Admin, so this is a real build | add an extra person who is refused but also still holds the old Legal app role, sits in the old Legal team and holds the workspace (tenant) Admin role (e.g. Omar in Non-Legal Seniors also in the old Legal team with the old Legal app role and workspace Admin); expected: still refused on screen and by the hand-sent call, nothing written | yes |
| pr1.02 | proof.playbook-create-refused-when-legal-access-is-empty | seeded-wrong | F2: Lena is placed in Legal Admins only, so she holds none of the ids today's code reads (old Legal team, old Admin role id, old Legal app role, workspace Admin roles); a build that falls back to them when legalAccess is empty still refuses her and passes | seed Lena so she also holds the old Legal team, the old Legal app role and the workspace Admin role (the coded ids) before legalAccess is emptied; expected unchanged: refused while empty | yes |

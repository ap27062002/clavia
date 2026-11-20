---
id: proof-review.feat.playbooks-publish.round-2
kind: proof-review
slice: feat.playbooks-publish
reviewed_by: proof-reviewer-r2-4
round: 2
status: done
---

# Proof review: feat.playbooks-publish, round 2

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams
(slice copy). `feature_proofs.py check --slice`: every P check 0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 11 |
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-publish-owner-or-legal-admin-matrix | the server gate is right, but the screen draws Publish / Publish Changes for any Admin level (Nadia) or for the old markers (Dev) | seven hand calls (Sam a Legal Senior editor with share Admin, Jay a Legal Junior Contributor, Shay a Non-Legal share Admin, Nadia, Omar, Nick, Dev) on a draft with 0 versions; Lena, only in Legal Admins, publishes NDA she does not own; but Nadia, Omar, Nick and Dev only open the list, where both drafts are hidden from them | yes: no screen shows them a playbook they may see, so the draw-for-nobody-else part is unread for the Non-Legal side and the old markers (pr2.01) | fix |
| proof.playbook-publish-owner-publishes-a-fast-typed-64-character-name | Publish goes out before the title save lands, so the version holds a short name; or a key is dropped | owner (Legal Senior) types N64 with no pause and presses Publish at once; reload; stored name and exactly 1 version row read | no | pass |
| proof.playbook-publish-refused-when-legal-access-is-empty | a fallback to a coded id or the old markers when legalAccess is empty or absent | NDA published to Everyone then changed, so Publish Changes would show; Lena holds every old marker, Dev holds them alone; both read the header and send hand calls in both phases; L0 written back and Lena sees Publish Changes again | no | pass |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Sam, a non-owner Legal Senior, is refused on screen and by hand call |
| pr1.02 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Dev, holding only the old markers, is refused by hand call |
| pr1.03 | proof.playbook-publish-refused-when-legal-access-is-empty | fixed | Lena also holds every old marker |

### Round-2 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.playbook-publish-owner-or-legal-admin-matrix | wrong-build-passes | the rule says the Publish button is drawn for the owner and every Legal Admin "and for nobody else"; Nadia, Omar, Nick and Dev only open the list (the drafts are hidden from them), so no screen read shows them a playbook they may see. A screen that draws Publish or Publish Changes for any Admin level (Nadia) or for the old markers (Dev) passes, since the hand calls only test the server | add a playbook Sara publishes to Everyone and then changes (so Publish Changes would show); Nadia, Omar, Nick and Dev each open it and read its header; expected: no Publish and no Publish Changes for any of them | yes |

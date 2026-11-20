---
id: proof-review.feat.playbooks-build.round-2
kind: proof-review
slice: feat.playbooks-build
reviewed_by: proof-reviewer-r2-4
round: 2
status: done
---

# Proof review: feat.playbooks-build, round 2

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams
(slice copy). `feature_proofs.py check --slice`: every P check 0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-build-manually-makes-a-blank-draft-and-keeps-a-fast-typed-name | title box saves per key and drops one of 64; Build manually seeds a name or a second clause | actor.lawyer in Legal Seniors; N64 typed with no pause; N0 counted; reload and reopen; stored key, version, clause count and section read | no | pass |
| proof.playbook-create-only-on-the-legal-side-matrix | header New Playbook moves to legalAccess, but the empty list's own New Playbook / Build manually offer still reads the three coded ids (old Legal app role and two workspace Admin roles), so Dev sees it on an empty list | four Legal people create, five refused (Nadia Non-Legal Admin, Omar, Nick, Shay share Admin, Dev old markers) on screen and by hand call; but Vendor MSA <tag> is published to Everyone, so every refused list holds a row and the empty-list state is never drawn | yes: example obj-lb-playbook.create.x.nora-sees-no-new-playbook ("the empty list offers none") is never reached (pr2.01) | fix |
| proof.playbook-create-refused-when-legal-access-is-empty | a fallback to a coded id or the old markers when legalAccess is empty or absent; or the empty-list offer still reads the coded ids | phases 1 and 2 empty, then remove legalAccess; Lena holds every old marker and Dev holds them alone, so a fallback lets either in on the header and by hand call; L0 written back | header and server: no; empty-list offer: yes, nothing makes Lena's or Dev's list empty (pr2.02) | fix |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-create-only-on-the-legal-side-matrix | fixed | Dev holds only the old markers (old Legal app role, old Legal team, Teams-by-Roles Admin, both workspace Admin roles) and is refused on screen and by hand call |
| pr1.02 | proof.playbook-create-refused-when-legal-access-is-empty | fixed | Lena also holds every old marker, so a fallback would let her in |

### Round-2 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.playbook-create-only-on-the-legal-side-matrix | missing-state | obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook's example says "the empty list offers none"; every refused person's list holds Vendor MSA <tag>, so the empty list's own offer is never drawn. A build that hides the header button by legalAccess but leaves the empty-state New Playbook or Build manually on the coded ids (or ungated) passes. The list's states row sends its empty state elsewhere, and no row of this feature reaches it | add a phase where Nadia's and Dev's lists are empty, made the way the app makes it: with sharing turned off (the list then shows only one's own, obj-lb-playbook.c.sharing-is-on), and turned back on at the end; expected: no New Playbook, no Build with AI and no Build manually anywhere on either empty list | yes |
| pr2.02 | proof.playbook-create-refused-when-legal-access-is-empty | missing-state | brother of pr2.01: Lena's and Dev's lists are never forced empty while legalAccess is empty, so an empty-state offer that falls back to the coded ids passes | in each phase also read Lena's and Dev's lists with sharing off (both own nothing), sharing written back at the end; expected: no New Playbook, Build with AI or Build manually | yes |

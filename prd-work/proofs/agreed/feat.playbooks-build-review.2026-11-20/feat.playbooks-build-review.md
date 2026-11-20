---
id: proof-review.feat.playbooks-build.round-3
kind: proof-review
slice: feat.playbooks-build
reviewed_by: proof-reviewer-r3-4
round: 3
status: done
---

# Proof review: feat.playbooks-build, round 3

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

Rules checked: obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook, and journey.nora-views-and-is-turned-away step 3.
`feature_proofs.py check --slice` is 0 on every P check.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-build-manually-makes-a-blank-draft-and-keeps-a-fast-typed-name | a title box that saves on each key and drops one key of a fast burst; a create that fills a name or writes 2 clauses; a list that shows the new row only after a reload | actor.lawyer is a Legal Senior placed by the Teams page, so the side gate lets her in; she types N64 (64 characters) without a pause, and the list is read with no reload first, then after a reload; N0 is counted before | no: the after-reload name check, the N0 + 1 count and the 1-clause-under-General stored check catch each | pass |
| proof.playbook-create-only-on-the-legal-side-matrix | a gate that reads legalAccess OR the old markers (old Legal app role, old Legal team, Teams-by-Roles Admin, workspace Admin roles); a gate that treats any Admin level (either side) or a chat share Admin as Legal; a header gate that is right while the empty list's own offer or the server is still coded | Lena, Sara, Sam, Jay hold the side role through their teams; Nadia (Non-Legal Admin) and Dev hold every old marker and no side role, Shay holds only a share Admin on one chat plus Non-Legal Junior; each refused person is tried on the header, by a hand-sent create call, and Nadia and Dev on an empty list made by turning sharing off (they own 0), S0 written back | no: Dev or Nadia let in by an old marker or by the Admin level fails the header, empty-list and api parts; Shay let in by the share Admin fails too; a hide-only build fails on the 5 refused calls | pass |
| proof.playbook-create-refused-when-legal-access-is-empty | (1) a fallback to coded ids (old markers or the new Legal Admins role id) when legalAccess is empty or absent; (2) the header gate right but the server falling back; (3) a gate that stays shut after L0 is written back | Lena holds Legal Admins plus every old marker and is read on her header only, whatever she owns; Dev holds every old marker, is never let in by any row, so with sharing off his list is empty and its own offer is read; N0 is counted for each, not assumed; legalAccess emptied (phase 1) then removed (phase 2) straight in the store; Lena's and Dev's create calls sent by hand in both phases; L0 and S0 written back and Lena reloads | no: (1) fails on Lena's header, Dev's header and empty-list offer, and both api parts; (2) on the api parts and the N0 stored count; (3) on "New Playbook shows for Lena again"; a right build passes, as Lena's list no longer has to be empty (pr3.01 fixed) | pass |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-create-only-on-the-legal-side-matrix | fixed | Dev holds only the old markers and Nadia and Sam hold them too; all refused people are refused on screen and by hand call |
| pr1.02 | proof.playbook-create-refused-when-legal-access-is-empty | fixed | Lena also holds every old marker, so a fallback lets her in and fails the row |

### Round-2 findings, checked again
| round-2 finding | proof | status now | evidence |
|---|---|---|---|
| pr2.01 | proof.playbook-create-only-on-the-legal-side-matrix | fixed | a sharing-off phase makes Nadia's and Dev's lists empty (both own 0 and never create); expected: no New Playbook, Build with AI or Build manually on the empty list's own offer |
| pr2.02 | proof.playbook-create-refused-when-legal-access-is-empty | fixed as asked, but the fix made the row unrunnable for Lena | see pr3.01 |

### Round-3 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.playbook-create-refused-when-legal-access-is-empty | not-runnable | the setup needs Lena to own 0 OBJ_lb_playbook rows so her list is empty with sharing off; Lena is the one actor.legal-admin test user, and other rows of this book make her own playbooks on every run (her Build manually draft in the create matrix, her Duplicate copy in the duplicate matrix, the hand-over in the new-owner row). A right build shows her own drafts, the "lists are empty" part fails, and the row never passes | either read Lena's header only (no empty-list part) and keep the empty-list part for Dev (who also holds every old marker), or seed a second Legal Admin who holds every old marker and makes no playbook in any row, and read that person's empty list; keep N0 as counted, not as 0 — fixed after round 3: Lena is read on her header only, the empty-list part is kept for Dev, and N0 is counted, checked by proof-reviewer-fixcheck | no |

## Fix check after round 3
Checked by proof-reviewer-fixcheck, a fresh reviewer who wrote no row and builds nothing (check 0 on P20 to P30 with `--slice`). Row checked: proof.playbook-create-refused-when-legal-access-is-empty. pr3.01: fixed; a right build can pass and the fallback builds still fail. No new fault. Verdict: pass.

---
id: proof-review.feat.playbooks-publish.round-3
kind: proof-review
slice: feat.playbooks-publish
reviewed_by: proof-reviewer-r3-4
round: 3
status: done
---

# Proof review: feat.playbooks-publish, round 3

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

Rules checked: obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes (and its example an-admin-publishes-anothers-playbook), obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first, obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook (publish part), and journey.ben-edits-through-the-chat step 9.
`feature_proofs.py check --slice` is 0 on every P check.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-publish-owner-or-legal-admin-matrix | a gate that lets any editor publish; one that joins Senior to Admin; one that reads any Admin level, a chat share Admin, or the old markers (old Legal app role, old Legal team, Teams-by-Roles Admin, workspace Admin); a screen that is right while the server still checks the owner alone (Lena refused) | Sam (Legal Senior, chat share Admin, every old marker), Jay (Legal Junior, Contributor) and Shay (Non-Legal Junior, share Admin) may all edit Vendor MSA <tag> and are not its owner; Nadia (Non-Legal Admin, old markers), Omar, Nick and Dev (old markers only) open Lease <tag>, live with a change waiting, so Publish Changes would draw for a wrong gate; 7 hand calls; Lena publishes NDA <tag> she does not own | no: Sam or Dev let in by an old marker fails the api and stored parts on Vendor MSA <tag>; Nadia let in by the Admin level fails the Lease <tag> screen part; an owner-only server fails Lena's publish | pass |
| proof.playbook-publish-owner-publishes-a-fast-typed-64-character-name | a publish that goes out before the typed title is saved; a title box that drops a key; a publish that writes 2 version rows | the owner types N64 (64 characters) with no pause and presses Publish at once, so the save and the publish race; read after a reload | no: the after-reload name, the stored name and the exactly-1-version check catch each | pass |
| proof.playbook-publish-refused-when-legal-access-is-empty | a build that falls back to coded ids or the old markers when legalAccess is empty or absent | Lena holds Legal Admins and every old marker, Dev every old marker; NDA <tag> is live with a change waiting so Publish Changes would draw; legalAccess emptied then removed, L0 written back; Lena reloads after and sees Publish Changes again | no: a fallback lets Lena (or Dev) in and fails the screen, api and stored parts | pass |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Sam, a non-owner Legal Senior, is refused on screen and by hand call |
| pr1.02 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Dev (old markers only), and Sam and Nadia also holding them, are refused |
| pr1.03 | proof.playbook-publish-refused-when-legal-access-is-empty | fixed | Lena also holds every old marker |

### Round-2 findings, checked again
| round-2 finding | proof | status now | evidence |
|---|---|---|---|
| pr2.01 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Lease <tag> is published to Everyone then changed; Nadia, Omar, Nick and Dev open it and must see no Publish and no Publish Changes |

### Round-3 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.playbook-publish-owner-or-legal-admin-matrix | weak-expected | Nadia's, Omar's, Nick's and Dev's hand calls go to Vendor MSA <tag>, a draft they may not see, so a publish automation that refuses them on a may-see check could hide a wrong Legal Admin check for Nadia on the server; the stored part already reads Lease <tag> after each call, as if the calls were meant for it. Not blocking: Sam (old markers) and the Lease <tag> screen read already catch the realistic wrong builds | send those 4 calls on Lease <tag> as well; expected: refused, Lease <tag> still at version 1 with 1 version row | no |
| pr3.02 | proof.playbook-publish-refused-when-legal-access-is-empty | weak-expected | the setup does not say sharing is on, though Publish is drawn only while it is (no-publish-while-sharing-is-off); Sara's publish in the setup makes it true in practice | add "sharing is on" to the setup | no |

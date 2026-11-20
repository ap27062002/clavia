---
id: proof-review.feat.playbooks-publish.round-1
kind: proof-review
slice: feat.playbooks-publish
reviewed_by: proof-reviewer-s3
round: 1
status: done
---

# Proof review: feat.playbooks-publish, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 0 |
| findings, not blocking | 3 |

Rules checked: lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live (example ana-publishes-v2), obj-lb-playbook-version.r.the-author-is-the-platform-stamp (example ana-publishes-v2), lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes (example an-admin-publishes-anothers-playbook), lb-playbook-publish.r.the-typing-is-saved-first, obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook (publish part), journey.ben-edits-through-the-chat step 9.
`feature_proofs.py check --slice` is 0 on every P check. One draft row (publish-writes-the-next-version-with-the-author-stamp) reviewed in full; the 3 agreed rows still match their hash and were re-read against their rules.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-publish-writes-the-next-version-with-the-author-stamp | (1) a publish that snapshots v1 or the browser's copy instead of the stored clauses; (2) one that writes the author as a name in by_label or a member key; (3) one that leaves the playbook's version or published version at 1; (4) a Versions list or Playbooks list that lags and still shows v1 | v1 holds Cap at 12 months' fees and the stored draft holds Cap at 24 months' fees, so the rule's "snapshot of the stored clauses" can only give 24; this is the second publish, so "one more than the highest" gives 2 and key K-v2; U and H0 are read before; the list is read with no reload | no: the snapshot-holds-24 check catches (1), by_label = Unknown user, author = U and no member key catch (2), live at 2 catches (3), Versions top v2 and list v2 with no reload catch (4) | pass |
| proof.playbook-publish-owner-or-legal-admin-matrix | (as in the agreed review) a gate that lets any editor or any Legal Senior publish, reads any Admin level, a chat share Admin or an old marker; an owner-only server that refuses Lena | Sam (Legal Senior, chat share Admin, every old marker), Jay (Contributor) and Shay (Non-Legal Junior, share Admin) may edit Vendor MSA <tag> and are not owner; Nadia (Non-Legal Admin, old markers), Omar, Nick, Dev (old markers only) open Lease <tag>, live with a change waiting so Publish Changes would draw; 7 hand calls; Lena publishes NDA <tag> she does not own; the PM answer of 2026-11-20 gives a Non-Legal Admin no Legal-side power, so Nadia's refusal still follows | no: Sam, Dev or Nadia let in fails the screen, api or stored parts; an owner-only server fails Lena's publish | pass |
| proof.playbook-publish-owner-publishes-a-fast-typed-64-character-name | a publish that goes before the typed title is saved; a title box that drops a key in a burst; 2 version rows | the owner types N64 (64 characters) with no pause and presses Publish at once, so the save and the publish race; read after a reload | no: the after-reload name, the stored name and the exactly-1-version check catch each | pass |
| proof.playbook-publish-refused-when-legal-access-is-empty | a gate that falls back to coded ids or the old markers when legalAccess is empty or absent; a gate that stays shut after L0 is back | Lena holds Legal Admins and every old marker, Dev every old marker; NDA <tag> is live with a change waiting; legalAccess emptied (phase 1) then removed (phase 2), L0 written back; Lena reloads and must see Publish Changes again | no: a fallback lets Lena or Dev in and fails the screen, api and stored parts; a stuck gate fails the last screen part | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.playbook-publish-writes-the-next-version-with-the-author-stamp | wrong-answer | "updated_at equals the v2 row's created_at" asks an exact match; the rule says the last updated time is "the moment of the snapshot", and created_at is "when the version was written". A right build that reads the clock twice could miss by a millisecond. Not blocking: the hold-back rule (a playbook is changed when its last updated time is after its newest version's) needs them equal or updated_at not later, and one time for both is the plain build | say "updated_at is not after the v2 row's created_at, and is after the v1 row's created_at" or keep equality and note it | no |
| pr1.02 | proof.playbook-publish-writes-the-next-version-with-the-author-stamp | not-runnable | "exactly H0 + 1 history rows name K": the book says each publish writes one history row (decided, not built) but "where the row is stored is the developers' call", so the prover has no named store to count; the row will also fail today on this part alone. Book gap | name the store once the developers pick it; until then the prover reads it from the build's history doc | no |
| pr1.03 | proof.playbook-publish-writes-the-next-version-with-the-author-stamp | weak-expected | only v1 exists before the publish, so "one more than the highest" and "count + 1" give the same 2. Not blocking: no action in the book deletes a single version, so the two never differ | none needed now | no |

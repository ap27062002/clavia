---
id: proof-review.feat.playbooks-publish.round-1
kind: proof-review
slice: feat.playbooks-publish
reviewed_by: proof-reviewer-s3-1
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
| findings, not blocking | 2 |

Read: the 4 rows agree will agree (rowsR). 1 is draft and reviewed in full: proof.playbook-publish-owner-or-legal-admin-matrix, changed since it was agreed (Sara now publishes NDA <tag> first, and Lena presses Publish Changes with no audience or link-name change). The other 3 are agreed with a matching hash; the earlier reviews are in prd-work/proofs/agreed/feat.playbooks-publish-review.2026-11-20*.
Rules checked: the 3 rules `list --slice` gives (publish-writes-a-version-and-sets-it-live, the-owner-or-a-legal-admin-publishes, the-author-is-the-platform-stamp), plus a-legal-admin-does-everything-on-every-playbook, every-write-checks-the-editor (who can view and the link name stay the owner's while q.obj-lb-playbook-who-sets-the-audience is open) and each-publish-writes-one-history-row, which the matrix's H0 check touches. Example read: obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook.
PM answer 2026-11-20 (a Non-Legal Admin gets no Legal-side power) keeps Nadia's refusal right.
`feature_proofs.py check --slice` is 0 on every P check.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-publish-owner-or-legal-admin-matrix | (1) a gate that lets an editor (owner or chat Admin/Contributor) publish; (2) a gate that lets any Legal Senior, any Admin level, a share Admin or an old marker publish; (3) an owner-only server that refuses Lena; (4) a Legal Admin's publish that changes the audience or link name; (5) a gate that holds owner-or-Legal-Admin only on a first publish, and on Publish Changes of a live playbook checks may-edit, so any editor publishes changes | the eight cases are all there, with old markers on Sam, Nadia and Dev; Sam, Jay and Shay may edit Vendor MSA <tag> (never published) and are refused there; Sara publishes NDA <tag> as v1, changes its Term so there is something new to publish, and shares its chat with Jay as a Contributor (a Legal Junior, as Ben in the book's example) and Sam and Shay as Admins, so all three are editors of a live playbook who do not own it; before Lena's publish each is shown no Publish Changes and each hand call is refused, with NDA <tag> still live at v1, 1 version row, H0 history rows; then Lena, not the owner, publishes changes with A0 kept and H0 + 1 history rows holding her id | no: (5) now fails on Jay's, Sam's and Shay's headers, their 3 refused calls and the stored v1 / H0 check on NDA <tag>; (1) to (4) still fail as before | pass |
| proof.playbook-publish-owner-publishes-a-fast-typed-64-character-name | the title box drops a key in a fast burst; Publish goes out before the name is saved; 2 version rows | (agreed, hash matches) actor.lawyer in Legal Seniors types N64 without a pause and presses Publish at once; reload, Versions and the list read after | no | pass |
| proof.playbook-publish-refused-when-legal-access-is-empty | the publish gate falls back to coded ids or old markers when legalAccess is empty or absent; a gate stuck shut after L0 is back | (agreed) Lena holds Legal Admins plus every old marker, Dev every old marker; NDA <tag> is Sara's, live with changes; phase 1 empty, phase 2 absent; L0 written back and Lena must see Publish Changes again | no | pass |
| proof.playbook-publish-writes-the-next-version-with-the-author-stamp | version numbered wrong; snapshot of the old wording; author a name in by_label; no history row or one with a name | (agreed) v1 with Cap at 12 months' fees, then changed to 24 months; K, U and H0 read before; Versions and the list read with no reload | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.playbook-publish-owner-or-legal-admin-matrix | wrong-build-passes | the-owner-or-a-legal-admin-publishes holds for every publish, and its example x.an-admin-publishes-anothers-playbook has Ben, a chat Contributor, try "and then" after Priya's publish, so on a live playbook, and be refused. In the row, every editor who is not the owner (Sam, Jay, Shay) is refused only on Vendor MSA <tag>, which was never published. A publish automation that checks owner-or-Legal-Admin on a first publish (where the audience is set) and only may-edit on Publish Changes passes every row of this feature, and proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in (Cara refused on a draft) does not catch it either | in Sara's setup for NDA <tag>, also share its chat with Jay as a Contributor and Shay as an Admin (or share Lease <tag>'s chat with them); expected: before Lena's publish, Jay's and Shay's headers on NDA <tag> show no Publish Changes, their hand-sent publish calls on NDA <tag> are refused, and NDA <tag> is still at version 1 with 1 version row and H0 history rows — fixed after review: Jay (Contributor), Sam and Shay (chat Admins) are refused Publish Changes on the live NDA <tag> on screen, by hand call and in stored rows before Lena's publish, checked by proof-reviewer-fixcheck-2 | no |
| pr3.02 | proof.playbook-publish-owner-or-legal-admin-matrix | weak-expected | the refused calls' words are "words that say it was refused"; the book's t.not-owner still reads "Only the owner of this playbook can publish it." and marks the words owed. The row rightly does not quote them. Book gap | write-prd: give t.not-owner its new words | no |

## Fix check after the last round
Checked by proof-reviewer-fixcheck-2, a fresh reviewer who wrote no row, against `feature_proofs.py list --feature feat.playbooks-publish --slice slice.legal-request-side-and-level-access`. `check --slice` is 0 on every P check.

| finding | verdict | evidence |
|---|---|---|
| pr3.01 | fixed | the setup shares NDA <tag>'s chat (live at v1, Term changed after) with Jay as a Contributor and Sam and Shay as Admins; the expected has their headers and title menus show no Publish Changes, their 3 hand-sent publish calls refused, and NDA <tag> still live at v1 with 1 version row and H0 history rows after each, before Lena's publish. A build that checks only may-edit on Publish Changes fails it; a right build passes it; it matches the example x.an-admin-publishes-anothers-playbook (Ben, a Contributor and a Junior, refused after Priya's publish) and asserts nothing beyond the rule |
| pr3.02 | still open, not blocking | book gap: t.not-owner words still owed; the row rightly does not quote them |

No new blocking fault in this feature's rows.

---
id: proof-review.feat.playbooks-archive-and-delete.round-2
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: proof-reviewer-r2-4
round: 2
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 2

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams
(slice copy). `feature_proofs.py check --slice`: every P check 0. Rule read used: Archive and Delete, on the
row menu and the title menu, go to a Legal Admin alone; the owner gets Restore only.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 22 |
| proofs with a wrong build tried | 22 |
| rules and journey steps checked against their row | 32 |
| findings, blocking | 4 |
| findings, not blocking | 5 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-a-chat-named-in-the-address-gives-no-edit | the edit automation trusts the chat id in the body, so Dee's own chat (where she holds share Admin) lets her edit | Dee owns her own chat (share Admin there) and holds no role on Ana's; the hand call carries her chat id; Term C0 and chat_id P0 are read before | no: api refused and stored Term = C0, chat_id = P0 catch it | pass |
| proof.playbook-admin-gates-refuse-when-legal-access-is-empty | the new-owner check falls back to the old Legal app role or old Legal team when legalAccess is empty, while the caller gates read legalAccess strictly | phases 1 and 2 empty then remove legalAccess; Lena holds every old marker, so caller-gate fallbacks let her in and are caught; but the only new owner tried with an owner caller is Jay, who holds no old marker, so a new-owner fallback still refuses him | yes: Sara's pick of Jay is refused by a fallback build too (pr2.01) | fix |
| proof.playbook-admin-opens-a-restricted-playbooks-link | link page asks the old coded isLegalAdmin (Legal team id + one Admin role id) | Lena is only in Legal Admins, holds no old marker, named on neither chat nor shared_with | no: the coded check refuses her, and the row expects the page | pass |
| proof.playbook-archive-keeps-clauses-versions-link-and-audience | archive clears link name or audience, or drops chat_id, or the Admin is refused for not owning it | 12 clauses, 3 versions and S0 read before; Lena (Legal Admins only, not owner) archives; Cara (Contributor) and Ben (Commenter) reopen after | no: field-for-field stored compare and the screen reads of Cara and Ben catch it | pass |
| proof.playbook-archive-only-a-legal-admin-archives-matrix | gate lets any Admin level, a share Admin, the owner, or the old markers (union kept while old teams stay) in | eight refused people cover Legal Senior owner (Sara), Legal Senior non-owner with share Admin (Sam), Legal Junior (Jay), Non-Legal Admin (Nadia), Non-Legal Senior (Omar), Non-Legal Junior (Nick), share Admin on the Non-Legal side (Shay), old markers only (Dev); each is checked on both menus and by a hand call; Lena only in Legal Admins passes | no: each wrong build lets one named person in and the stored status and U0 catch it | pass |
| proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | the picker hides Non-Legal people while the automation takes any new owner; or the new-owner test reads the old markers | Sara (owner) picks Nadia, Omar, Nick, Shay and Dev on screen and sends hand calls naming Nadia, Shay and Dev; Jay, Lena, Sara pass; legalAccess filled | no with legalAccess filled; the empty case of this rule is still not forced (pr2.02, round-1 pr1.07) | fix |
| proof.playbook-change-owner-owner-or-legal-admin-matrix | gate lets any Legal side caller, a share Admin, a Non-Legal Admin or the old markers hand it over | seven refused callers (Sam, Jay, Nadia, Omar, Nick, Shay, Dev) name Lena, a valid new owner, so only the caller test can refuse; Sara and Lena (not owner of NDA) pass; H0 counted | no: owner and H0 compare catch each | pass |
| proof.playbook-chat-admin-and-link-roles-decide-who-edits | Gus's call takes the link's Contributor row over his own Commenter row | Gus's own row is Commenter, the link row is Contributor; the hand call edits Term to Thirty days | no: api refused and Term stays Two years | pass |
| proof.playbook-chat-commenter-edit-is-refused-by-the-server | the edit automation trusts the screen and lets any chat sharer write | Ben holds Commenter only; two hand calls (edit_clause, rename) with P0 and N0 read before | no: stored Term and name compare catch it | pass |
| proof.playbook-chat-commenter-reads-the-live-draft | panel reads the last version instead of the live draft | draft never published, 2 clauses, Sujal is a Commenter by link | no: the screen must show Term and Liability, not the no-clause words | pass |
| proof.playbook-chat-contributor-edits-commenter-reads | Commenter gets a composer or Rename; Contributor edit lost on reload | Cara Contributor, Ben Commenter, both Legal Juniors owning nothing; reloads after each write | no: screen and stored parts catch it | pass |
| proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | list filter drops chat sharers (the LB-766 caller bug) | never-published draft, Cal a Commenter and on no shared_with list | no: Cal's list row and open are both checked | pass |
| proof.playbook-delete-only-a-legal-admin-deletes-matrix | same as the archive matrix, for Delete; plus a refused call that answers deleted | same eight refused people on both menus and by hand calls; 2 clause and 1 version rows counted; Lena waits 15 s past the 6 s undo | no: row compare and counts catch it | pass |
| proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | copy gate lets a Non-Legal Admin, a share Admin or the old markers copy; Clone offered on a never-published draft | Lena, Sam (Legal Senior, not owner), Jay copy; Nadia, Omar, Nick, Shay, Dev refused on screen and by 5 hand calls; Draft NDA never published for Lena's Clone check; N0 per person | no: N0 counts and the menu reads catch it | pass |
| proof.playbook-duplicate-copies-a-fast-typed-64-character-name | title box saves per key and drops one; copy name built from a stale name | N64 typed with no pause, Jay copies, reload, stored names compared | no | pass |
| proof.playbook-list-row-menu-chat-contributor-edits | Edit with Chat shown to any chat sharer | Ben Contributor, Cal Commenter, Dee neither, draft never published | no | pass |
| proof.playbook-list-row-menu-owner-archive-restore | row menu keeps Archive or Delete for the owner (the old owner-or-Admin rule), or drops Restore for the owner | Ana owns the draft and is a Legal Senior; Lena only in Legal Admins archives from the row; Ana restores from the archived row | no: Ana's menu must have no Archive and no Delete, and Restore on the archived row | pass |
| proof.playbook-outsider-is-refused-the-same-link | the server read and the list let any Admin level (or the old markers) see every playbook, while the link page is fixed | Dee (Legal Junior), Nadia (Non-Legal Admin), Shay (share Admin elsewhere), Dev (old markers) open only the link page | yes: nothing reads their list or a direct read, so a server or list see-gate that lets Nadia or Dev in passes (pr2.03) | fix |
| proof.playbook-publish-owner-or-legal-admin-matrix | publish gate lets an editor or a non-owner Legal Senior, a share Admin, a Non-Legal Admin or the old markers publish | seven hand calls by Sam, Jay, Shay, Nadia, Omar, Nick, Dev on an unpublished draft with 0 versions; Lena publishes NDA she does not own | server: no; screen: yes, Nadia, Omar, Nick and Dev never open a playbook they can see, so a Publish button drawn for any Admin level or the old markers passes (pr2.09) | fix |
| proof.playbook-restore-owner-or-legal-admin-matrix | restore lets an editor (Sam, Shay via share Admin), a Legal Junior, a Non-Legal Admin or the old markers in; restore comes back Published | seven hand calls; Sara (owner) and Lena (not owner of NDA) pass; P0 holds version, link name, audience; Omar's reload checks the audience lost it | no | pass |
| proof.playbook-share-on-a-draft-gives-no-view-until-published | inviting someone to a draft gives them view at once | Omar (Non-Legal Senior) invited on a never-published draft; list and direct read checked before publish, list after | no | pass |
| proof.playbook-today-a-direct-read-returns-a-restricted-playbook | screens show Dee the Restricted playbook | Restricted to Ben only; Dee is a Legal Junior with no role; list, address and link page read for her | no for today's code; the row fails once the decided server see-gate is built (pr2.08) | pass |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | fixed | Lena now also holds the old Legal app role, old Legal team, old Teams-by-Roles Admin role and a workspace Admin role |
| pr1.02 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | still open | Sara now picks Jay on screen and by hand call, but Jay holds no old marker, so a new-owner fallback to them still refuses him (pr2.01) |
| pr1.03 | proof.playbook-admin-opens-a-restricted-playbooks-link | fixed | Lena placed in Legal Admins on the Teams page; Nadia, Shay and Dev added to the outsider row |
| pr1.04 | proof.playbook-archive-only-a-legal-admin-archives-matrix | fixed | Dev holds only the old markers and is refused on both menus and by hand call |
| pr1.05 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | hand calls naming Nadia, Shay and Dev, oracle has api |
| pr1.06 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | Dev picked on screen and by hand call |
| pr1.07 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | still open | same as pr1.02 (pr2.02) |
| pr1.08 | proof.playbook-change-owner-owner-or-legal-admin-matrix | fixed | Sam, a non-owner Legal Senior, refused |
| pr1.09 | proof.playbook-change-owner-owner-or-legal-admin-matrix | fixed | Dev refused |
| pr1.10 | proof.playbook-chat-commenter-reads-the-live-draft | still open, not blocking | Hk and Sujal still unplaced and real-looking (pr2.05) |
| pr1.11 | proof.playbook-delete-only-a-legal-admin-deletes-matrix | fixed | Dev refused |
| pr1.12 | proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | fixed | Dev refused |
| pr1.13 | proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | fixed | Sam (Legal Senior, not owner) duplicates |
| pr1.14 | proof.playbook-outsider-is-refused-the-same-link | fixed for the link page | Nadia, Shay and Dev added; the server and list side is new finding pr2.03 |
| pr1.15 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Sam refused |
| pr1.16 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Dev refused by hand call |
| pr1.17 | proof.playbook-restore-owner-or-legal-admin-matrix | fixed | Sam refused |
| pr1.18 | proof.playbook-restore-owner-or-legal-admin-matrix | fixed | Dev refused |

### Round-2 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | wrong-build-passes | round-1 pr1.02 still open: obj-lb-playbook.change-owner.r.who-may-be-the-new-owner is tried while legalAccess is empty only with Jay as the new owner (Sara, the owner, as caller), and Jay holds none of the old markers; Lena and Dev's hand calls name Lena but their callers are refused first. A new-owner check that falls back to the old Legal app role, old Legal team or a workspace Admin role when legalAccess is empty still refuses Jay, so it passes | in both phases also have Sara pick Lena (who holds every old marker) on screen and send a hand call naming Lena, or seed Jay with the same old markers as Lena; expected: refused, owner still Sara, owner-changed count unchanged | yes |
| pr2.02 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | missing-proof | round-1 pr1.07 still open: the empty-legalAccess case of this rule has no row that a fallback build fails (see pr2.01); this row itself is right with legalAccess filled | close with the pr2.01 change; nothing to change in this row | yes |
| pr2.03 | proof.playbook-outsider-is-refused-the-same-link | wrong-build-passes | obj-lb-playbook.r.who-may-see-a-playbook now lets in "a Legal Admin" and is checked "in the list, on its page, on its link page and to any direct call" on the server; this row reads only the link page. A list or server read that lets any Admin level (Nadia) or the old markers (Dev) see every playbook passes, and no other row of the feature has Nadia, Shay or Dev read a Restricted playbook directly | add: Nadia, Shay and Dev each open the Playbooks list (no Vendor MSA <tag> row), and, as each of them going round the screens, the test reads OBJ_lb_playbook directly for Vendor MSA <tag>'s key; api: returns nothing; oracle gains api | yes |
| pr2.04 | proof.playbook-admin-opens-a-restricted-playbooks-link | weak-expected | example obj-lb-playbook.x.an-admin-sees-a-restricted-playbook (Vendor MSA in the Legal Admin's list) is not read; Lena's list of others' drafts is covered by the publish matrix, so a coded list check is still caught | add: Lena's Playbooks list shows Vendor MSA <tag>; her direct read returns it | no |
| pr2.05 | proof.playbook-chat-commenter-reads-the-live-draft | weak-expected | round-1 pr1.10 still open: Hk and Sujal name no team, and use real-looking names | place each in a team, use made-up names | no |
| pr2.06 | proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | weak-expected | Ana and Cal name no team, and "Cal is not an Admin" is the old wording | place Ana and Cal in Legal Seniors or Legal Juniors; say "not a Legal Admin" | no |
| pr2.07 | proof.playbook-list-row-menu-chat-contributor-edits | weak-expected | Ana, Ben and Cal name no team; "not an Admin" is the old wording | place each in a team; say "not a Legal Admin" | no |
| pr2.08 | proof.playbook-today-a-direct-read-returns-a-restricted-playbook | weak-expected | book gap, not a row fault: this today row expects the server to return the Restricted playbook, which fails once the decided server see-gate is built; the today rule must be retired by write-back then | none in the row; write-back retires obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything when the server gate ships | no |
| pr2.09 | proof.playbook-publish-owner-or-legal-admin-matrix | wrong-build-passes | the rule says the Publish button is drawn for the owner and every Legal Admin "and for nobody else"; Nadia, Omar, Nick and Dev only open the list (the drafts are hidden from them), so no screen read shows them a playbook they may see. A screen that draws Publish or Publish Changes for any Admin level (Nadia) or for the old markers (Dev) passes, since the hand calls only test the server | add a playbook Sara publishes to Everyone and then changes (so Publish Changes would show); Nadia, Omar, Nick and Dev each open it and read its header; expected: no Publish and no Publish Changes for any of them | yes |

Book note outside the rows (not a finding): journey.ben-edits-through-the-chat step 13 still has Ana, the owner,
pick Archive, against obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives.

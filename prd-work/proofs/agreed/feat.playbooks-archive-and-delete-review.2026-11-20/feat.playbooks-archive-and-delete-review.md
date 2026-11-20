---
id: proof-review.feat.playbooks-archive-and-delete.round-3
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: proof-reviewer-r3-4
round: 3
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 3

## 1. Counts
| measure | count |
|---|---|
| proofs read | 23 |
| proofs with a wrong build tried | 23 |
| rules and journey steps checked against their row | 14 |
| findings, blocking | 0 |
| findings, not blocking | 5 |

The 14 rules the slice asks (feature_proofs.py list --slice) were each walked against their rows. `check --slice` is 0 on every P check.
The book's rule for the list row menu (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download) gives Archive and Delete to a Legal Admin alone and Restore to the owner and a Legal Admin; every row that reads a row menu agrees with it.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-a-chat-named-in-the-address-gives-no-edit | edit gate that takes the chat id from the address or the call body, so Dee (share Admin on her own chat) edits | Dee is a Legal Junior holding the share Admin on her own chat only, and her address and her call both name that chat | no: screen, api and stored Term and chat_id parts catch it | pass |
| proof.playbook-admin-gates-refuse-when-legal-access-is-empty | every admin gate, the copy gate and the new-owner check fall back to coded ids or the old markers when legalAccess is empty or absent | Lena holds Legal Admins plus every old marker, Dev every old marker; Vendor MSA <tag> live and Old NDA <tag> archived (by Lena while legalAccess is set); legalAccess emptied then removed; 10 hand calls plus Sara's 3 new-owner calls naming Jay, Lena and Dev | no: a fallback lets Lena act or take ownership, failing screen, api and stored parts | pass |
| proof.playbook-admin-opens-a-restricted-playbooks-link | a see-gate on coded ids, or on chat or shared_with only, so a Legal Admin not named is refused | Lena is in Legal Admins and on neither the chat nor shared_with of a Restricted playbook; list search, link page and a direct read | no: all three parts fail for that build | pass |
| proof.playbook-archive-keeps-clauses-versions-link-and-audience | archive that clears link name, audience, chat_id or a version, or rewrites the clauses; an owner-only archive gate | 12 clauses, 3 versions, Contributor and Commenter on the chat; Lena (Legal Admin, not owner) archives; every field compared to S0, C0, V0 | no: the field-by-field stored parts and Lena's archive catch them | pass |
| proof.playbook-archive-only-a-legal-admin-archives-matrix | owner keeps Archive; gate reads any Admin level, a share Admin, or the old markers; hide-only gate | Sara owner; Sam Legal Senior with share Admin and every old marker; Jay; Nadia Non-Legal Admin with old markers; Omar; Nick; Shay share Admin; Dev old markers only; playbook published to Everyone so every caller can see it; 8 hand calls; Lena archives | no: row and title menus and 8 hand calls catch each | pass |
| proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | picker refuses but the automation takes any new owner; new-owner check reads the Admin level, a share Admin or the old markers | Sara picks Nadia, Omar, Nick, Shay, Dev on screen and sends 3 hand calls naming Nadia, Shay, Dev; Jay, Lena, Sara are valid hand-overs | no: api and stored parts catch the open automation and each wrong reading | pass |
| proof.playbook-change-owner-owner-or-legal-admin-matrix | any Legal-side person or a non-owner Senior may hand over; gate on Admin level, share Admin or old markers; owner-only server refusing Lena | 7 non-owners incl. Sam (Legal Senior, share Admin, old markers) and Dev each tried on screen and by hand call on a playbook published to Everyone; Lena hands NDA <tag> she does not own | no | pass |
| proof.playbook-chat-admin-and-link-roles-decide-who-edits | the link's Contributor row overrides Gus's own Commenter row; share Admin counted as the Admin level | Eli share Admin, Fay by link (Contributor), Gus own row Commenter while the link row is Contributor; none in Legal Admins | no: Gus's api and Term stored parts catch it | pass |
| proof.playbook-chat-commenter-edit-is-refused-by-the-server | server lets a Commenter edit while only the screen hides fields | Ben is a Commenter on the chat; two hand calls, edit_clause and rename | no: stored Term and name parts | pass |
| proof.playbook-chat-commenter-reads-the-live-draft | Commenter panel reads the published version, empty for a never-published draft | Hana's draft never published, 2 clauses; Sol a Commenter by link | no: the panel must show Term and Liability | pass |
| proof.playbook-chat-contributor-edits-commenter-reads | Contributor denied a save or Rename; Commenter given fields or Publish | Cara Contributor and Ben Commenter, both Legal Juniors, on an unpublished draft; reload after each | no | pass |
| proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | list shows only owner and shared_with, so a chat sharer misses a draft | Cal is a Commenter on the chat and on no shared_with list, not a Legal Admin | no: the Shared with you row part catches it | pass |
| proof.playbook-delete-only-a-legal-admin-deletes-matrix | owner keeps Delete; Admin level, share Admin or old markers let in; hide-only gate; title-menu Delete never drawn, for Lena or for anyone | same 8 people and published playbook as the archive matrix; each of the 8 reads the row menu and the title menu; 8 hand calls; then Lena, who does not own Vendor MSA <tag>, opens its title menu and reads Delete (screen.playbook-artifact.delete) before deleting from the row menu | no: the 8 menus and hand calls catch the first three; Lena's title-menu read catches a build that drops it (pr3.02 fixed) | pass |
| proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | copy gate on Admin level, share Admin or old markers; Clone offered on a never-published draft; row menu items for the wrong people | Lena, Sam, Jay copy; Nadia, Omar, Nick, Shay, Dev refused by menu, chat gate and 5 hand calls on a playbook published to Everyone; Lena on Draft NDA <tag> gate | no | pass |
| proof.playbook-legal-admin-edits-anothers-draft-others-refused | (1) today's edit gate (owner and chat only), so Lena is refused; (2) any Admin level edits, so Nadia passes; (3) an old marker (old Legal app role, old Legal team, Teams-by-Roles Admin, workspace Admin) counts as Legal Admin; (4) the screen hides fields but the server writes; (5) the save shows but is lost on reload | Sara owns Draft MSA <tag>, never published, and Lena holds no role on its chat and is no editor, so only the Legal Admin rule lets her in; Nadia (Non-Legal Admin plus every old marker) and Dev (old markers only) may read Lease <tag> (published to Everyone) and hold no role on its chat, so only a wrong Admin or old-marker reading lets them edit; 2 hand-sent edit_clause calls; D0 and C0 read first | no: (1) fails Lena's screen and stored Sixty days; (2) and (3) fail Nadia's or Dev's screen, api and Term = C0 parts; (4) fails the api and stored parts; (5) fails the after-reload read | pass |
| proof.playbook-duplicate-copies-a-fast-typed-64-character-name | title drops a key of a fast burst; copy name trimmed or built from a stale name | Sara types N64 without a pause, publishes; Jay (Legal Junior) duplicates; read after reload | no | pass |
| proof.playbook-list-row-menu-chat-contributor-edits | Edit with Chat offered to a Commenter; a never-published draft listed to a non-editor | Ben Contributor, Cal Commenter, Dee neither, all Legal Juniors | no | pass |
| proof.playbook-list-row-menu-owner-archive-restore | owner offered Archive or Delete; Legal Admin denied them on another's row; owner denied Restore | Ana owns a never-published draft; Lena (Legal Admin) archives it from the row menu; Ana restores; menus read at each step against the rule's list | no: the full menu lists catch each | pass |
| proof.playbook-outsider-is-refused-the-same-link | see-gate lets any Legal-side person, any Admin level, a share Admin elsewhere, or the old markers read a Restricted playbook | Dee (Legal Junior), Nadia (Non-Legal Admin, old markers), Shay (share Admin on another chat), Dev (old markers only) each on the list, the link page and a direct read | no | pass |
| proof.playbook-publish-owner-or-legal-admin-matrix | as in the publish review: editor or Senior or Admin-level or old-marker publish; owner-only server | Sam, Jay, Shay may edit Vendor MSA <tag>; Nadia, Omar, Nick, Dev read Lease <tag> with a change waiting; 7 hand calls; Lena publishes NDA <tag> | no; the 4 Non-Legal hand calls go to an unseen draft (pr3.03, not blocking) | pass |
| proof.playbook-restore-owner-or-legal-admin-matrix | non-owner Senior or share Admin or Admin level or old markers restore; restore puts it back live; owner-only server refusing Lena | Sam (Legal Senior, share Admin, old markers) and Shay see the archived Vendor MSA <tag>; 7 hand calls; Sara restores hers, Lena restores NDA <tag> | no; Nadia's call goes to an archived playbook she cannot see (pr3.04, not blocking) | pass |
| proof.playbook-share-on-a-draft-gives-no-view-until-published | a share on a draft grants the read at once | Omar invited on a draft; list and a direct read before the publish, list after | no | pass |
| proof.playbook-today-a-direct-read-returns-a-restricted-playbook | a screen that leaks the Restricted playbook to Dee | Dee, Legal Junior, named nowhere; list, address, link page and a direct read | no for the screen parts; the api part pins today's open read (pr3.05, book gap) | pass |

## 3. Findings

### Round-1 findings, checked again
| round-1 finding | proof | status now | evidence |
|---|---|---|---|
| pr1.01 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | fixed | Lena holds every old marker |
| pr1.02 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | fixed | Sara's picks and hand calls name Lena, who holds every old marker, while legalAccess is empty |
| pr1.03 | proof.playbook-admin-opens-a-restricted-playbooks-link | fixed | Lena in Legal Admins; Nadia, Shay, Dev added to the outsider row |
| pr1.04 | proof.playbook-archive-only-a-legal-admin-archives-matrix | fixed | Dev (old markers only), Nadia and Sam (also old markers) refused |
| pr1.05 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | hand calls naming Nadia, Shay, Dev |
| pr1.06 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | Dev picked and named |
| pr1.07 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | the empty-legalAccess row now names Lena as new owner |
| pr1.08 | proof.playbook-change-owner-owner-or-legal-admin-matrix | fixed | Sam refused |
| pr1.09 | proof.playbook-change-owner-owner-or-legal-admin-matrix | fixed | Dev refused |
| pr1.10 | proof.playbook-chat-commenter-reads-the-live-draft | fixed | Hana in Legal Admins, Sol in Legal Juniors, made-up names |
| pr1.11 | proof.playbook-delete-only-a-legal-admin-deletes-matrix | fixed | Dev refused |
| pr1.12 | proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | fixed | Dev refused |
| pr1.13 | proof.playbook-duplicate-and-clone-only-on-the-legal-side-matrix | fixed | Sam duplicates |
| pr1.14 | proof.playbook-outsider-is-refused-the-same-link | fixed | list and direct reads added (pr2.03) |
| pr1.15 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Sam refused |
| pr1.16 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Dev refused |
| pr1.17 | proof.playbook-restore-owner-or-legal-admin-matrix | fixed | Sam refused |
| pr1.18 | proof.playbook-restore-owner-or-legal-admin-matrix | fixed | Dev refused |

### Round-2 findings, checked again
| round-2 finding | proof | status now | evidence |
|---|---|---|---|
| pr2.01 | proof.playbook-admin-gates-refuse-when-legal-access-is-empty | fixed | Sara picks and names Lena (every old marker) in both phases |
| pr2.02 | proof.playbook-change-owner-new-owner-must-be-on-the-legal-side | fixed | closed by pr2.01 |
| pr2.03 | proof.playbook-outsider-is-refused-the-same-link | fixed | Dee, Nadia, Shay, Dev read the list and OBJ_lb_playbook and its clauses directly |
| pr2.04 | proof.playbook-admin-opens-a-restricted-playbooks-link | fixed | Lena's searched list and her direct read return the row |
| pr2.05 | proof.playbook-chat-commenter-reads-the-live-draft | fixed | teams placed, made-up names |
| pr2.06 | proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | fixed | Ana and Cal placed, "not a Legal Admin" |
| pr2.07 | proof.playbook-list-row-menu-chat-contributor-edits | fixed | Ben, Cal, Dee placed, "not a Legal Admin" |
| pr2.08 | proof.playbook-today-a-direct-read-returns-a-restricted-playbook | still open, book gap, not blocking | carried as pr3.05; goes to write-back |
| pr2.09 | proof.playbook-publish-owner-or-legal-admin-matrix | fixed | Lease <tag> read by Nadia, Omar, Nick, Dev |

### Round-3 findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | none: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | missing-proof | the rule (decided, changed by this slice) says a Legal Admin may see, edit, publish, archive and delete every playbook and has each control drawn; its example obj-lb-playbook.x.an-admin-works-on-anothers-playbook has Priya change a clause on Ana's draft. No row of the feature has a Legal Admin edit a playbook she does not own and is no editor of, and no row has a Non-Legal Admin or an old-marker holder try an edit. The book says editing today checks the owner and the chat only, so today's build (Lena refused) and a build that lets any Admin level edit both pass every row | add a row: Ana (Legal Senior) owns a never-published draft whose chat Lena cannot open; Lena opens it from the list, changes a clause's Starting Position and reloads (screen and stored); then Nadia (Non-Legal Admin, old markers) and Dev (old markers only) each send LB \| playbook.edit edit_clause on a playbook published to Everyone by hand; expected: Lena's change saved after reload, both calls refused, clause unchanged — fixed after round 3: new row proof.playbook-legal-admin-edits-anothers-draft-others-refused: Lena edits Sara's never-published draft she does not own and whose chat she cannot open, saved after reload; Nadia and Dev are read only on screen and refused by hand call, Term unchanged, checked by proof-reviewer-fixcheck | no |
| pr3.02 | proof.playbook-delete-only-a-legal-admin-deletes-matrix | wrong-build-passes | obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes says a Legal Admin is shown Delete "on its list row and in its title menu"; the row reads Lena's row menu only, and no other row of the feature reads a Legal Admin's title menu for Delete (the old row proof.playbook-delete-legal-admin-sees-and-deletes that did proves the withdrawn owner-or-admin rule and is not in this feature's rows). A build that drops the title-menu Delete for everyone passes | before deleting, Lena opens Vendor MSA <tag> and its title menu; screen: it shows Delete (screen.playbook-artifact.delete), though she does not own it — fixed after round 3: Lena opens Vendor MSA <tag>'s title menu and Delete (screen.playbook-artifact.delete) must show before she deletes; the 8 refused people's title menus show none, checked by proof-reviewer-fixcheck | no |
| pr3.03 | proof.playbook-publish-owner-or-legal-admin-matrix | weak-expected | Nadia's, Omar's, Nick's and Dev's hand calls go to Vendor MSA <tag>, a draft they cannot see, so a may-see check in the publish automation could hide a wrong Legal Admin check for Nadia; Sam's call and the Lease <tag> screen read catch the realistic builds | also send those 4 calls on Lease <tag>; expected: refused, Lease <tag> still at version 1 | no |
| pr3.04 | proof.playbook-restore-owner-or-legal-admin-matrix | weak-expected | brother of pr3.03: Jay's, Nadia's, Omar's, Nick's and Dev's calls go to an archived playbook they cannot see; Sam (old markers, may see it) covers the old-marker build, but no Non-Legal Admin who can see it is tried | let Nadia's call also go to a playbook she can see in the archived state, or give Nadia a share role on Vendor MSA <tag>'s chat | no |
| pr3.05 | proof.playbook-today-a-direct-read-returns-a-restricted-playbook | weak-expected | book gap (pr2.08): the today rule expects the server to return a Restricted playbook, which a build of the decided server see-gate fails | write-back retires obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything when the server gate ships | no |

Book notes outside the rows (not findings): obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu (today) still says the owner is offered Archive in the title menu, against the decided only-a-legal-admin-archives; journey.ben-edits-through-the-chat step 9 still cites the old rule only-the-owner-publishes; round 2's note on journey.ben-edits-through-the-chat step 13 (Ana, the owner, picks Archive) stands. These go to write-prd.

## Fix check after round 3
Checked by proof-reviewer-fixcheck, a fresh reviewer who wrote no row and builds nothing (check 0 on P20 to P30 with `--slice`). Rows checked: proof.playbook-legal-admin-edits-anothers-draft-others-refused (new, for pr3.01) and proof.playbook-delete-only-a-legal-admin-deletes-matrix (pr3.02). pr3.01: fixed, verdict pass. pr3.02: fixed, verdict pass. No new fault.

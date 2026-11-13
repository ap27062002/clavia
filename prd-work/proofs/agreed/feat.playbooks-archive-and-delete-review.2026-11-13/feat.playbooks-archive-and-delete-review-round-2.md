---
id: proof-review.playbooks-archive-and-delete.round-2
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: proof-reviewer-lb637-r2
round: 2
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 2

Scope: the slice slice.lb-637-playbook-chat-editors (`feature_proofs.py list --slice`): 5 rules, 10 draft rows (3 new since round 1: proof.playbook-chat-admin-and-link-roles-decide-who-edits, proof.playbook-a-chat-named-in-the-address-gives-no-edit, proof.playbook-restore-and-import-check-the-editor). `check --slice` is 0 on P20 to P30. Round 1 is feat.playbooks-archive-and-delete-review-round-1.md (proof-reviewer-lb637).

## Round 1 findings, re-checked
| finding | was blocking | now |
|---|---|---|
| pr1.01 | yes | fixed: Ben's header and title menu are read; "Cara or Ben sees Publish" is in fail if |
| pr1.02 | yes | fixed: Ben posts Check the term, reloads, and a stored part reads the thread with Ben as author |
| pr1.03 | yes | fixed: proof.playbook-chat-admin-and-link-roles-decide-who-edits seeds Eli as chat Admin; his Liability change is read after a reload and in the stored row |
| pr1.04 | yes | fixed: the same row seeds Fay (link row only, Contributor, edits) and Gus (own row Commenter, link row Contributor, refused on screen and by the server) |
| pr1.05 | yes | fixed: proof.playbook-a-chat-named-in-the-address-gives-no-edit; Dee's own chat in the address and in the call body, refused, Term and chat_id unchanged |
| pr1.06 | yes | fixed: Cara also adds, deletes, renames a section and changes the description; the run part names an LB playbook.edit job for each and no direct store write |
| pr1.07 | yes | fixed: Dee calls rename, set_description, edit_clause, add_clause, remove_clauses and rename_section; proof.playbook-restore-and-import-check-the-editor covers restore and import for Dee (refused) and Cara (let in) |
| pr1.08 | yes | fixed: Ben finds Vendor MSA in his list, on its address and its link page; Dee's list shows NDA |
| pr1.09 | yes | fixed: Ben is a Commenter in the archive row and still sees Vendor MSA as Archived, read only |
| pr1.10 | no | fixed: a version 4 is published after the review starts; the Review must still show version 3 |
| pr1.11 | no | fixed: Ben's rename call is refused too |
| pr1.12 | no | still open, carried as pr2.06 |
| pr1.13 | no | still open, carried as pr2.07 |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 10 |
| proofs with a wrong build tried | 10 |
| rules and journey steps checked against their row | 14 |
| findings, blocking | 1 |
| findings, not blocking | 6 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-chat-contributor-edits-commenter-reads | (a) Publish shown to Ben; (b) Ben's comment refused or lost; (c) a Commenter given a composer; (d) a right build that shows Rename to Cara, an editor, as screen.playbook-artifact.rename decides | Vendor MSA is built with Build with AI, so chat_id is set the way a user sets it; Ana shares through Share with Cara as Contributor and Ben as Commenter; it is a draft with no version, so no one sees Versions; neither owns it, so only the chat role decides; Cara's change is read after a reload and in the stored row, Ben's comment after a reload and in the thread | no for (a) to (c): Ben's menu, the comment reload and the composer check catch them; for (d) the row itself is wrong: "Cara sees no Rename" fails a right build (pr2.01) | fix |
| proof.playbook-chat-admin-and-link-roles-decide-who-edits | (a) only Contributors let in, Admin refused; (b) the link row ignored; (c) the most generous of own row and link row taken, so Gus edits; (d) the least generous taken (any Commenter row refuses) | Eli holds Admin by his own row; Fay has no own row and gets Contributor only from the link; Gus's own row is Commenter while the link row is Contributor, so the rule "own row, else the link's row" makes him Commenter; Gus's server call goes round the screens; C0 read first | no for (a) to (c): Eli's reload, Fay's reload and Gus's refused call with Term unchanged catch them; yes for (d): no person has an own Contributor row while the link row is Commenter (pr2.03, not blocking) | pass |
| proof.playbook-a-chat-named-in-the-address-gives-no-edit | the edit check (screen or server) reads the chat id from the address or the call body, so Dee, Admin of her own chat, edits Vendor MSA; or the call rewrites chat_id to Dee's chat | Dee starts her own chat, so she is its owner and Admin; she holds no role on Ana's chat; Vendor MSA is published to the workspace, so she may see it and reach the page; her chat id is in the address and in the call body; P0 holds Ana's chat_id | no: the refused call, Term equal to C0 and chat_id equal to P0 catch it; the screen part also allows the no-access page where the rule says she reads it (pr2.04, not blocking) | pass |
| proof.playbook-chat-commenter-edit-is-refused-by-the-server | the server reads merged rights (app-wide role makes a Commenter read as a Contributor), so Ben's direct edit_clause or rename is let in | Ben holds only Commenter on the playbook's own chat and calls LB playbook.edit himself, going round the screens; P0 and N0 noted first | no: both refusals and the stored P0 and N0 catch it | pass |
| proof.playbook-archive-keeps-clauses-versions-link-and-audience | (a) archive writes the row back from a stale read and blanks chat_id or shared_with; (b) re-saves or stamps the clauses; (c) list lags on the page that made it; (d) archived hidden from a chat Commenter or Contributor; (e) the archive updates every playbook of the owner, not the one key | 12 clauses, 3 versions from 3 publishes, link name and workspace audience set through Publish, Cara Contributor and Ben Commenter through Share; S0, C0, V0 and U0 read field for field before; list read with no reload; Cara and Ben each read on their own laptop | no for (a) to (d): S0, C0, V0, the no-reload list and Cara's and Ben's reads catch them; yes for (e): only one playbook exists (pr2.02, not blocking) | pass |
| proof.playbook-archive-leaves-a-review-under-way-on-its-version | archive clears the contract's pinned version; the decide automation refuses a clause of an archived playbook; the Review reads the current published version instead of the pinned one | the review is pinned to version 3, then version 4 is published, so pinned and current differ; 4 of 12 decided before the archive (PV0, K0, R0), Indemnity decided after: 12 - 4 = 8 open before, 7 after | no: PV0, R0, "not version 4" and the fifth decide call catch each | pass |
| proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in | (a) the automation trusts the asker id in the body; (b) owner-only check; (c) some jobs skip the check; (d) publish lets a Contributor write audience or link name | Dee has no role and sends Ana's user id in each of 6 bodies, one per edit job; Cara holds Contributor on the playbook's own chat, so an owner-only check refuses her rename and add_clause; Cara's publish checks the owner-alone part; P0 and C0 read before, updated_at compared | no: each of Dee's refusals with P0 and C0 unchanged, Cara's two successes and the 0 version rows after her publish catch them | pass |
| proof.playbook-restore-and-import-check-the-editor | restore or import skips the role check, or stays owner-only as UAT's copies do today | Dee has no role and calls restore_version and import_from_eb directly; Cara, a Contributor, restores version 1 from Versions on screen and asks the agent for a clause, so the import runs as her; P0 and C0 (Term Ninety days) read before, so the restore visibly writes One year | no: Dee's refusals with P0 and C0 unchanged, Term back to One year after Cara's restore and the Data protection row catch them; the screen read of Term after the import is not forced by the setup (pr2.05, not blocking) | pass |
| proof.playbook-a-contributor-edit-goes-through-the-edit-automation | the browser still writes OBJ_lb_playbook or OBJ_lb_playbook_clause itself for one of the controls | Cara uses each control the rule names: clause edit, Add Clause, delete, section rename, description; Ana publishes with link name and audience; the network log runs for the whole row and each change is read stored and after a reload | no: the run part names one LB playbook.edit job per change and forbids any direct store write | pass |
| proof.playbook-today-a-direct-read-returns-a-restricted-playbook | (a) the screens hide Vendor MSA from everyone; (b) the server already refuses the direct read; (c) an Admin sees more than anyone else today | Vendor MSA is Restricted to Ben through Publish Playbook, NDA to the workspace; Dee is not Ben, not the owner, no chat role, not an Admin, so she fails the screens' test; Mia is an Admin named on neither; Ben reads the list, the address and the link page | no: Ben's three reads, Dee's NDA row, the api part and Mia's list catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.playbook-chat-contributor-edits-commenter-reads | wrong-answer | the screen part says "Cara sees no Publish, no Rename and no Versions in the title menu", but Cara is a Contributor, an editor; obj-lb-playbook.r.editors-are-the-owner-and-chat-openers lets her edit the name, and screen.playbook-artifact.rename is "Decided: for every editor"; a right build shows her Rename and fails the row (proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in even has her rename let in) | Cara's part: her title menu has Rename and no Publish (Versions is absent only because the draft has no version yet; say so or drop it); keep Ben's "no Publish, no Rename and no Versions"; fail if: Cara sees Publish, or Cara is not offered Rename | yes |
| pr2.02 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | wrong-build-passes | only one playbook exists, so an archive that updates every playbook of Ana passes | optional: Ana also owns the published NDA; expected: NDA is still Published in the list and its row is unchanged | no |
| pr2.03 | proof.playbook-chat-admin-and-link-roles-decide-who-edits | wrong-build-passes | no person has an own Contributor row while the link row is Commenter, so a build that refuses whenever any row says Commenter passes | optional: a second chat (or a later step) with the link at Commenter and a person invited as Contributor, who edits and keeps the change after a reload | no |
| pr2.04 | proof.playbook-a-chat-named-in-the-address-gives-no-edit | weak-expected | "reads only, or shows the no-access page": Dee may see the workspace-published Vendor MSA, and the rule says anyone else who may see it reads it; a build that blocks her passes (other rows, Ben in the direct-read row, catch a build that blocks every viewer) | optional: expect Vendor MSA read only with its 2 clauses shown, or say why the docked view beside another chat may block | no |
| pr2.05 | proof.playbook-restore-and-import-check-the-editor | weak-expected | the screen after the import expects Term with One year, but the import writes the agent's copy over every clause with the same key, and the setup never fixes what the agent's copy holds for Term | optional: read Term before the chat request, and after the import check only the Data protection clause on screen | no |
| pr2.06 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | weak-expected | carried from pr1.12: "Archiving… and is greyed" is a short state a prover may miss | name how the prover catches it (slow the network) or drop the part | no |
| pr2.07 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | missing-proof | carried from pr1.13: journey.ben-edits-through-the-chat step 12 (an editor's archive call refused) has no row; its rule is not one of this slice's | write it when the feature runs its proofs step without --slice | no |

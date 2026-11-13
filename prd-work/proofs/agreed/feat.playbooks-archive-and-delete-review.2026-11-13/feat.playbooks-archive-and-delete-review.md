---
id: proof-review.playbooks-archive-and-delete.round-3
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: proof-reviewer-lb637-r3
round: 3
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 3

Scope: the slice slice.lb-637-playbook-chat-editors (`feature_proofs.py list --slice`): 5 rules, 10 draft rows. `check --slice` is 0 on P20 to P30. Round 1 is feat.playbooks-archive-and-delete-review-round-1.md, round 2 is feat.playbooks-archive-and-delete-review-round-2.md (proof-reviewer-lb637-r2). Rows are judged against the book, not today's code.

## Round 2 findings, re-checked
| finding | was blocking | now |
|---|---|---|
| pr2.01 | yes | fixed: Cara's part now says her title menu offers Rename (screen.playbook-artifact.rename is for every editor) and no Publish; fail if names "Cara is not offered Rename"; Ben keeps no Publish, no Rename, no Versions; Versions is explained as shown only once there is a version |
| pr2.02 | no | still open, carried as pr3.01 |
| pr2.03 | no | still open, carried as pr3.02 |
| pr2.04 | no | still open, carried as pr3.03 |
| pr2.05 | no | still open, carried as pr3.04 |
| pr2.06 | no | still open, carried as pr3.05 |
| pr2.07 | no | still open, carried as pr3.06 |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 10 |
| proofs with a wrong build tried | 10 |
| rules and journey steps checked against their row | 14 |
| findings, blocking | 0 |
| findings, not blocking | 6 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-chat-contributor-edits-commenter-reads | (a) Publish shown to an editor or Ben; (b) Rename hidden from Cara (owner-only menu); (c) Ben's comment refused or lost on reload; (d) a Commenter given a composer or a typeable field; (e) Cara's change saved only in the browser | Vendor MSA is built with Build with AI, so chat_id is set the way a user sets it; Ana invites Cara as Contributor and Ben as Commenter through Share; neither owns it and it is a draft with no version, so only the chat role decides and Versions is absent for both by the rule's own screen; Cara's change is read after a reload and in the stored clause row, Ben's comment after a reload and in the stored thread with Ben as author | no: Cara's Rename and no-Publish check, Ben's menu, the reload reads and the stored rows catch (a) to (e) | pass |
| proof.playbook-chat-admin-and-link-roles-decide-who-edits | (a) Admin refused, only Contributor let in; (b) the link row ignored; (c) the most generous of own row and link row taken, so Gus edits; (d) the least generous taken | Eli holds Admin by his own row; Fay has no own row and Contributor only from the link; Gus's own row is Commenter while the link row is Contributor, so "own row, else the link's row" makes him Commenter; Gus's server call goes round the screens; C0 read first | no for (a) to (c): Eli's and Fay's reloads and stored rows, Gus's refused call with Term not Thirty days; yes for (d): nobody has an own Contributor row under a Commenter link (pr3.02, not blocking) | pass |
| proof.playbook-a-chat-named-in-the-address-gives-no-edit | the edit check reads the chat id from the address or the call body, so Dee, Admin of her own chat, edits; or the call rewrites chat_id to Dee's chat | Dee owns her own chat from New Chat, so she is Admin there and holds no role on Ana's; Vendor MSA is published to the workspace so she reaches it; her chat id is in the address and the call body; P0 holds Ana's chat_id, C0 the Term row | no: the refused call, Term equal to C0 and chat_id equal to P0 catch it; the screen part allows the no-access page too (pr3.03, not blocking) | pass |
| proof.playbook-chat-commenter-edit-is-refused-by-the-server | the server merges app-wide rights so a chat Commenter reads as an editor, and lets edit_clause or rename in | Ben holds only Commenter on the playbook's own chat (seeded through Share as in the first row) and calls LB playbook.edit himself, round the screens; P0 and N0 read first | no: both refusals and the stored P0 and N0 catch it | pass |
| proof.playbook-archive-keeps-clauses-versions-link-and-audience | (a) archive writes back a stale read and blanks chat_id or shared_with; (b) re-saves or stamps clauses or versions; (c) the list lags on the page that made it; (d) archived hidden from chat Contributor or Commenter; (e) every playbook of the owner archived | 12 clauses, 3 versions from 3 publishes, link name and workspace audience set through Publish, Cara and Ben shared through Share; S0, C0, V0, U0 read field for field before; list read with no reload; Cara and Ben read on their own laptops | no for (a) to (d); yes for (e): only one playbook exists (pr3.01, not blocking) | pass |
| proof.playbook-archive-leaves-a-review-under-way-on-its-version | archive clears the contract's pinned version; the decide automation refuses a clause of an archived playbook; the Review reads the current published version | review pinned to version 3, then version 4 published, so pinned and current differ; 4 of 12 decided before the archive (PV0, K0, R0), Indemnity after: 8 open before, 7 after | no: PV0, R0, "not version 4" and the fifth decide call catch each | pass |
| proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in | (a) the automation trusts the asker id in the body; (b) owner-only check; (c) some jobs skip the check; (d) publish lets a Contributor set audience or link name | Dee has no role and names Ana's user id in each of 6 bodies, one per edit job; Cara holds Contributor on the playbook's own chat, so an owner-only check refuses her rename and add_clause; Cara's publish tests the owner-alone part; P0 and C0 with updated_at read first | no: Dee's 6 refusals with P0 and C0 unchanged, Cara's 2 successes, and 0 version rows after her publish catch each | pass |
| proof.playbook-restore-and-import-check-the-editor | restore or import skips the role check, or stays owner-only | Dee has no role and calls restore_version and import_from_eb directly; Cara, a Contributor, restores version 1 on screen and asks the agent for a clause, so the import runs as her; C0 holds Term Ninety days, so the restore visibly writes One year | no: Dee's refusals with P0 and C0 unchanged, Term back to One year and the Data protection row catch them; the screen read of Term after the import is not fully forced (pr3.04, not blocking) | pass |
| proof.playbook-a-contributor-edit-goes-through-the-edit-automation | the browser still writes OBJ_lb_playbook or OBJ_lb_playbook_clause itself for one control, or for the publish | Cara uses each control the rule names: clause edit, Add Clause, delete, section rename, description; Ana publishes with link name and audience; the network log runs for the whole row and each change is read stored and after a reload | no: the run part names one LB playbook.edit job per change plus playbook.publish and forbids any direct store write | pass |
| proof.playbook-today-a-direct-read-returns-a-restricted-playbook | (a) screens hide Vendor MSA from everyone; (b) the server already refuses the direct read; (c) an Admin sees more today | Vendor MSA is Restricted to Ben through Publish Playbook, NDA to the workspace; Dee is not Ben, not the owner, no chat role, not an Admin; Mia is an Admin named on neither; Ben reads list, address and link page | no: Ben's three reads, Dee's NDA row, the api part and Mia's list catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | wrong-build-passes | carried from pr2.02: only one playbook exists, so an archive that updates every playbook of Ana passes | optional: Ana also owns the published NDA; expected: NDA still Published and its row unchanged | no |
| pr3.02 | proof.playbook-chat-admin-and-link-roles-decide-who-edits | wrong-build-passes | carried from pr2.03: no person has an own Contributor row under a Commenter link, so a build that refuses whenever any row says Commenter passes | optional: a person invited as Contributor while the link is Commenter, who edits and keeps the change after a reload | no |
| pr3.03 | proof.playbook-a-chat-named-in-the-address-gives-no-edit | weak-expected | carried from pr2.04: "reads only, or shows the no-access page", though the rule lets anyone who may see it read it; other rows catch a build that blocks every viewer | optional: expect read only with its 2 clauses shown | no |
| pr3.04 | proof.playbook-restore-and-import-check-the-editor | weak-expected | carried from pr2.05: the screen after the import expects Term with One year, but the setup never fixes what the agent's copy holds for Term | optional: read Term before the chat request; after the import check only Data protection on screen | no |
| pr3.05 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | weak-expected | carried from pr2.06: "Archiving… and is greyed" is a short state a prover may miss | name how the prover catches it (slow the network) or drop the part | no |
| pr3.06 | proof.playbook-archive-keeps-clauses-versions-link-and-audience | missing-proof | carried from pr2.07: journey.ben-edits-through-the-chat step 12 (an editor's archive call refused) has no row; its rule is not one of this slice's | write it when the feature runs its proofs step without --slice | no |

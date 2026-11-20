---
id: proof-review.feat.chat-canvas.round-3
kind: proof-review
slice: feat.chat-canvas
reviewed_by: proof-reviewer-r3-2026-11-20
round: 3
status: done
---

# Proof review: feat.chat-canvas, round 3

Scope: slice.legal-request-side-and-level-access. `list --slice` names 1 rule, canvas.r.the-frame-never-checks-what-it-points-at, with a row; `check --slice` is 0 on P20 to P30. `agree --slice` asks the 3 proof.canvas-* rows rounds 1 and 2 named (one also proves the ripple obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook); all 3 are reviewed. Read with dec.2026-11-19.side-and-level-roles-given-by-six-teams: a legal admin is the Legal access role and the Admin level role; a Non-Legal Admin is not one, and a share role is never a side or a level.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | the card click checks the playbook first and refuses or toasts; the not-found answer drawn as a failed read; the panel draws a copy cached from the earlier open; the delete clears the handle or closes the canvas | Ana closes the canvas and keeps the conversation open with no reload while Mia deletes Card check <tag>; the test waits until a run-time read finds 0 OBJ_lb_playbook rows with K1, so the record is gone, not archived, before the click; the canvas is read every 500 ms for 10 s and the handle read at open.artifact.props.entityId | no: "This playbook no longer exists." at every reading, the K1 handle check and the fail if words (could not be loaded, blocked page, clause, closed) catch each | pass |
| proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | the canvas opens only once the read answers; a failed read says "no longer exists"; a failed read retries for ever and keeps saying Opening; the canvas closes on the failure | the playbook reads are held in Ana's browser, so the read is still running at each 250 ms reading for 3 s; then they fail as a lost connection, read every 500 ms for 10 s | no | pass |
| proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | the frame checks access and refuses to open; the admin flag reads the Admin level alone, the old markers or the workspace Admin role, or a share role Admin; a half-moved flag reads the side from the old markers and the level from the new Admin level role | Private NDA <tag> is Mia's unpublished draft shared with no one, so only Mia and Legal Admins may see it; Ana (Legal Senior), Nadia (Non-Legal Admin, no old marker), Dev (Legal Junior with every old marker), Tara (share role Admin on another chat) and now Omar (Non-Legal Admin with every old marker, so the half-moved flag takes him for a Legal Admin) each type its address; Mia is the control | no: the five blocked pages read for 10 s, the canvas staying open and the name and Term clause never shown catch each | pass |
| proof.canvas-a-deleted-playbooks-address-opens-and-says-it-is-gone | the canvas checks the record first and closes, or the list's hidden set is kept in storage and sends Ana to the list | Ana deletes it on the list, then types the address, which is a full page load, so the list hides nothing and the canvas opens on a handle with no record (journey step 26) | no: no canvas, a close within 10 s, a blank, a raw key or not found are fail-ifs | pass (from the whole-feature round 3 review, prd-work/proofs/feat.chat-canvas-review.md, by proof-reviewer-chat-canvas-r3-2026-11-20; this row came from main after this slice review ran) |
| states: screen.canvas normal | the frame draws nothing for a person who may see | Mia's read of Private NDA <tag> draws the playbook and its Term clause | no | pass |
| states: screen.canvas empty | n/a hides a frame that opens empty | the frame opens only with a handle; a handle with nothing behind it is the deleted-item state; an empty sheet is the playbook editor's (feat.chat-canvas.scope.playbook-contents) | no | pass |
| states: screen.canvas error | a failed read shown as not-found or a blank | the held-read row fails the read and reads "could not be loaded" with the connection words | no | pass |
| states: screen.canvas deleted-item | a deleted playbook closes the canvas | the deleted-playbook row deletes it under a kept conversation and reads for 10 s | no | pass |
| states: screen.canvas long-content | n/a hides a cut text box | the frame draws no text box of its own; the name and clauses inside are the playbook editor's (feat.chat-canvas.scope.playbook-contents) | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pc3.01 | proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | weak-expected | carried from pc1.02 and pc2.02: Mia is both owner and Legal Admin, so her control shows the owner path, not the Legal Admin reach; only a control here, since who may see is part-2-playbooks' rule | if kept, make the control a second Legal Admin who is not the owner | no |
| pc3.02 | proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | weak-expected | carried from pc1.03 and pc2.03: the handle part is labelled `run:` but reads the browser's canvas store, not an automation run | keep the part; wording only | no |

## 4. Round 2 findings, re-checked
- pc2.01 fixed: Omar (Non-Legal Admin, holding the old Legal app role, the old Legal team, the old Teams by Roles Admin role and the workspace Admin role) types the address and must get the blocked page at every reading for 10 s, never the name or the Term clause.
- pc2.02 still open, not blocking: pc3.01.
- pc2.03 still open, not blocking: pc3.02.

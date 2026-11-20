---
id: proof-review.feat.chat-canvas.round-2
kind: proof-review
slice: feat.chat-canvas
reviewed_by: proof-reviewer-repo-canvas-r2-2026-11-20
round: 2
status: done
---

# Proof review: feat.chat-canvas, round 2

Scope: slice.legal-request-side-and-level-access. `agree --slice` asks these 3 rows, all proving canvas.r.the-frame-never-checks-what-it-points-at (one also the ripple obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook). Round 1 listed the same 3.

Earlier findings: pc1.01 fixed (Dev holds every old marker, the workspace Admin role included; Tara holds the share role Admin on another chat; Ana, Mia and Nadia hold none); pc1.02 still open, not blocking (Mia is both owner and Legal Admin, so the control shows the owner path only; who may see is part-2-playbooks' rule); pc1.03 still open, not blocking (the handle part is labelled `run:` but reads the browser's canvas store; runnable, wording only).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | (1) the card click checks the playbook first and refuses or toasts; (2) the not-found answer is drawn as a failed read; (3) the panel draws a copy cached from the earlier open; (4) the delete clears the handle or closes the canvas | Ana closes the canvas and keeps the conversation open with no reload while Mia deletes Card check <tag>; the test waits until a run-time read finds 0 OBJ_lb_playbook rows with K1, so the record is gone, not archived, before the click; the canvas is read every 500 ms for 10 s and the handle read at open.artifact.props.entityId | no: "This playbook no longer exists." at every reading, the K1 handle check, and the fail if words (could not be loaded, blocked page, clause, closed) catch each | pass |
| proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | (1) the canvas opens only once the read answers; (2) a failed read says "no longer exists"; (3) a failed read retries for ever and keeps saying Opening; (4) the canvas closes on the failure | the playbook reads are held in Ana's browser, so the read is still running at each 250 ms reading for 3 s; then they fail as a lost connection, so the failed-read branch runs, read every 500 ms for 10 s | no: "Opening the playbook…" while held, then "This playbook could not be loaded." with the connection words and the canvas still open catch each | pass |
| proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | (1) the frame checks access and refuses to open; (2) the viewer's admin flag reads the Admin level alone; (3) it reads the old markers or the workspace Admin role; (4) it treats a share role Admin as an admin; (5) a half-moved flag reads the side from the old Legal team or old Legal app role and the level from the new Admin level role | Private NDA <tag> is Mia's unpublished draft shared with no one, so by obj-lb-playbook.c.may-see only Mia and Legal Admins may see it; Ana (Legal Senior), Nadia (Non-Legal Admin, no old marker), Dev (Legal Junior with every old marker and the workspace Admin role) and Tara (share role Admin on another chat) each type its address; Mia is the control | (1) to (4) no: the four blocked pages, the canvas staying open and the name and Term clause never shown catch them. (5) yes: Nadia holds no old marker and Dev holds the Legal access role, so nobody holds the Non-Legal access role and the Admin level role with the old Legal team or old Legal app role; a flag that takes the side from the old markers and the level from the new role draws the playbook for such a person and the row passes (pc2.01) | fix |

States rows of screen.canvas: normal, error and deleted-item name rows that reach them; the empty and long-content n/a reasons are real (the frame opens only with a handle; it draws no text box of its own, the contents are feat.chat-canvas.scope.playbook-contents). The frame has no picker of a linked record, so step 19b asks no row.

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pc2.01 | proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | missing-person | brother of pc1.01: dec.2026-11-19.side-and-level-roles-given-by-six-teams keeps the old Legal team and app role until retired (point 7), so a person moved to Non-Legal Admins can still hold them. No person holds the Admin level role with the old markers and the Non-Legal access role, so a viewer whose admin flag reads the side from the old markers and the level from the new role passes | add Omar (actor.requester, in the Non-Legal Admins team, who as old data also holds the old Legal app role, the old Legal team, the old Teams by Roles Admin role and the workspace Admin role), not on Private NDA <tag>'s chat or shared_with; expected: typing the address he gets the blocked page at every reading for 10 s and never sees the name or the Term clause | yes |
| pc2.02 | proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | weak-expected | carried from pc1.02: Mia is both owner and Legal Admin, so her control shows the owner path, not the Legal Admin reach; only a control here | if kept, make the control a second Legal Admin who is not the owner | no |
| pc2.03 | proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | weak-expected | carried from pc1.03: the handle part is labelled `run:` but reads the browser's canvas store, not an automation run | keep the part; wording only | no |

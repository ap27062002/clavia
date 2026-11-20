---
id: proof-review.feat.chat-canvas.round-1
kind: proof-review
slice: feat.chat-canvas
reviewed_by: proof-reviewer-repo-canvas-r1-2026-11-20
round: 1
status: done
---

# Proof review: feat.chat-canvas, round 1

Scope: slice.legal-request-side-and-level-access. `agree --slice` asks these 3 rows, all proving canvas.r.the-frame-never-checks-what-it-points-at (one also the ripple obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook).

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
| proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | (1) the card click checks the playbook first and refuses or toasts; (2) the panel treats the not-found answer as a failed read and says "could not be loaded"; (3) the panel draws a copy cached from when the canvas was open during the build; (4) the delete clears the handle or closes the canvas | Ana's conversation stays open with no reload while Mia, a Legal Admin, deletes Card check <tag>; the test waits until a run-time read finds 0 OBJ_lb_playbook rows with K1, so the record is truly gone (not archived) before the click, a minute later as in the example; the canvas is read every 500 ms for 10 s and the handle read from open.artifact.props.entityId, the store path canvas.f.id names | no: "This playbook no longer exists." at every reading, the handle check and the fail if words (could not be loaded, blocked page, any clause, closed) catch each | pass |
| proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | (1) the canvas opens only once the read answers; (2) a failed read says "no longer exists"; (3) a failed read retries for ever and keeps saying Opening; (4) the canvas closes on the failure | the test holds the canvas's playbook reads in Ana's browser, so the read is still running at each 250 ms reading for 3 s; then the held reads fail as a lost connection, so the failed-read branch runs, and the panel is read every 500 ms for 10 s | no: "Opening the playbook…" while held, then "This playbook could not be loaded." with the connection words and the canvas still open catch each | pass |
| proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | (1) the frame checks access and refuses to open; (2) the viewer's admin flag reads the Admin level alone, so a Non-Legal Admin sees it; (3) the viewer's admin flag still reads the old markers (old Teams by Roles Admin role, old Legal team, the share role Admin id in today's isLegalAdmin / isLegalUser), or treats a share role Admin as an Admin | Private NDA <tag> is Mia's draft, shared with no one and its chat named to nobody else, so by obj-lb-playbook.c.may-see only Mia and Legal Admins may see it; Ana (Legal Senior) and Nadia (Non-Legal Admin) each type its address; Mia is the control | (1), (2) no: Ana's and Nadia's blocked pages and the canvas staying open catch them. (3) yes: no person holds only the old markers or a share role Admin without the Legal access + Admin roles, and Ana and Nadia are not said to hold no old marker, so a viewer that still reads them passes (pc1.01) | fix |

States rows of screen.canvas: normal and error and deleted-item name rows that reach them; the empty and long-content n/a reasons are real (the frame opens only with a handle; the frame draws no text box of its own, the playbook's contents are feat.chat-canvas.scope.playbook-contents).

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pc1.01 | proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | missing-person | the canvas rule's "a record this person may not see" is decided by the viewer's admin flag, which dec.2026-11-19.side-and-level-roles-given-by-six-teams moves to the Legal access + Admin level roles, never the old markers and never a share role. Nobody holds the old markers (old Legal app role, old Legal team 6ae6e719…, old Teams by Roles Admin role) or a share role Admin on a chat without the new roles, so a viewer that still reads them draws the playbook for them and passes | add Dev, a Legal Junior who also holds the old Legal app role, the old Legal team and the old Teams by Roles Admin role, and Shay, a Legal Junior given the share role Admin on another chat from its Share dialog, neither on Private NDA <tag>'s chat or shared_with; expected: each typing the address gets the blocked page, and neither sees the name or the Term clause; say Ana and Nadia hold none of the old markers | yes |
| pc1.02 | proof.canvas-a-playbook-the-person-may-not-see-draws-the-blocked-page | weak-expected | Mia is both the owner and the Legal Admin, so her seeing the playbook shows the owner path, not the Legal Admin reach; it is only a control here, since who may see is part-2-playbooks' rule | if the control is kept, make it a second Legal Admin who is not the owner, so the control also shows the Admin reach | no |
| pc1.03 | proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | weak-expected | the handle part is labelled `run:` but reads the browser's canvas store, not an automation run | keep the part; a JavaScript read of the page is runnable. Wording only | no |

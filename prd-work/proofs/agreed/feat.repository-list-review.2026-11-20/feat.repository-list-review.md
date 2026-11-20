---
id: proof-review.feat.repository-list.round-3
kind: proof-review
slice: feat.repository-list
reviewed_by: proof-reviewer-r3-2026-11-20
round: 3
status: done
---

# Proof review: feat.repository-list, round 3

Scope: slice.legal-request-side-and-level-access. `list --slice` names 2 rules (share.r.invite-adds-viewers, share.r.only-the-owner-and-legal-admin-share), each with a row, and `check --slice` is 0 on P20 to P30. `agree --slice` asks the 5 rows rounds 1 and 2 named; the failed-remove and deleted-meanwhile rows were listed too, so all 7 proof.repository-share-* rows are reviewed. Read with dec.2026-11-19.side-and-level-roles-given-by-six-teams: a gate reads the Legal access side role and the level role, never a team id, a role name, the old markers or a share role; a Non-Legal Admin gets no Legal-side power, so no Repository. A Legal Admin sees every document (legal-repository-document.r.viewer-and-editor), so she already has access and is not offered in Invite people.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-share-invite-adds-a-viewer-and-sets-restricted | Invite people lists anyone holding the Admin level role, the old Legal team, the old Legal app role, a share role Admin, or the workspace Admin role (66f6619e… / 69d62dc6…); Invite leaves General access on Everyone; a person with access is offered again | Ana picks Everyone before Invite, so the set-Restricted branch runs; Sam (Non-Legal Admin, no old marker) shows the Admin-level build; Omar (Non-Legal Admin) now holds every old marker, the workspace Admin role included, so any old-marker picker offers him; Shay holds the share role Admin on a chat; Raj, holding no old marker, must be offered, so a picker reading only old markers fails; Raj and Ana are typed again after Invite; Raj and Ben reload | no: Sam's, Omar's and Shay's empty lists, General access Restricted, the stored generalAccess and sharedWith, the second search and the two reloaded lists catch each | pass |
| proof.repository-share-invite-with-no-one-picked-adds-nobody | Invite with no chip closes the step silently; the × does not drop Raj; an empty or null entry is written into sharedWith | Raj is picked and his chip's × pressed, so the step holds 0 people when Invite is pressed; the document starts Restricted with sharedWith empty | no: "Please select at least one user", "People with access (1)" after Back and the stored check for no blank or null entry | pass |
| proof.repository-share-only-the-owner-and-a-legal-admin-are-offered-share | the gate reads the Admin level alone, the Legal side alone, "not Junior", the old markers or the workspace Admin role, or a share role Admin; the server trusts role values in the call; a half-moved gate reads the side from the old markers and the level from the new Admin level role | Sam (Non-Legal Admin) and Omar (Non-Legal Admin with every old marker) each send both changes, so the Admin-level and the half-moved gate show at the server and on the rail; Raj (Legal Junior) and Lee (Legal Senior, not the owner) are Viewers; Dev holds every old marker on the Legal Junior side; Tara holds a share role Admin; every call carries Ana's id and the Admin level role; S0 is read before; Meera, holding only the two new roles and neither owner nor Viewer, is the Legal Admin reach | no: the menus, the two rails, the 12 refusals and the stored S0 catch each | pass |
| proof.repository-share-a-legal-admin-sets-everyone-and-removes-a-viewer | Everyone rewrites sharedWith; Remove access waits for Restricted; Meera refused as not the owner; Everyone opens the document to every signed-in person or every Admin level holder; an Everyone read that takes the old markers for "a Legal user" | Raj is the one Viewer (S0); Meera holds only the Legal Admins team's two roles; Ben, Dev and Tara (on no list) reload while it is Everyone; Sam's and now Omar's list read and D1 read are sent while it is Everyone, Omar holding every old marker; Raj is removed while still Everyone, then Restricted is set and all four reload; walked: Raj, Ben, Dev and Tara see it while Everyone, none after Restricted, Sam and Omar never | no: the stored sharedWith and generalAccess after each step, the four reloaded lists and the four api reads catch each | pass |
| proof.repository-share-a-failed-remove-puts-the-viewer-back | the dialog drops Raj and never puts him back, puts him back with no message, or the write still lands | the next Share write is blocked in Ana's browser, so it fails; the dialog is read every 100 ms up to 10 s, so the drop and the return are both seen; S0 is read before and Raj reloads after | no | pass |
| proof.repository-share-an-invite-on-a-document-deleted-meanwhile-is-refused | the Invite on a gone document makes a new row holding Raj, is refused with a generic error, or the page stops drawing | Meera deletes it and lets the message go while Ana's dialog stays open with no reload, so the Invite reaches a gone document; a run-time query counts rows by the tagged name | no | pass |
| proof.repository-share-dialog-long-name-and-many-viewers-at-two-widths | the title or a Viewer button cut in a fixed-width cell at 390 px only; the list grows past the dialog and pushes Copy Link out | a 110-character name and 8 Viewers with 60-character names, so 9 rows, more than fit; measured in the browser at 1280 px and 390 px | no | pass |
| states: screen.repository-share-dialog normal | the dialog opens with the Owner row missing | rows 1, 3 and 4 open it and read People with access | no | pass |
| states: screen.repository-share-dialog empty | an empty invite step adds nobody silently | row 2 presses Invite with 0 chips, and row 4 reads the list after Remove access | no | pass |
| states: screen.repository-share-dialog error | a failed write shown as done | row 5 fails the write and reads "Something went wrong" with Raj back | no | pass |
| states: screen.repository-share-dialog deleted-item | the dialog takes an Invite on a gone document | row 6 deletes the document under an open dialog | no | pass |
| states: screen.repository-share-dialog long-content | names fitting their boxes at one width | row 7: names longer than their boxes, more rows than fit, 2 widths in px | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | screen.repository-share-dialog (states) | missing-state | carried from pr1.06 and pr2.04: the Invite people picker has no saved-link row (a Viewer since moved to the Non-Legal side, or a deleted user), because the book does not say what People with access shows for them; recorded for a person as F-2026-11-20-612804 | none here; the row follows the PM answer on legal-repository-document.share | no |

## 4. Round 2 findings, re-checked
- pr2.01 fixed: Omar now holds the workspace Admin role with the other old markers in the invite row, and is offered no one.
- pr2.02 fixed: Omar (Non-Legal Admin with every old marker) is added to the Share row; his rail shows no Repository and his 2 changes are refused (12 refusals).
- pr2.03 fixed: Omar's list read and D1 read are sent while it is Everyone and must return nothing; his rail shows no Repository.
- pr2.04 still open, not blocking: pr3.01 (F-2026-11-20-612804).

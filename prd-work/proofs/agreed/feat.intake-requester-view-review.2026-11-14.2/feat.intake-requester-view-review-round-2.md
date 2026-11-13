---
id: proof-review.feat.intake-requester-view.round-2
kind: proof-review
slice: feat.intake-requester-view
reviewed_by: proof-reviewer-fresh-lb629-r2
round: 2
status: done
---

# Proof review: feat.intake-requester-view, round 2

Read with `--slice prd-work/slices/slice.lb-629-company-name`. Five rows are P24 stale (the rule gained a last sentence about Settings › General), and one row is new: proof.settings-general-shows-no-company-name. Round 1 (feat.intake-requester-view-review-round-1.md) was read and its findings re-checked. Facts given for this review: the app keeps no query cache across page loads; General's field labels in app/src/clavia/settings/GeneralPage.tsx are Email domain, Legal mailbox, Time zone and Working days, which match feat.settings-intake.scope.workspace-and-members ("email domain, mailbox, timezone and working days").

Round 1 findings: pr1.01 fixed (the failing open is now read until 5 s pass with no new settings read after the last 500, and for at least 15 s, with a fail if for every reading after the last 500). pr1.02 fixed in part: a 700 px width was added for Ana and Roger, but 700 px is not the worst width of the band, see pr2.01. pr1.03 (not blocking) is still open and stays not blocking.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 1 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.requester-view-names-northwind-and-no-other | the header keeps Northwind Ltd from the first open until the second read answers; a name box with a tight max width that draws Nort… while the text holds the whole name; a build with Lumen Legal written into the screen | the row is set by hand to Northwind Ltd, read every 25 ms for 3 s at 1280 px, then set to Contoso Holdings and opened again in the same browser and session; the rule walked: the row holds Northwind Ltd, so the quill and Northwind Ltd; then Contoso Holdings, and with no query cache across page loads a right build never shows Northwind Ltd on the second open; widths are measured at 1280 px and 375 px | no: Northwind Ltd on the second open, a cut name, and Lumen Legal anywhere are each in the fail if | pass |
| proof.requester-view-shows-the-quill-alone-with-no-company | a header that draws null, undefined, an empty box or the kept Northwind Ltd when the name is empty, missing or there is no row; a Company name not set banner | Roger first sees Northwind Ltd so a kept name has something to keep; open A holds empty text, open B no value, open C an empty list from the settings read; the rule walked: no name or no row, so the quill alone, RQ-1052 and Signed in as Roger at 1280 px (wider than 640 px, so the bar shows him) | no: every reading of A, B and C is judged, and the fail if names each of these | pass |
| proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | (round 1's pr1.01) a read that retries 1 s, 2 s, 4 s and 8 s apart and, when the retries end, shows Lumen Legal, the kept Northwind Ltd or a Could not load toast | every settings read in Roger's browser answers HTTP 500; the row now reads until 5 s have passed with no new settings read after the last 500 and for at least 15 s, so it reads past the last retry, which is when the rule's "its read has failed" is reached | no: any word beside the quill or any error line after the last 500 is in the fail if | pass |
| proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | a build that draws Loading, a spinner or the kept Northwind Ltd beside the quill until the read answers; a build that waits for the settings read before drawing the request | the settings read is held until 2 s after RQ-1052 shows (or 10 s); the rule walked: not answered, so the quill alone beside RQ-1052 and Signed in as Roger; once let through, Northwind Ltd within 3 s | no: at least 3 readings while held, any word or spinner fails, and a page waiting on the held read fails at 10 s | pass |
| proof.requester-view-ends-a-long-company-name-in-an-ellipsis | a name that will not shrink below half the window (flex-shrink 0, max-width 50vw): beside it sit the quill, Signed in as Ana and Exit requester view, about 330 to 350 px with gaps; the header overflows only below about twice that, so at 700 px (name 350 px) everything fits, but at 641 to about 690 px Signed in as or Exit is pushed past the edge | the 120-character name is longer than the bar at every width; the header is measured at 1280 px, 700 px and 375 px; the clause binds Signed in as at every width wider than 640 px, and a name sized as a share of the window gets worse as the window narrows, so the worst width is 641 px, which is not read | yes: at 1280 px and 700 px everything fits and at 375 px Signed in as is not drawn, so the overflow between 641 px and about 690 px is never seen | fix |
| proof.settings-general-shows-no-company-name | a General page that brings back a Company or Workspace name field (editable, read-only or disabled), or shows the company as plain text, a subtitle or a fifth field under another label (Organisation), or the old seed names (Lumen Legal, Lumen Analytics Ltd) | the row holds Northwind Ltd on the tenant before Mia opens General, so any build that shows the company from the row must draw Northwind Ltd, and any build that shows a seed name draws a Lumen name; the rule walked: General has no Workspace name and no Company field, and the book lists its fields as email domain, mailbox, timezone and working days, so exactly those four; read every 25 ms for 5 s | no: any Company or Workspace name label, a fifth field, or Northwind Ltd, Lumen Legal or Lumen Analytics Ltd in the page text fails | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.requester-view-ends-a-long-company-name-in-an-ellipsis | wrong-build-passes | round 1's pr1.02 is fixed only in part: the added width is 700 px, but the band where Signed in as shows starts at 641 px, and a name sized as a share of the window (flex-shrink 0 with max-width 50vw) overflows only below about twice the width of the other header items (about 660 to 700 px), so it fits at 700 px and pushes Signed in as Ana or Exit requester view past the window's edge at 641 px, and passes | measure at 641 px (the narrowest width where the bar shows the signed-in person) in place of, or as well as, 700 px, in Ana's view and in Roger's, with the same parts and fail if as 700 px today | yes |
| pr2.02 | proof.settings-general-shows-no-company-name | not-runnable | the action names no screen. id for its screen: parts (it says "opens Settings and presses General (Settings › General)"), because the book has no screens page for part-9-settings; the path is concrete in the app, so a prover can still run it | write a finding for write-prd to add the Settings › General screen id, and name it in the action when it exists | no |
| pr2.03 | proof.settings-general-shows-no-company-name | weak-expected | wording: the setup says Mia is signed in and Roger opened the requester view "in this browser's session", then Mia uses "the same browser"; who is signed in where is unclear (with no query cache across page loads, the carry-over matters little, since the row's Northwind Ltd catches any shown company); also "no other ... read-only line" could be read to fail each field's hint line (People with this domain can ask legal.) | say Mia opens the requester view herself (Open Requester View on RQ-1052), then goes to Settings › General inside the app with no page load; say the hint under each field is part of that field | no |
| pr1.03 | proof.requester-view-names-northwind-and-no-other | missing-person | carried from round 1: no row opens the view as actor.stakeholder; the read is the same for every signed-in person, so the risk is small | optionally add a stakeholder on RQ-1052 who opens the same link and sees the quill and Northwind Ltd | no |

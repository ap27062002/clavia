---
id: proof-review.intake-requester-view.round-1
kind: proof-review
slice: feat.intake-requester-view
reviewed_by: proof-reviewer-lb629-r1
round: 1
status: done
---

# Proof review: feat.intake-requester-view, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

The feature has one rule that needs a row, legal-request.r.the-requester-view-names-the-company, and these 6 rows prove it. No journey step runs it. `check` is 0 on every P check but P26, which blocks 1: target.intake-acknowledge has no row (pr1.02).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.requester-view-names-northwind-and-no-other | the view keeps the company in the browser's storage from the first open; it shows Lumen Legal or a workspace name until the read answers; the name shows and then goes | the company is written by hand (the requester may not save it, and the save is proven in feat.settings-app); the second open comes after the company is changed to Contoso Holdings, in the same browser and storage; readings every 25 ms from the address | no: "any reading of the second open shows Northwind Ltd", "Lumen Legal is anywhere" and "the name shows and then goes" catch each | pass |
| proof.requester-view-shows-the-quill-alone-with-no-company | a blank name shows a fallback (Lumen Legal, Company, null, undefined) or an empty box; a missing row keeps the name from the first open | open A holds empty text, open B holds no value, open C answers the read with no row; the first open showed Northwind Ltd, so a kept name shows | no: each of A, B and C must show the quill alone with no box and no Northwind Ltd | pass |
| proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | a failed read shows an error line or keeps the earlier name; a retry after the failure brings a name back; the failure stops the page | every read of the settings row answers 500 for the failing open, and the test reads until 5 s after the last 500 and at least 15 s | no: error words, Northwind Ltd and a page stuck on Loading each fail it | pass |
| proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | the page waits for the settings read before it draws the request; it shows the kept name or a spinner while the read runs | the read is held until 2 s after RQ-1052 shows (or 10 s), so the request draws with the read unanswered; at least 3 readings while held | no: "the page waits for the held read before it draws RQ-1052" and the words beside the quill while held catch each | pass |
| proof.requester-view-ends-a-long-company-name-in-an-ellipsis | the name wraps to a second line, pushes Exit requester view or Signed in as off the window, or the stored text is cut | a 120-character name; Ana's preview and Roger's own view at 1280, 700, 641 and 375 px, 641 being the narrowest width that shows Signed in as | no: one line, an ellipsis where the name is wider than its box, Exit and Signed in as whole, all 120 characters in the page and no sideways scroll | pass |
| proof.settings-general-shows-the-one-company-name | General keeps a read-only Workspace name; the request page, the Intake list or the rail shows a company name of its own (Lumen Legal written into the screen) | the name is saved on screen by a legal admin with a <tag>; General is read every 25 ms for 5 s; only General and the requester view are read | the Workspace name build no; the build that shows a company of its own on another screen yes: the row passes through the Intake list, screen.request-form, screen.request-page and the rail, but reads none of them | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.settings-general-shows-the-one-company-name | weak-expected | the rule says no other screen shows a company name of its own, but the row reads only General and the requester view, so a build that writes Lumen Legal or a workspace name onto the request page, the Intake list or the rail passes | read the whole text of each screen the row already passes through (the Intake list, screen.request-form, screen.request-page, the rail and its account menu); fail if any holds Lumen Legal, Lumen Analytics Ltd, Workspace name, or a company name other than Northwind Ltd <tag> | yes |
| pr1.02 | none: target.intake-acknowledge | missing-proof | the feature page names target.intake-acknowledge under its targets and no row proves it (P26 blocks 1); outside the 6 rows asked for, but `agree` refuses the feature until it has a row | the proof writer adds a row whose proves names target.intake-acknowledge and that measures the target's number and unit, or write-prd takes the target off the feature page | yes |
| pr1.03 | proof.requester-view-names-northwind-and-no-other | wrong-answer | at 375 px the row asks Contoso Holdings to show whole with no ellipsis, but the rule does not set the name box's width, so a right build with a narrower box that ends Contoso Holdings in an ellipsis fails; the ellipsis row already proves the long case | at 375 px accept the name whole, or ended in an ellipsis on one line with all its characters in the page; keep "whole" at 1280 px | no |
| pr1.04 | proof.requester-view-names-northwind-and-no-other | weak-expected | wording: rows 1 to 5 write C0 back "when it ends" with no "even when the row fails", unlike the settings rows | add "even when the row fails" to the 5 requester-view rows | no |

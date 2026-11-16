---
id: proof-review.intake-requester-view.round-2
kind: proof-review
slice: feat.intake-requester-view
reviewed_by: proof-reviewer-lb629-r2
round: 2
status: done
---

# Proof review: feat.intake-requester-view, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

This review covers only the 6 rows that prove legal-request.r.the-requester-view-names-the-company, the rule slice.lb-629-settings-general changes. No journey step runs it. `check --slice prd-work/slices/slice.lb-629-settings-general` is 0 on every P check (P20 to P30).

Round 1 re-checked (feat.intake-requester-view-review-round-1.md): pr1.01 is fixed (the row now reads the whole text of the Intake list, screen.request-form, screen.request-page and the rail with its menu); pr1.03 is fixed (at 375 px the name may end in an ellipsis on one line); pr1.04 is fixed (every row writes C0 back even when it fails). pr1.02 is out of this slice-scoped review (pr2.01).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.requester-view-names-northwind-and-no-other | the view keeps the company in browser storage from the first open; it shows Lumen Legal or a workspace name until the read answers; the name shows and then goes | the company is written by hand (the requester may not save it); the second open comes after it is changed to Contoso Holdings, in the same browser and storage; readings every 25 ms from the address | no: "any reading of the second open shows Northwind Ltd", "Lumen Legal is anywhere" and "the name shows and then goes" catch each | pass |
| proof.requester-view-shows-the-quill-alone-with-no-company | a blank or missing name shows a fallback (Lumen Legal, Company, null, undefined) or an empty box; a missing row keeps the name from the first open | open A empty text, open B no value, open C a read with no row; the first open showed Northwind Ltd in the same storage, so a kept name shows | no: each of A, B and C must show the quill alone with no box and no Northwind Ltd | pass |
| proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | a failed read shows an error line or keeps the earlier name; a retry brings a name back; the failure stops the page | every settings read answers 500 on the failing open; the test reads until 5 s after the last 500 and at least 15 s | no: error words, Northwind Ltd and a page stuck on Loading each fail it | pass |
| proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | the page waits for the settings read before it draws the request; it shows the kept name or a spinner while the read runs | the read is held until 2 s after RQ-1052 shows (or 10 s), so the request draws with the read unanswered; at least 3 readings while held | no: "the page waits for the held read before it draws RQ-1052" and any word beside the quill while held catch each | pass |
| proof.requester-view-ends-a-long-company-name-in-an-ellipsis | the name wraps, pushes Exit requester view or Signed in as off the window, or the stored text is cut | a 120-character name (counted); Ana's preview and Roger's own view at 1280, 700, 641 and 375 px, 641 being the narrowest width that shows Signed in as | no: one line, an ellipsis where wider than its box, Exit and Signed in as whole, all 120 characters in the page, no sideways scroll | pass |
| proof.settings-general-shows-the-one-company-name | General keeps a read-only Workspace name; the request page, the Intake list, the request form or the rail shows a company name of its own | the name is saved on screen by a legal admin with a <tag>; General is read every 25 ms for 5 s; the whole text of each screen the row passes through is read | no: "a Workspace name field shows, even read-only", "a second field on General shows a company name" and "the Intake list, the request form, the request page or the rail shows a company or workspace name of its own" catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | none: target.intake-acknowledge | missing-proof | carried from pr1.02: the feature names target.intake-acknowledge and no row proves it; P26 counts it for the whole feature, but it is outside slice.lb-629-settings-general and `check --slice` is 0, so this slice-scoped review does not block on it | the next proofs step for the whole feature adds a row for the target, or write-prd takes it off the feature page | no |

---
id: proof-review.intake-requester-view.round-3
kind: proof-review
slice: feat.intake-requester-view
reviewed_by: proof-reviewer-lb629-r3
round: 3
status: done
---

# Proof review: feat.intake-requester-view, round 3

Scope: slice prd-work/slices/slice.lb-629-company-name, the 5 draft rows that prove legal-request.r.the-requester-view-names-the-company. Read: the rule and its example legal-request.x.the-requester-view-names-northwind (from `feature_proofs.py list --slice`), the screens page rows for screen.requester-portal, screen.requester-portal.signed-in-as and screen.requester-portal.exit, the states table rows for screen.requester-portal, the slice's cases.md (feat.intake-requester-view.k.settings-read-fails, legal-intake-settings.k.company-unset-on-an-environment, feat.intake-requester-view.k.long-company-name), and rounds 1 and 2. `feature_proofs.py check --slice` is 0 on every P check. Fact used: the app keeps no query cache across page loads, so each open of the link reads the settings row fresh.

Round 2 findings, re-checked:
- pr2.01 (a short name drawn cut passes): fixed. Row 1 now measures at 1280 px and 375 px that the name's drawn width is not less than its full width, with no ellipsis, for Northwind Ltd and Contoso Holdings.
- pr2.02 (error words beside the request on a failed read): fixed. Row 3 reads the page's whole text for error words and fails on any error line, banner or toast about the settings read.
- pr2.03 (a "not set" warning elsewhere): fixed. Row 2 reads the whole text of opens A, B and C for a fallback name or a warning about the company.
- pr2.04 (no end when the page waits for the read): fixed. Row 4 lets the read through at 10 s and fails if RQ-1052 has not shown by then.
- pr2.05 (no stakeholder open, not blocking): still open, still not blocking; carried as pr3.02.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.requester-view-names-northwind-and-no-other | (a) Northwind Ltd written into the screen; (b) the last name kept in browser storage; (c) the name with extra words (Northwind Ltd · Legal); (d) a name box with a tight max width that draws Nort…; (e) Lumen Legal as a fallback while the read runs | the row is Northwind Ltd on the first open and Contoso Holdings on the second, in the same browser and session with storage kept, so a written-in or kept name shows on the second open; each open is read every 25 ms for 3 s; walking the rule: the row holds a name, so the quill and that name show; at 375 px Roger's bar holds the quill, a 16-character name and Signed in as Roger (no Exit for a requester), about 310 px, so a right build draws both short names whole | no: (a) and (b) fail "any reading of the second open shows Northwind Ltd"; (c) fails "exactly"; (d) fails the drawn-width measure at both widths; (e) fails "Lumen Legal is anywhere on the page" | pass |
| proof.requester-view-shows-the-quill-alone-with-no-company | (a) null or undefined drawn for a column with no value; (b) an empty span with padding or an outline drawn for empty text; (c) Northwind Ltd kept from the priming open; (d) a "Company name not set" banner away from the quill; (e) a workspace name as a fallback when no row comes back | a priming open shows Northwind Ltd first, so a kept name is possible; open A sets empty text, open B clears the column to no value, open C answers the settings read with an empty list while the stored row still holds Northwind Ltd, so each "holds no name" case of the rule is forced on its own open; walking the rule: no name, so the quill alone | no: (a) and (e) fail "any word beside the quill"; (b) fails "an empty box or outline"; (c) fails "any reading of open A, B or C shows Northwind Ltd"; (d) fails the whole-text warning check | pass |
| proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | (a) Northwind Ltd kept from the priming open; (b) an error toast on the failed read; (c) a build that retries the settings read 3 times (1 s, 2 s, 4 s apart) and, once the last retry fails at about 7 s, shows Lumen Legal or the kept Northwind Ltd, or a "Could not load settings" toast | every read of the settings row answers HTTP 500 after a priming open that showed Northwind Ltd; but the page is read only for 3 s from the address being opened, so with retries the build's read is still running when the test stops, and the rule's "its read has failed" is never reached inside the readings: the row forces "not answered", not "failed" | (a), (b) no when they act on the first 500. (c) yes: every reading in the first 3 s shows the quill alone and no error, and the fallback or toast comes after the last reading | fix |
| proof.requester-view-shows-the-quill-alone-while-the-settings-read-runs | (a) a page that waits for the settings read before it draws; (b) a spinner, skeleton or Loading beside the quill; (c) Northwind Ltd kept from the priming open while the read is held; (d) a build that times its read out at 1 s and shows Lumen Legal; (e) the name shown on answer and then dropped | the read is held unanswered until 2 s after RQ-1052 shows (about 80 readings while held), or until 10 s if RQ-1052 never shows, so "its read has not answered" is forced; the priming open makes a kept name possible; walking the rule: not answered, so the quill alone, then Northwind Ltd within 3 s after it answers | no: (a) fails "RQ-1052 has not shown 10 s after the address is opened"; (b), (c), (d) fail "any reading while the read is held shows a word beside the quill" or "no reading holds Lumen Legal"; (e) fails "it stays at every later reading" | pass |
| proof.requester-view-ends-a-long-company-name-in-an-ellipsis | (a) the name cut in script to 40 characters plus an ellipsis; (b) the name hidden below 400 px; (c) Exit requester view wrapped under the name at 375 px; (d) the ellipsis only in Ana's preview; (e) the full name only in a title attribute while the page text is cut | the name is 120 characters; at 375 px it is far wider than any box beside the quill, so the ellipsis is forced; Ana reaches the view by pressing Open Requester View and presses Exit requester view at 375 px; Roger opens his own link at 375 px, so both headers are measured; walking the rule: too long for the bar, so one line with an ellipsis, Signed in as and Exit stay in view | no: (a) and (e) fail "its text in the page is all 120 characters in order"; (b) fails "sits beside the quill on one line"; (c) fails "pushes ... Exit requester view ... under the name"; (d) fails Roger's view at 375 px | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.requester-view-shows-the-quill-alone-when-the-settings-read-fails | wrong-build-passes | the failing open is read only for 3 s; a build that retries a failed read (1 s, 2 s, 4 s apart) has not failed by then, so the row tests the not-answered state a second time and never the failed state; a build that shows Lumen Legal, a kept Northwind Ltd or an error toast when the retries end (about 7 s) passes | read the failing open until the test has seen no new read of the legal_intake_settings row for 5 s after the last 500 it answered, and for at least 15 s, judging every reading in that span; fail if: at any reading after the last 500, anything shows beside the quill or any error line, banner or toast about the settings read shows | yes |
| pr3.02 | proof.requester-view-names-northwind-and-no-other | missing-person | carried from pr2.05: no row opens the view as actor.stakeholder, though every requester's and stakeholder's browser reads the row; the read is the same for every signed-in person, so the risk is small | optionally add a stakeholder on RQ-1052 who opens the same link and sees the quill and Northwind Ltd | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-14-535054: the failed-read row reads only 3 s, so a build that retries and shows a fallback or an error toast after its last retry passes | round 3 is the last round; the row writer did not get a round to fix it, so it goes to the person with the fix written in the finding |

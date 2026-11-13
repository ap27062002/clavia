---
id: proof-review.every-version-editable.round-18
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-18
round: 18
status: done
---

# Proof review: feat.every-version-editable, round 18

Scope: the six Word-sync-pause rows only (dec.2026-11-11.word-sync-pause-shows-instructions). Judged against
legal-document/reconnect-editor.md (seven rules, examples), legal-document/open-in-editor.md
(r.word-sync-signs-in-through-one-workspace-connection, r.an-expired-sign-in-pauses-every-session,
x.one-expired-sign-in-pauses-every-document, q.legal-document-open-in-editor-re-read-while-open), the decision, and the
screen rows screen.request-page.reconnect-editor and screen.request-page.word-paused-band. Book only; nothing was run.
No other row was re-read.

Round 17 findings, re-checked:
- r17.01 (Mia never presses the other controls): fixed. Mia now presses every popup control but Close and Check again,
  and every band control but What to do, and C1 is read after. A renamed 'Fix sync' that opens the new-connection popup
  now fails. A residue for controls elsewhere on the page is r18.07, not blocking.
- r17.02 (one generic popup for every role): fixed. Mia's row bans a 'ask a legal admin' step, Ben's bans a 'renew in
  Connections' step, and both fail on the same steps. The generic popup now fails both rows.
- r17.03 (no second document pauses mid-visit): the row was changed, but the new setup cannot be reached on a right
  build, and the change dropped the round-17 check that a closed popup stays closed on a read with nothing new.
  Still blocking, as r18.01 and r18.02.
- r17.04 (pause order equals version order): partly fixed. v3 now pauses before v1, so ascending version order fails,
  but with two versions the pause order now equals newest-version-first. Still blocking, as r18.03.
- r17.05 (the word 'Connect' matches 'Connections'): fixed. Whole words, and an Open Connections link is allowed.
- r17.06 (a reason that is only 'not blank'): not fixed. Still not blocking, r18.04.
- r17.07 (Ben does not close the popup): fixed. The row now says Ben closes it, and the row is agreed.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 11 |
| findings, blocking | 3 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.one-expired-sign-in-pauses-word-on-rq-1750-and-rq-1760 | (a) sync through each person's own Microsoft sign-in: no, the run part needs one connection id on every step and nothing pauses on a valid personal sign-in; (b) a connection per request: no, the setup notes none is stored and both requests must pause; (c) only the session that met the expiry pauses: no, all three must be paused; (d) pause stored as a clash or a failed sync: no, run part and fail if; (e) every version marked paused, opened or not: no, NDA v2 and MSA v1 must hold none; (f) band only on a request opened since the expiry: no, RQ-1760 is not opened before Mia; (g) Word-side lines dropped at the pause: no, stored file check | no | pass |
| proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | (a) a renamed 'Fix sync' in the popup or band that opens the new-connection popup: no, Mia presses it and the fail if catches it (r17.01 fixed); (b) one generic popup for every role: no, 'no step telling her to ask' (r17.02 fixed); (c) a popup that opens only on page load: cannot be tried, the MSA's untouched open v1 pauses at the same sync as the NDA on a right build, so the setup state "the MSA's v1 holds no paused session yet" is not reached (r18.01); (d) a popup that reopens by itself on every read of the documents while anything is paused, forgetting it was closed: passes, the only read after the first Close comes after the MSA pauses, where one opening is expected, and no read happens in the 30 seconds (r18.02); (e) What to do does nothing: no; (f) Check again closing the popup while v1 is still paused: no; (g) band lost on reload: no; (h) a renewing control placed elsewhere on the page with a harmless label: passes, only labels are read there (r18.07, not blocking) | yes, (d); and (c) cannot run | fix |
| proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | (a) popup shown to the requester: no, Priya must see none in 30 seconds; (b) What to do drawn for Priya: no; (c) no band for Priya: no, she must see 'v1: Word sync paused'; (d) Ben told to renew in Connections: no; (e) one generic popup for all roles: no, the 'same steps as Mia's' fail if (r17.02 fixed); (f) a visit that clears the pause: no, stored | no | pass (wording note r18.06) |
| proof.check-again-catches-up-the-nda-then-the-msa | (a) only the first paused document caught up: no, MSA v2 must read 'Catch up M2' and hold no pause; (b) both documents at once: no, run part; (c) versions taken by ascending version number: no, v3 paused first and must go first (r17.04 part fixed); (d) versions taken newest version first (the order a document list shows): passes, v3 then v1 is both newest-first and pause order (r18.03); (e) Check again or Close pressable while it runs: no, 250 ms readings; (f) popup stays open or a band stays: no; (g) rows not read again: no, RQ-1750 reopened from the Intake list | yes, (d) | fix (also r18.05, not blocking) |
| proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read | (a) Check again closes the popup once any version caught up: no; (b) NDA's catch-up rolled back when the MSA fails: no, v1 reads 'Catch up v1', no band, no pause stored; (c) stop at the first failing document: no, either order the NDA must be caught up; (d) MSA band dropped but pause kept, or the reverse: no; (e) result lost on the next open: no; (f) a raw error code as the reason: passes, 'not blank' only (r18.04, wording) | no | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | (a) Word-side items replayed first, then Clavia-side: no, run part 'A first', 'B second', Term edit; (b) Clavia side first: no; (c) catch-up landing on v3: no, R3 and no thread on v3; (d) band cleared in store but not on screen: no, screen check; (e) catch-up writing the request's fields: no, Q0; (f) popup over Ben's Comment: fixed, he closes it (r17.07) | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r18.01 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | not-runnable | the setup needs the NDA's v1 paused while the MSA's v1, open in Word but untouched, "holds no paused session yet". The book says the opposite: open-in-editor.r.an-expired-sign-in-pauses-every-session pauses "every open Word session of every document", and x.one-expired-sign-in-pauses-every-document pauses the MSA "though nobody touched" it, at the next Word sync (which runs every 5 minutes, per q.legal-document-open-in-editor-re-read-while-open). On a right build both pause at the same sync, so the setup state is never reached and the mid-visit second pause never happens. Also, the row treats a tab switch as "the page's next read of the documents", which no book page says (the re-read question is still open) | get the "next read finds another document paused" case without staggered pauses: Mia opens RQ-1750 before the tester revokes the token (no popup, no band), the tester revokes it, and the test waits until the next sync has paused the NDA's v1 and the MSA's v1; then the page reads the documents again by a read the book names (a reload is "opened", so it does not count; if no other read is in the book, write a question for the PM first). Expected: the popup opens by itself once, with both bands. Keep the label, press and C0 parts as they are | yes |
| r18.02 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | wrong-build-passes | the round-17 row switched tabs with nothing new paused, which caught a popup that reopens on every read. The new row's only read after the first Close comes after the MSA pauses, where one opening is expected, and nothing reads the documents in the 30 seconds after the second Close. A build that reopens the popup on every read while any document is paused, forgetting it was closed, passes. The rule says "once closed it stays closed for those documents for the rest of that visit" | after the first Close (before any new pause) and again after the second Close, Mia goes to the Overview tab and back to Documents (or whatever read the book names, see r18.01); expected: the popup stays closed both times; fail if it opens by itself on a read that finds no newly paused document | yes |
| r18.03 | proof.check-again-catches-up-the-nda-then-the-msa | seeded-wrong | with two paused versions, any pause order equals either version order or reverse version order. v3 paused before v1 now beats ascending order but equals newest-first, so a build that takes a document's versions newest first passes. The rule says "oldest pause first" | pause three NDA versions in an order that is neither ascending nor descending: open v2 in Word too, Ana types into v2 first, waits until v2 is paused, then v3, waits until v3 is paused, then v1; expected: inside the NDA's catch-up the order is v2, v3, v1, the stored pause times; fail if it is v1, v2, v3 or v3, v2, v1 | yes |
| r18.04 | proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read | weak-expected | still open from r17.06: "a reason that is not blank" accepts a raw code, an id or a stack line, but the rule asks for the reason for each document | add to the fail if: the MSA's reason is a raw code, an id or a stack line rather than words a person can read (for example that its Word file cannot be found) | no |
| r18.05 | proof.check-again-catches-up-the-nda-then-the-msa | wrong-answer | the fail if says "the documents are taken in another order", and the title says the NDA then the MSA, but the rule says only "one after another" and names no document order. A right build that takes the MSA first fails the row | drop "the documents are taken in another order" from the fail if and "then the MSA" from the claim, or ask the PM for a document order and put it in the rule | no |
| r18.06 | proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | weak-expected | "Ben's popup names renewing in Connections as a step for anyone" could fail a right build whose step reads "ask a legal admin to renew the Microsoft SharePoint connection in the platform's Connections". The rule allows this: anyone else is told to ask a legal admin to do it | say the fail is a step telling Ben (or the reader) to renew it himself; naming what the legal admin will do inside an "ask a legal admin" step is allowed | no |
| r18.07 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | wrong-build-passes | the rule bans any renewing control "on the request page". The row presses only the popup and band controls and reads labels for the rest, so a renewing control elsewhere on the page with a harmless label (for example 'Refresh' in a row menu) passes. Not blocking, because the pause's own controls, where such a control would go, are pressed | optionally, also press the Documents tab's and the document row menu's controls once and close what they open, with C1 read after | no |

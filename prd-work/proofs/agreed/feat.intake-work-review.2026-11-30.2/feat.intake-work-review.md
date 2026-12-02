---
id: proof-review.intake-work.round-3
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-work-slice-r3
round: 3
status: done
---

# Proof review: feat.intake-work, round 3

Scope: the rows of feat.intake-work that slice.legal-activity-send-reply-to-channel touches
(`feature_proofs.py list|check prd --feature feat.intake-work --slice prd-work/slices/slice.legal-activity-send-reply-to-channel`):
6 rules, 6 rows; `check --slice` gives 0 blocking on P20 to P30. Each row was read against chg.md section 3, the rule
sentences and examples `list` prints, prd/part-4-requests/legal-activity/legal-intake-add-note.md (the Reply box text
near "a refused or failed reply keeps its words and shows the run's own reason"), the states table rows for
screen.request-page and screen.requester-portal, and the 13 journey steps `list` names.

Earlier findings, re-checked:
- Round 1: pr1.01 to pr1.06 stay fixed (round 2 checked them; the rows still hold those parts).
- pr2.01 fixed: on IW1-<run> Loud, actor.legal-admin tags actor.lawyer (a Legal Junior on the deal team, not the asker)
  with Mention someone in loud colleague <run>; the row expects the line to name actor.lawyer and not actor.requester,
  no call to Send Reply To Channel, exactly 2 send runs for Loud, and nothing of it in the Loud thread.
- pr2.02 fixed for a failed reply: Nick sends LBW1-<run> offline try with the browser offline; the box must keep the
  words, a message must say why, and no line may hold them; the row is named on the screen.requester-portal error state.
  A refused reply (the run answers with its own reason) is still not forced: see pr3.01.
- pr2.03 fixed: "exactly one new message" for reply <run> and for asker <run>.
- pr2.04 still open, not blocking: the agreed version row still names the browser's clock in its fail-if with no skew
  in its setup; the skew is forced in proof.a-note-from-the-box-carries-no-document-and-no-file and in the Quiet
  answer of proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app, so no wrong build passes the feature.
- pr2.05 closed for this review: a book doubt, not a row fault; it goes to write-prd.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app | (1) Add Note hands any line with a mention (a colleague tagged) to the send; (2) the screen, not Add Note, calls Send Reply To Channel after the write; (3) Add Note mails the reply itself; (4) the requester's Send Answer or a replyTo line goes out; (5) the requester view stamps last-active from the browser or leaves it | Quiet is raised in the app and its thread field is read empty; Loud is raised by mail from the requester's test inbox and its thread field is read set; on Loud legal posts one `to` reply, one tagless note, one @Requester comment and one comment tagging actor.lawyer (on the deal team, not the asker); the asker posts an answer and a thread reply; the requester's browser is 2 hours behind and Q0 is noted before answer <run> | no: exactly 2 send runs for Loud, each called from Add Note's run with the request and the line and no channel step of its own; the colleague, note, answer and thread reply lines make no call and reach no thread; Quiet's last-active equals the answer line inside the server run window | pass |
| proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not | the reply goes out as a new mail, twice, or holds an internal host; the tagless note goes out; the @Requester comment is not sent | the request is raised by a mail from the tester's inbox, so IW1-<run> Outlook is the thread the person asked in; a reply, a tagless note and an @Requester comment are posted and the inbox is read for 10 minutes | no: exactly one message each for reply <run> and asker <run>, in that same thread; note <run> in no message; a test value or host in a message fails it (the second-thread choice is proved by proof.a-second-thread-gets-legals-reply-where-the-asker-last-wrote) | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | (1) a note shown only when written after LB-318; (2) Nick's reply under the two-name note reaches Omar; (3) old markers or a share-role Admin read as legal; (4) on a failed send the box clears; (5) on a refused send the screen shows the generic "Your reply could not be posted." and drops the run's own reason | the old note is written to the store dated 2026-11-01 naming Nick only; Jay's first note names Nick and Omar and Nick replies under it; Nadia, Sara and Dev carry old markers, Shay a share-role Admin; Nick's browser goes offline before LBW1-<run> offline try; nothing makes Add Note refuse a reply Nick sends from the screen | yes for (5): the offline send never reaches the run, so a build that shows only the generic text on every non-ok answer still shows "a message says why" and passes; (1) to (4) are caught | fix |
| proof.a-new-versions-comment-lands-on-the-thread | the upload writes the comment twice, or sets last-active older than the lines | the comment is typed in the version-upload dialog of a request with v1; A0 and the last-active moment are noted first | no for a lost, doubled or third line and an old last-active; the browser-clock words in fail-if are not forced here (pr2.04, still open), but the skew is forced in two other rows of the feature | pass |
| proof.a-note-from-the-box-carries-no-document-and-no-file | the box sends the open document and v1 as ref or attaches the file; last-active from the browser clock or not moved | lbw1-ref.docx is open at v1 on the Documents tab when the note is sent; the browser is 2 hours behind the server and T0 is noted; Add Note's server run window is noted | no: ref and attachments must be empty, exactly 1 line over A0, last-active equals the line to the millisecond inside the run window | pass |
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | Add Note takes who from the caller; Clavia's line is recorded as the lawyer or loses the lawyer underneath | the hand call as actor.lawyer sends a who naming B, a real other user who never signs in; Clavia posts from New Chat for the same request | no: the box and hand lines hold U only with no trace of B; the Clavia line is Clavia with U underneath | pass |
| proof.a-refused-reply-keeps-its-words-and-shows-the-runs-reason | (reviewed in the narrow round 4, feat.intake-work-review-round-4-narrow-slice.md) a build that shows one fixed refusal sentence for every refused reply; a build that clears the box; a screen that refuses without calling Add Note | Raj is taken off the deal team before his press, and Lena hard-deletes the request and waits for its toast before Nick's press, so Add Note refuses each with a different reason | no: after the round 4 fix the two refusals give different reasons and each shown sentence must equal its own run's message | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.legal-posts-notes-that-reach-only-the-people-they-name | wrong-build-passes | The example legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names says "a refused reply keeps his words and shows why", and the page says a refused or failed reply "shows the run's own reason", with "Your reply could not be posted." only when the run gives none. The pr2.02 fix forces a failed send (offline), where the run gives no reason. No row makes Add Note refuse a reply sent from the requester view, so a build that clears the box, or shows only the generic text, when the run answers with a refusal passes. Brother of pr2.02. | Add a last step to this row (after Lena's reopen) or a new row: Nick opens Reply under Jay's line to him and types LBW1-<run> after delete without sending; Lena deletes LBW1-<run> Note from screen.request-page; Nick presses Send Reply. Expected: screen: the box still holds LBW1-<run> after delete and the message shown is the reason Add Note's run gave, word for word as read from that run (the page names "That request could not be read, so nothing was done."); run: Add Note's run for it refuses and writes nothing; fail if: the box is cleared, the generic "Your reply could not be posted." shows though the run gave a reason, or a line holds LBW1-<run> after delete. Name it on the screen.requester-portal error or deleted-item state. | yes |
| pr3.02 | proof.a-note-from-the-box-carries-no-document-and-no-file | weak-expected | The example legal-activity.legal-intake-add-note.x.writes-one-line-and-marks-the-request-active says "the three lines that were there are untouched". The rows that prove the rule count new lines over A0 but read none of the lines already there, so a build that re-saves earlier lines (moving their moment) passes. The rule sentence itself does not say it, and no such build is likely. | Note the words, moment and author of the one line on LBW1-<run> Ref before the send (the Version line from the upload), and expect them unchanged after. | no |
| pr3.03 | proof.a-new-versions-comment-lands-on-the-thread | weak-expected | pr2.04 still open: the fail-if "taken from the browser's clock" is not forced, as the setup leaves the browser clock right. The skew is forced in two other rows of the feature, so no wrong build passes. | Set the browser 2 hours behind in the setup, or drop the browser-clock words from this fail-if. | no |

## Open findings

| finding | what | why left open |
|---|---|---|
| pr3.01 | fixed after round 3 with a new row; see F-2026-11-30-592489 | handed to the person (Harshal), whose answer was fix it and check it again in a narrow round; that round's one fault was fixed as it asked |

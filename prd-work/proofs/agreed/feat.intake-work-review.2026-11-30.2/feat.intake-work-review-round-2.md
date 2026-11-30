---
id: proof-review.intake-work.round-2
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-work-slice-r2
round: 2
status: done
---

# Proof review: feat.intake-work, round 2

Scope: the rows of feat.intake-work that slice.legal-activity-send-reply-to-channel touches
(`feature_proofs.py list|check prd --feature feat.intake-work --slice prd-work/slices/slice.legal-activity-send-reply-to-channel`):
6 rules, 6 rows; `check --slice` gives 0 blocking on P20 to P30. Each row was read against the slice's sentences in
chg.md section 3 (which now carries the book's sentence for legal-activity.legal-intake-add-note.r.nothing-leaves-the-app,
word for word) and, where section 3 does not restate a rule, against prd/part-4-requests/legal-activity/legal-intake-add-note.md,
the screens page (screen.requester-portal.line-reply, screen.request-page.say-tag-requester) and the 13 journey steps
`list` names.

Round 1 findings, re-checked:
- pr1.01 fixed: on IW1-<run> Loud, loud reply <run> must make exactly one Send Reply To Channel call naming the request and
  the line, with no Slack, Gmail or Outlook step in Add Note, and land once in the Loud thread.
- pr1.02 fixed: loud note <run> (tags nobody) and loud thread reply <run> (a replyTo line from the asker) must make no
  call and reach no thread.
- pr1.03 fixed: chg.md section 3 now holds the book's newer sentence ("a line the person who asked sees (a reply, or a
  comment that tags them)"); the row adds loud asker <run> with @Requester and expects one send for it.
- pr1.04 fixed: the reason now reads "the note tags nobody who asked and the answer and the thread reply come from the
  asker and carry no to".
- pr1.05 fixed: a note dated 2026-11-01, in the shape Add Note has always written, is seeded on LBW1-<run> Note naming
  Nick; Nick must see it (screen and api), Omar, Nadia and Shay must not.
- pr1.06 fixed: proof.a-note-from-the-box-carries-no-document-and-no-file sets the browser clock 2 hours behind and reads
  last-active against the line and the server run window; proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app
  does the same for a requester-view Send Answer on Quiet.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 19 |
| findings, blocking | 2 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app | (1) Add Note hands every Legal note that tags anybody (non-empty mentions) to Send Reply To Channel, not only one that tags the asker; (2) Add Note posts or mails the reply itself; (3) every Legal line or any replyTo line on a thread request is sent; (4) Send Answer stamps last-active from the browser | Quiet is raised in the app, thread field read empty, so all 3 Quiet lines fail "joined to a channel thread"; Loud is raised by mail from the test inbox, thread field read set, asker is actor.requester; on Loud, loud reply <run> (to the asker) and loud asker <run> (@Requester) meet both halves of the sentence, loud note <run> tags nobody, loud answer <run> and loud thread reply <run> come from the asker; the requester's browser is 2 hours behind the server, so a browser-clock stamp falls outside the run window | builds 2 to 4: no (exactly-one call per to/asker line, no channel step in Add Note, no call for the other three, last-active inside the server run window); build 1: yes, the only Loud note tags nobody, so a send keyed on "has any mention" leaves it in and passes (pr2.01) | fix |
| proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not | (1) the reply goes out as a new mail, not in the asker's thread; (2) the tagless note goes out; (3) any note with a mention goes out; (4) the reply is sent twice | the request is raised by a mail from the test inbox, so IW1-<run> Outlook is the thread the person asked in; the reply, the tagless note and the @Requester comment are posted on it and the inbox read for 10 minutes | builds 1 and 2: no ("in that same thread", fail-if on note <run>); build 3: yes here too, no note tags a non-asker (covered once pr2.01 is fixed in the sibling row); build 4: caught by "exactly one" in the sibling row, wording here is loose (pr2.03) | pass |
| proof.legal-posts-notes-that-reach-only-the-people-they-name | (1) a cutoff on the line's time or on a field only new posts write hides the old note; (2) Nick's reply under the note naming Nick and Omar reaches Omar; (3) a refused or failed Send Reply clears Nick's box and says nothing | the old note is written straight to the store dated 2026-11-01, before LB-318, in the shape Add Note has always written, naming Nick; Jay's first live note names Nick and Omar and Nick replies under it; Nick presses Send Reply on an empty box; nothing makes a reply be refused or fail | builds 1 and 2: no (Nick must see the old note on screen and api; Omar must not see Nick's reply); build 3: yes, no step makes a reply be refused or fail, so the example's "a refused reply keeps his words and shows why" is never read (pr2.02) | fix |
| proof.a-new-versions-comment-lands-on-the-thread | the upload dialog's comment is written twice, or last-active stays at the Version line's older moment | the comment is typed in the version-upload dialog and the upload makes v2, so exactly 2 lines appear over A0 and last-active must equal the newer of the two | no: "exactly 2 new lines" and "equals the time of the newer" catch both; the browser-clock fail-if cannot be forced here (no clock skew), but proof.a-note-from-the-box-carries-no-document-and-no-file now forces it (pr2.04) | pass |
| proof.a-note-from-the-box-carries-no-document-and-no-file | (1) the box sends the open document and v1 as ref, or attaches the open file; (2) last-active is set from the browser clock or not moved | lbw1-ref.docx is open at v1 on the Documents tab when the note is sent, so a box that reads what is open has a ref to send; the browser is 2 hours behind the server and T0 is noted, so a browser stamp or an unmoved value both miss "equals the line's moment and falls in Add Note's run window" | no: ref and attachments must be empty, exactly 1 line over A0, last-active equals the line to the millisecond inside the server run window | pass |
| proof.a-line-is-recorded-as-the-signed-in-person-or-as-clavia-for-them | Add Note takes who from the caller; Clavia's line is recorded as the lawyer, or loses the lawyer underneath | the hand call as actor.lawyer sends a who naming B, a real other user who never signs in; Clavia posts from New Chat for the same request, so a chat id comes with that call only | no: both non-chat lines must hold U only with no trace of B; the Clavia line must be Clavia with U underneath | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.a-reply-and-a-plain-note-on-an-in-app-request-stay-in-the-app | wrong-build-passes | The sentence (chg.md section 3, and the book) sends a Legal line only when the person who asked sees it, "a reply, or a comment that tags them"; "a note that tags nobody who asked" stays in. The only Loud note tags nobody, so a build that hands any note with a mention (a stakeholder or a colleague tagged) to Send Reply To Channel passes this row and proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not. Journey journey.sam-tags-omar-and-lee-across-sources step 5 is exactly this case (tags Lee, not the requester). | Setup: a third tenant user, actor.lawyer, placed in Legal Juniors (or any user the Mention someone list offers who is not the asker). Action: on IW1-<run> Loud, actor.legal-admin presses Mention someone, picks that user (not @Requester), types loud colleague <run> and presses send. Expected: stored: the line names that user and not actor.requester; run: Add Note's run for loud colleague <run> makes no call to Send Reply To Channel; Send Reply To Channel still has exactly 2 runs for Loud; run: the Loud thread gains no message holding loud colleague <run>. fail if: loud colleague <run> is handed to the send or lands in the Loud thread. | yes |
| pr2.02 | proof.legal-posts-notes-that-reach-only-the-people-they-name | weak-expected | legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names says "a refused reply keeps his words and shows why", and screen.requester-portal.line-reply says "a refused or failed reply keeps its words and says why". The row checks only the empty box. No row of the feature makes Send Reply fail or be refused on screen, so a build that clears the box and shows nothing on a failure passes. | Action: before Nick's real reply, the tester sets Nick's browser offline, types LBW1-<run> offline try under Jay's line to him and presses Send Reply, then sets the browser online again. Expected: screen: the box still holds LBW1-<run> offline try and a message says why it was not sent; stored: no line holds LBW1-<run> offline try. fail if: the box is cleared, nothing says why, or the words are written. Name this row on the screen.requester-portal error state. | yes |
| pr2.03 | proof.a-reply-goes-back-into-the-outlook-thread-and-a-plain-note-does-not | weak-expected | "holds ... one new message whose body holds reply <run>" can read as "at least one"; a double send is caught only by the sibling row's "exactly one". | Say "exactly one new message" for reply <run> and for asker <run>. | no |
| pr2.04 | proof.a-new-versions-comment-lands-on-the-thread | weak-expected | The fail-if "taken from the browser's clock" cannot be forced: the setup leaves the browser clock right. The case is now forced in proof.a-note-from-the-box-carries-no-document-and-no-file, so no wrong build passes the feature. | Either set the browser 2 hours behind in the setup, or drop the browser-clock words from this fail-if. | no |
| pr2.05 | proof.a-note-from-the-box-carries-no-document-and-no-file | weak-expected | The example legal-activity.legal-intake-add-note.x.a-mention-a-document-and-a-file-reach-no-screen says "the field for the people a line names is empty, because the box sends nothing for it", while the rule's own sentence says the wrapper passes "the people the note names" and proof.legal-posts-notes-that-reach-only-the-people-they-name expects stored mentions. The row rightly checks only ref and attachments. This is a book doubt, not a row fault. | Main session: log the clash in prd-work/findings and fix the example through write-prd; the row needs no change. | no |

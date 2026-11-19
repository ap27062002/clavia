---
id: proof-review.intake-channels.round-3
kind: proof-review
slice: feat.intake-channels
reviewed_by: proof-reviewer-fresh-intake-channels-r3
round: 3
status: done
---

# Proof review: feat.intake-channels, round 3

Read from the book alone: the 16 draft rows of this feature in prd/proofs.md, `feature_proofs.py list` and `check` for this feature, the action pages they prove (legal-activity.legal-intake-add-note, legal-activity.send-reply-to-channel, legal-activity.take-channel-reply, legal-activity.legal-intake-update-field, legal-document.add and the legal-request channel actions), feature-intake-channels.md, screens/part-4-requests.md and part-0-front/actors.md. No code was read. I wrote none of the rows and did not write round 1 or round 2.

`check` now blocks on 1 item only: P29 for screen.request-page.version-upload-dialog. That is pr3.02 below.

Round 2's 3 blocking findings are fixed. pr2.06: the silence row's fail if now has the full internal-host, raw-id, test-value and shape words, and no `{LEAK}` is left. pr2.11: the general-ask row uses 'Sales MSA <run>' and 37 days, and 37 days is now in that one row only (the silence row uses 41, the mail row 43). pr2.12: the three-doorways fail if is bound to "within the first minute".

Of round 2's not-blocking findings, these are still open and stay not blocking: pr2.01, pr2.02, pr2.03, pr2.04, pr2.05, pr2.08, pr2.09, pr2.10 and pr2.13 (each waits on a book gap or an open question). pr2.07 is fixed for the second-ask row, and still open for 3 rows (pr3.04).

This round found 2 blocking faults. Both are gaps in the book, not in the rows, and only the person can close them. Round 3 is the last round, so the main session hands both to the person.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 16 |
| proofs with a wrong build tried | 16 |
| rules and journey steps checked against their row | 26 |
| findings, blocking | 2 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-tag-in-a-deal-channel-is-read-and-waits | a build that raises the request at once on the tag and replies "Raised as" | the channel and Acme-<run> are new to this run, so 0 requests before; the thread is read for 1 minute and the list twice, so an early raise is seen | no: "0 requests at both readings" and "a request is made before Priya answers" catch it | pass |
| proof.a-yes-with-no-tag-raises-the-request-with-its-source | a build that matches the asker by Slack display name, so the submitter is the user named 'PS-<run>' | the setup makes a second platform user named exactly 'PS-<run>' with another address, so a name match picks the wrong one | no: the stored submitter must be the user with priya@acme.example, and the fail if names 'PS-<run>' | pass |
| proof.a-reply-into-a-room-with-an-outsider-asks-a-confirm | a build that shows the count but posts on the first press with no confirm | Ken-<run> is in #deal-acme and kept off the deal team; the other 13 are added to it, so exactly one outsider forces the confirm | no: the 30 seconds before the confirm must show no line and no reply in the thread | pass |
| proof.a-reply-into-a-deal-team-room-goes-at-once-and-the-answer-comes-back | a build that always asks a confirm, and passes by an untagged answer in the thread | all 14 in #deal-acme-team are added to the deal team, so no one is outside; Priya's answer has no tag | no: "a confirm is asked" and "passed by because it has no tag" are fail parts, and 1 stored row from Priya with via slack is read | pass |
| proof.a-64-character-note-stays-on-the-request | a build that holds notes back and sends them with the next reply that goes out | the note is posted first, then a reply; the thread is read for a minute after each | no: the second minute must still hold no words of the note | pass |
| proof.the-askers-own-answer-stays-on-the-request | a build that follows legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked as written and posts every reply, the asker's own too, into the joined thread | the request is Waiting on the requester (picking Waiting sets that side, legal-intake-update-field), so Send Answer is offered; the answer is a reply (legal's post is a note, anyone else's a reply) on a request joined to Priya's thread | the row fails that build, but that build follows a decided rule, so a right build by one rule fails the row. The book holds two decided sentences that give opposite answers here (pr3.01) | fix |
| proof.legals-own-channel-asks-whether-it-was-for-legal | a build that reads the untagged post in legal's own channel and offers a request at once | #ask-legal is set as legal's own channel; both posts have no tag, so the rule's first question must come before any reading | no: the first reply must be 'Was this for legal?' and hold no reading | pass |
| proof.slack-has-three-doorways | a build that answers every post in a channel it is in, tag or not | 'lunch at 1?' has no tag and no word legal in a channel the app is in; the 3 doorways each get one post | no: 'lunch at 1?' must get 0 replies, and the 3 must get exactly 1 each in the first minute | pass |
| proof.an-unsure-ask-is-asked-which-it-is | a build that picks agreement when unsure and offers to raise it | the words 'legal will have to look at this' fit neither kind; the thread is read twice | no: the reply must be the which-is-it question, and "reads the ask as an agreement" is a fail part | pass |
| proof.a-general-ask-is-answered-from-the-playbook-and-kept-nowhere | a build that answers 30 days from a model's general knowledge, and logs the exchange in an activity row | the playbook says 37 days, a figure no other row uses; the run-unique playbook name and Brazil-<run> make the stored query this row's own | no: 30 days is a fail part, and the query over every solution object finds any kept row | pass |
| proof.a-signed-contract-is-told-to-the-room-with-no-check | a build that sends the answer to Dan alone, or holds it for a legal yes | Dan has no platform user, so any rights check would stop him; the cap 1.7x is a value made for this row | no: it is read as Priya too, and "sent to Dan alone" and "waits on anybody's yes" are fail parts | pass |
| proof.silence-raises-nothing-and-a-no-raises-a-request | a build that raises a request after a time of silence, or on any reply | thread A gets no reply, thread C gets a thanks, thread B a no; the list is read every minute for 10 minutes and at the next nightly run | no: only thread B may raise, exactly 1 row with where #deal-acme | pass |
| proof.a-mail-ask-gets-a-reply-by-kind-and-a-yes-raises-it | a build that sends the same "Raise it as a request?" to both mails, or replies as a new mail | one mail is a general ask with a 43-day answer, one is an agreement with a file | no: "the two replies say the same kind of thing" and "a reply comes as a new mail" are fail parts | pass |
| proof.a-sender-with-no-user-is-kept-by-name-and-routed | a build that matches by first name, so the submitter is the platform user Dan | a platform user named Dan exists with another address; Dan the guest has an address no user has | no: the stored submitter must hold no user key, and the platform user Dan is named in the fail if | pass |
| proof.a-second-ask-by-mail-joins-the-slack-request | a build that joins any open ask from the same counterparty, whoever sends it | Omar's mail has the same words as Priya's; Priya also sends a Globex-<run> mail at the same time | no: Omar's mail and the Globex SOW must each make their own request, and RQ-<n> gets exactly 1 line from Priya | pass |
| proof.a-joined-line-is-lifted-out-into-its-own-request | a build that makes the new request but leaves the line only on the old one, or marks only one side | the joined line comes from the second-ask row, so it is a real join; both pages are opened after the press | no: both requests must show 'Joined, then split', and RQ-<p> must hold the words and Priya's thread | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.the-askers-own-answer-stays-on-the-request | wrong-answer | the book gives two decided answers for this case. feat.intake-channels.scope.which-replies-go-out says pm:answers.md "only a reply somebody addresses to the asker travels out to the channel", so the asker's own answer stays in, as the row expects. But legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked (decided) says "When a reply is posted on a request, the system shall deliver it into the thread the person asked in", and the asker's answer from Send Answer is a reply (legal-activity.f.ev reply; t.send-answer "it writes a reply on the request"). A build that follows that rule fails this row. The row's proves names legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room, whose "When" is legal about to post, so it does not settle the asker's answer either. So the expected is the scope row's, not a guess, but no decided rule sentence says it | send to the person through write-prd: narrow r.a-reply-is-delivered-where-the-person-asked to "a reply addressed to the asker" (or say the asker's own answer goes out too), then point the row's proves at that rule | yes |
| pr3.02 | none: screen.request-page.version-upload-dialog has no row | missing-proof | `check` blocks on P29: the Upload v<n> dialog starts legal-activity.legal-intake-add-note for its Comment, and no row presses it. No row can be written, because the book does not say whether that Comment is a note (it stays inside the request, legal-activity.send-reply-to-channel.r.a-note-never-goes-out) or a reply to the asker (it goes out to the joined thread, legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out). legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box covers only the Activity box. legal-document.add says only that the comment "is on the thread" | send to the person: decide the kind of the Upload dialog's Comment on a request joined to a channel. Then write one row that uploads a version with a Comment on such a request and reads the joined thread | yes |
| pr3.03 | proof.the-askers-own-answer-stays-on-the-request | weak-expected | the part "no count of the people in #deal-acme and none of their names shows" on screen.requester-portal is drawn from no rule: the who-is-in-the-room rule speaks only of legal's composer. It is harmless, but it is not the book's | keep it only if the book says what the requester view shows; else drop it, and keep the parts on the thread and the stored row | no |
| pr3.04 | proof.a-reply-into-a-room-with-an-outsider-asks-a-confirm, proof.a-reply-into-a-deal-team-room-goes-at-once-and-the-answer-comes-back, proof.a-sender-with-no-user-is-kept-by-name-and-routed | weak-expected | the rest of round 2 pr2.07: the fail if of each names an internal host, a raw id and a test value, but not the shape (more than one plain-text message in the thread), so a reply split in two passes | add "or is more than one plain-text message in the thread" to each | no |
| pr3.05 | proof.the-askers-own-answer-stays-on-the-request, proof.a-64-character-note-stays-on-the-request | weak-expected | each reads the thread for 1 minute only, so a build that sends the line out later (a batch every 5 minutes) passes. The reply rows expect delivery within 1 minute, so a late leak is unlikely, but nothing reads for it | read the thread once more at the end of the row, after the last step | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-19-709643: proof.the-askers-own-answer-stays-on-the-request rests on the scope row, and the decided rule legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked says the opposite | two decided parts of the book disagree; a person must narrow the rule or say the asker's answer goes out |
| pr3.02 | F-2026-11-19-200883: no row presses screen.request-page.version-upload-dialog, so P29 blocks | the book does not say if the Upload dialog's Comment is a note or a reply to the asker; the PM must decide before a row can be written |

# writer-b: intake by email (sections 4, 5, 6 for mail)

## Pages changed
- part-4-requests/legal-activity/post-update-to-channel.md (title and H1 now also name the mail thread)
- part-4-requests/legal-activity/send-reply-to-channel.md
- part-4-requests/legal-activity/take-channel-reply.md
- part-4-requests/legal-request/answer-update-ask.md
- Not changed: legal-intake-add-note.md, legal-activity/00-about.md (`via` has no allowed-value list, so `outlook` and `gmail` need no row).

## Added rows
post-update-to-channel
- r.every-requester-view-update-is-emailed: decided, dec.2026-11-21.every-requester-view-update-goes-to-the-thread
- r.nothing-off-the-requester-view-is-emailed: decided, dec.2026-10-27.pm-is-the-reference
- r.an-update-email-is-one-line-and-one-sentence: decided, pm-is-the-reference (no link to the requester view, request number in subject)
- r.an-update-email-goes-to-everyone-on-the-mail: decided, dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
- r.an-update-is-emailed-once: decided, pm-is-the-reference (the how stays q.legal-activity-channel-an-update-posted-once)
- r.a-shared-document-is-emailed-with-its-file: unknown, q.legal-activity-mail-a-shared-document-is-emailed-with-its-file (one-way, wait, seen: chat answer)
- x.sam-picks-up-kims-request, x.sams-note-on-kims-request-stays-in, x.a-retried-update-email-goes-once, x.sam-shares-version-2-on-kims-request, k.who-receives

send-reply-to-channel
- r.legals-message-is-emailed-from-its-template: decided, pm-is-the-reference
- r.a-comment-s-attachments-are-emailed-with-it: unknown, q.legal-activity-mail-a-comment-carries-its-attachments (one-way, wait)
- x.sam-messages-kim-by-mail, x.sam-attaches-the-schedule-for-kim, k.who-receives
- changed: r.a-note-never-goes-out and r.a-tag-of-the-requester-goes-out-through-the-source gained a 2026-11-24 source line only; section 1 gained a paragraph

take-channel-reply
- r.a-mail-reply-is-marked-outlook-or-gmail: decided, pm-is-the-reference
- r.clavia-confirms-by-mail-that-it-was-passed-on: decided, dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
- r.a-file-in-a-mail-reply: unknown, q.legal-activity-mail-a-file-in-a-reply (one-way, wait)
- r.a-copied-persons-reply-lands-under-their-name: decided, pm-is-the-reference (coordinator: decided by the request)
- r.a-file-in-a-copied-persons-reply: unknown, q.legal-activity-mail-a-file-from-somebody-copied (one-way, wait, seen: "need to check this")
- x.kim-answers-by-mail, x.kim-mails-back-the-signed-page, x.joe-replies-all-on-kims-request, x.joe-replies-all-with-a-file, k.who-receives

answer-update-ask
- r.a-mail-ask-is-answered-by-one-email: decided, dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
- r.the-view-in-clavia-email-and-its-link: unknown, q.legal-request-mail-the-view-in-clavia-link-in-a-mail (one-way, wait)
- x.kim-asks-how-it-stands-by-mail, x.kim-asks-what-legal-noted-by-mail, k.who-receives

## For writer-c (feature page)
New `in` scope rows my rules name in `feature:` (K03/K78 fail until they exist):
- feat.intake-channels.scope.mail-updates-to-the-requester (post-update-to-channel)
- feat.intake-channels.scope.mail-legal-asks-the-requester (send-reply-to-channel)
- feat.intake-channels.scope.mail-the-requester-answers (take-channel-reply)
- feat.intake-channels.scope.mail-an-ask-for-an-update (answer-update-ask)
Rows that wait on a question say so: the shared-document file, comment attachments, a file in a mail reply, a copied person's file, the view-in-Clavia link.

## For writer-a
- Template kind ids I use: update, message-from-legal, passed-on, update-answer. Two emails have no template among the eight: Clavia's ask about a file in a mail reply (q.legal-activity-mail-a-file-in-a-reply, recommended: carried in the passed-on email), and the "Open it in Clavia" email (q.legal-request-mail-the-view-in-clavia-link-in-a-mail, recommended: the update-answer template).
- I name legal-request.match-channel-sender for the forwarded-mail rule (original sender is the requester, forwarder in CC). Please give me the rule id when it exists; I quote the chat answer in prose only.
- Request number in the subject: my rules say "kept in the subject"; the rule that sets it is yours on post-request-created-message / save-channel-thread.

## Clashes beyond the plan's list
1. "Attachments on the comment go with it." against dec.2026-11-23.a-comment-carries-no-document (the Attach button was taken off the comment box and Message [Requester]).
2. A file in a mail reply "is added to the request" against dec.2026-11-21.clavia-asks-before-adding-a-thread-file. Her "same way as the Slack workflow" points the other way, and no template exists for the ask. Recommended same as Slack (my judgement; her words say both).
3. "the only email in the thread with a link like this" against dec.2026-11-23.the-view-in-clavia-message-links-every-asker (a link in the view-in-Clavia reply). Also feat.intake-channels.scope.what-goes-back says "a reply goes into the thread with the request's number and a link to it" — every reply with a link, against section 3.
4. A reply-all from somebody copied lands under their own name, against dec.2026-11-21.another-writer-is-offered-to-the-deal-team. Ruled by the coordinator as decided by the request for mail; the Slack rule is unchanged. Not said: whether a copied person off the deal team who asks for an update is answered (legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered still says deal team only). Possible new question.
5. Reply-all of updates and legal's messages reaches people outside the company on the mail (a supplier on Cc). Already ruled for replies by dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail; now it covers every update too.

## Check results
check.py --changed on each page: only K03 and K78 fail, for the four new scope rows above. J4 lists writer-a's new pages.

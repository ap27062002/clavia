# writer-a notes: intake by email (2026-11-24)

Applied the PM's chat answers (pm/chat-answers-2026-11-24-intake-by-email.md): confirm kept, general asks answered first, two asks split, join stays, thread id wins, templates open, forward = original sender with forwarder in CC.

## Pages
New: legal-request/raise-from-mail.md, ask-for-mail-details.md, turn-away-mail.md, part-4-requests/kinds-intake-mail-template.md.
Changed: reply-to-mail-ask.md (confirm rule now starts raise-from-mail; 2 answered questions; who-receives row), raise-from-channel.md (started_by drops reply-to-mail-ask; section 1 sentence), post-request-created-message.md (9 mail/template rules), save-channel-thread.md (3 rules), match-channel-sender.md (2 forward rules), listen-to-outlook.md / listen-to-gmail.md (one prose line each), legal-request/00-about.md (3 action rows).
Not changed: notice-channel-ask, read-channel-ask, join-channel-ask, kinds-legal-request-source, connect-*-mailbox (no rule needed once the confirm stayed).

## For writer-c (feature page, journeys)
Scope rows to add, all marked `in` (K78 needs them; K03 fails until they exist):
- feat.intake-channels.scope.mail-what-a-request-holds — home of legal-request.raise-from-mail
- feat.intake-channels.scope.mail-asks-for-the-details — home of legal-request.ask-for-mail-details
- feat.intake-channels.scope.mail-other-cases — home of legal-request.turn-away-mail (its rules wait on one-way questions) and the forward rules
- feat.intake-channels.scope.mail-request-created-email — rule key on post-request-created-message and save-channel-thread rules
- feat.intake-channels.scope.mail-templates — rule key on the template rules
Journey start pairs (J4/J9): reply-to-mail-ask → raise-from-mail; reply-to-mail-ask → ask-for-mail-details; reply-to-mail-ask → turn-away-mail; raise-from-mail → post-request-created-message; raise-from-mail → save-channel-thread.
Change note "changed" rows: legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply (target action), legal-request.raise-from-channel (started_by), legal-request.post-request-created-message, legal-request.save-channel-thread, legal-request.match-channel-sender (started_by etc.).

## For writer-b
Template kind ids: kind.intake-mail-template.update, .message-from-legal, .passed-on, .update-answer (and request-created, ask-for-details, not-legal, outside-sender are mine).
The reply that adds a missing item (file, counterparty name) asked for in the "request created" mail needs a rule on legal-activity.take-channel-reply that fills the field (writes counterparty-name / documents). My pages point at take-channel-reply by action id only.
legal-request.post-request-created-message.r.the-only-mail-with-the-link: no later mail carries a requester-view link; check your sends.

## For the integrator
- K47 blocks every `pm:chat-answers-2026-11-24-intake-by-email.md` quote (rule sources and `seen:` lines): that file's table is `| clash | question | answer |`, not `| question | who | date | answer |`. Fix the file's table shape, or repoint to pm:answers.md once save_answer.py has saved the rows.
- Answered one-way questions (raises-with-no-confirm, a-question-is-raised-not-answered, the-same-ask-twice, thread-id-or-number, who-is-the-requester-of-a-forward) may need decision pages (D checks with --done).
- legal-intake-settings.legal-intake-create-request (not mine): may list raise-from-mail as a caller; its self-serve NDA rule clashes (q.legal-request-mail-no-template-for-a-self-serve-nda).
- q.legal-request-mail-where-templates-live holds two `seen:` lines; check the parser keeps both.

## Clashes beyond the plan
1. Self-serve NDA drafted from a template by the create run vs "doesn't start from one of our contract templates".
2. Link for a sender with no account: dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out vs the request's link, and dec.2026-11-23.the-view-in-clavia-message-links-every-asker.
3. Forward rule (original sender) meets the outside-sender turn-away when the original sender is outside.
4. Not-a-legal-matter turn-away vs feat.intake-channels.scope.when-clavia-cannot-answer (offer to raise).
5. "Only email with a link" vs the View in Clavia message's link (answer-update-ask) — left as prose, no question.
6. One mail thread on two requests: thread id wins, but which of the two gets a later reply.
7. A mail with no due date: Slack form gets none, every other request is stamped.

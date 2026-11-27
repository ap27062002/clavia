# Plan: intake by email (Way 3, one change note)

Request: prd-work/pm/request-2026-11-24-intake-by-email.md (who: Aashima Chopra, PM for this request).
Change note: prd/changes/open/chg.2026-11-24.intake-by-email.md (written by writer-c, from the notes of A and B).
Model to copy: chg.2026-11-21.slack-form-and-updates and its request; chg.2026-11-23.tag-requester-across-sources.

## Truth rule (same as the Slack request of 2026-11-21)
- What the request plainly says and changes no earlier ruling: `decided` under dec.2026-10-27.pm-is-the-reference, quoting `pm:request-2026-11-24-intake-by-email.md "<3 to 8 words>"`.
- Where the words change an earlier ruling (Apoorva Ankit, Nishtha Sharma, Harshal Kotti), the new rule is `unknown` and waits on a one-way question with the request's words as the recommended option (default `wait`). The earlier rule stands until it is answered. Do not remove or rewrite it.
- Everything the request does not say: `unknown` with a question; best guess recommended; two-way doors get a default.
- Nothing is built: every new action page and rule is `ours: no-code-yet`. Never `today`.
- Mail is Outlook and Gmail alike. Prefer adding mail rules to the existing channel pages over new pages; add a page only where the list below says so.

## Known clashes (each is a one-way question)
1. No confirm before raising from mail: clashes with feat.intake-channels.scope.the-reading-is-said-before-anything-is-made, feat.intake-channels.scope.mail-replies-before-it-raises, legal-request.reply-to-mail-ask.r.replies-first-by-kind / .r.what-each-reply-says / .r.the-sender-confirms-by-reply, and the general-ask-answered-first rows (a general ask by mail now raises a request too).
2. An outside sender is turned away: clashes with feat.intake-channels.scope.who-the-asker-is (an unknown address is still taken).
3. A shared document is emailed with its file: check what post-update-to-channel and q.legal-activity-channel-a-shared-file-posted-into-a-channel say for Slack, and the 2026-11-23 sharing rule.
4. A forwarded mail: the forwarder is the requester (check match-channel-sender).
5. Email templates as stored rows or fixed in the app: stored data shape, one-way.
6. One mail raising two requests: check the same-ask-twice/join rules (join-channel-ask) and the one-thread-one-request rule (save-channel-thread).
7. The request number in the subject joins later mail to the request: check how save-channel-thread joins a mail thread today (conversation id / thread id).
Writers: add any other clash you find to your notes.

## Owners and ids
Every new id below is fixed. Do not rename. Need another id? Write it in your notes.

### writer-a (mail in): owns these files only
- part-4-requests/legal-request/: reply-to-mail-ask.md, notice-channel-ask.md, read-channel-ask.md, raise-from-channel.md, match-channel-sender.md, save-channel-thread.md, post-request-created-message.md, listen-to-outlook.md, listen-to-gmail.md, join-channel-ask.md, 00-about.md (only rows these need)
- part-9-settings/legal-intake-settings/: connect-gmail-mailbox.md, connect-outlook-mailbox.md (only if a rule needs it)
- part-4-requests/kinds-legal-request-source.md (only if needed)
- NEW part-4-requests/legal-request/ask-for-mail-details.md: legal-request.ask-for-mail-details (section 1: the mail does not say what they need; Clavia replies asking; the reply is taken as the request)
- NEW part-4-requests/legal-request/raise-from-mail.md: legal-request.raise-from-mail (sections 1 and 2: raise straight away with no confirm; the two kinds and their fields; missing items still raise; one mail, one or more requests)
- NEW part-4-requests/legal-request/turn-away-mail.md: legal-request.turn-away-mail (section 7: not a legal matter, and a sender outside the company; one reply, nothing raised)
- NEW part-4-requests/kinds-intake-mail-template.md: kind list `kind.intake-mail-template.<value>`, values: request-created, ask-for-details, update, message-from-legal, passed-on, update-answer, not-legal, outside-sender. Section 8 rules on templates live on the sending pages; the open question of where templates are kept is q.legal-request-mail-where-templates-live (put it on post-request-created-message.md).
- Forwarded mail: a rule on match-channel-sender.md.
- Request number in the subject: rules on post-request-created-message.md and save-channel-thread.md.
- Several requests from one mail, one "request created" email listing all: rules on raise-from-mail.md and post-request-created-message.md.

### writer-b (mail out and back): owns these files only
- part-4-requests/legal-activity/: post-update-to-channel.md, send-reply-to-channel.md, take-channel-reply.md, legal-intake-add-note.md, 00-about.md (only rows these need)
- part-4-requests/legal-request/answer-update-ask.md
- Sections 4, 5, 6 for mail: every requester-view update emailed, one line plus at most one sentence, never twice, files attached; legal asks by @-mention or Message [Requester] at any stage, with attachments, to the mail thread and the requester view; a comment with no @-mention stays inside; the reply lands on Activity marked Outlook or Gmail, Clavia confirms it was passed on, a file is added to the request; an ask for an update gets who has it and its status, adding nothing; a reply-all from someone copied lands under their own name.
- Each sending rule names the template it is made from, by kind id from kinds-intake-mail-template.md (writer-a writes that page).

### writer-c (after A and B): owns
- part-4-requests/feature-intake-channels.md: new scope rows `feat.intake-channels.scope.mail-<slug>`, steps, work rows; scope rows that clash stay `in` as they are, the new ones say they wait on their question
- journeys.md: one new journey for mail, `journey.<name>-asks-legal-by-email`
- part-0-front/actors.md (actor.channel names the new actions)
- screens/part-4-requests.md only if a control is needed (none is expected: Message [Requester] is screen.request-page.more-message)
- prd/changes/open/chg.2026-11-24.intake-by-email.md, from both writers' notes

### integrator: the main session
Runs build.py and check.py and routes failures.

Notes: prd-work/notes/<writer>-intake-by-email.md

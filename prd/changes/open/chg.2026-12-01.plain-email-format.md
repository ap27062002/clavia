---
id: chg.2026-12-01.plain-email-format
kind: change
title: Clavia's emails become plain and written freely, and a person's requests are listed where they ask
status: open
---

# Clavia's emails become plain and written freely, and a person's requests are listed where they ask

## 1. Why
On 2026-12-01 Nishtha Sharma, a PM for Intake part 2, shared a doc that sets how Clavia's emails from
legal's mailbox are formatted, not what they say (pm:request-2026-12-01-plain-email-format.md "this PRD sets formatting, not content"),
and answered six cards. Her doc wins over the email rules of Aashima Chopra's 2026-11-24 request.

- No templates: every email is written freely, in one plain format, the same in Outlook and Gmail,
  with only p, br, strong, ul, ol, li and a and always a plain-text version
  (dec.2026-12-01.emails-are-plain-and-written-freely). kinds-intake-mail-template.md now names only
  the situations Clavia writes for; its ids keep the old word.
- The subject is left as sent, with no request number; the number goes in the body
  (dec.2026-12-01.the-email-subject-is-left-as-sent). Nothing joins by the subject.
- Every email about a request ends with View Request ↗; a list ends with View All Requests ↗; other
  links say what they open and are real (dec.2026-12-01.every-email-about-a-request-links-to-it).
- The shape (greeting, opening, body, next step, link, sign-off, nothing after), the formatting rules
  and the guardrails are new rules on legal-request.post-request-created-message. A lawyer's email
  signs with their name and title, which replaces Sam (legal): in email.
- The sign-off's team name is a stored setting a legal admin sets on the mailbox connection
  (dec.2026-12-01.legal-sets-the-email-team-name, legal-intake-settings.f.email-team-name).
- A general question by email keeps today's sources; policies, checklists and FAQs are later
  (dec.2026-12-01.general-questions-keep-todays-sources, feat.intake-channels.scope.answer-sources-later).
  A gap or a question that needs legal judgement on a case is offered to legal, not guessed.
- Outside legal: the team when the mail plainly says it, else the manager or the relevant team.
- A person's list of their requests, by email, in Slack and in Teams, chosen from their words, soonest
  due first, at most 10 then View All Requests ↗, replied where asked even in a channel
  (dec.2026-12-01.all-my-requests-is-listed-where-asked). In a channel everybody reads it.

New questions, all two-way and for engineering: q.legal-activity-mail-where-a-lawyers-title-comes-from,
and q.legal-request-channel-which-page-view-all-requests-opens, answered the same day. Overtaken and answered:
q.legal-request-mail-where-templates-live, q.legal-request-mail-who-to-ask-instead. Thirteen agreed
proof rows whose rules changed are rewritten and back to draft, to be agreed again. Nothing is built.

**Added the same day: three more card answers.** Nishtha Sharma answered three more cards on 2026-12-01 (pm:request-2026-12-01-plain-email-format.md "Rename to View (Recommended)").

- The assignment message's Open in Clavia button is now View, in Slack and Teams
  (dec.2026-12-01.the-assignment-button-is-view): legal-activity.tell-the-assignee.r.what-the-message-shows,
  its examples, the journey step and three proof rows, set back to draft.
- Email takes four Slack behaviours (dec.2026-12-01.email-takes-four-slack-behaviours): anybody on
  the mail who asks gets the status email (legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email,
  legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered); a move back to New or
  Intake is emailed with its reason (legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason);
  an unclear reply to the mail reading is asked again (legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no).
  A copied person whose reply-all lands on Activity also gets a short email to them only, that it went
  to legal and the requester is still the main contact (legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only);
  they are still not added to the deal team.
- Two asks at the same moment may make two requests, and legal cancels the extra one by hand
  (dec.2026-12-01.two-asks-at-once-make-two-requests): legal-request.join-channel-ask.r.two-asks-at-once-make-one-request
  is decided, keeping its old id, and q.legal-request-channel-two-asks-at-once is answered.

Five new draft proof rows prove them.

View All Requests ↗ opens the Intake list showing the requests the person raised (dec.2026-12-01.view-all-requests-opens-the-intake-list).
Whether a person not on the legal team may open the Intake list waits on
q.feat-intake-list-a-requester-sees-their-own, one-way, for the PM.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.post-request-created-message.r.the-shape-of-an-email, legal-request.post-request-created-message.r.how-an-email-is-formatted, legal-request.post-request-created-message.r.what-an-email-never-holds | added | part-4-requests/legal-request/post-request-created-message.md | shape, format, guardrails |
| legal-request.answer-update-ask.r.lists-a-persons-requests, legal-request.answer-update-ask.r.which-requests-are-listed, legal-request.answer-update-ask.r.the-list-is-sorted-and-capped, legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked | added | part-4-requests/legal-request/answer-update-ask.md | all my requests |
| legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal | added | part-4-requests/legal-request/reply-to-mail-ask.md | general questions by email |
| legal-intake-settings.f.email-team-name, legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails, legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails | added | part-9-settings/legal-intake-settings | the team name for emails |
| feat.intake-channels.scope.all-my-requests, feat.intake-channels.scope.answer-sources-later | added | part-4-requests/feature-intake-channels.md | in; out for later |
| legal-request.post-request-created-message.r.every-mail-is-made-from-a-template, legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail, legal-request.post-request-created-message.r.the-subject-holds-the-number, legal-request.post-request-created-message.r.the-only-mail-with-the-link, legal-request.post-request-created-message.r.by-mail-in-the-same-thread, legal-request.post-request-created-message.r.one-mail-for-several-requests, legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link | changed | part-4-requests/legal-request/post-request-created-message.md | plain email, subject as sent, View Request ↗ |
| legal-request.post-request-created-message.r.where-templates-live | changed | part-4-requests/legal-request/post-request-created-message.md | status removed |
| legal-request.ask-for-mail-details.r.made-from-its-template, legal-request.turn-away-mail.r.made-from-its-template, legal-request.turn-away-mail.r.who-to-ask-instead | changed | legal-request pages | plain email; who to ask decided |
| legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email, legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link, legal-request.reply-to-mail-ask.r.what-each-reply-says | changed | legal-request pages | plain email |
| legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template, legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed, legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence, legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-mail-reply, legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply | changed | legal-activity pages | plain email |
| legal-request.read-channel-ask.r.which-replies-go-in-a-box | changed | part-4-requests/legal-request/read-channel-ask.md | Your requests boxes now have behaviour |
| kind.intake-mail-template | changed | part-4-requests/kinds-intake-mail-template.md | situations, not templates |
| feat.intake-channels.scope.mail-templates, feat.intake-channels.scope.mail-request-created-email | changed | part-4-requests/feature-intake-channels.md | plain email |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.plain-email-format
why: Nishtha Sharma's doc of 2026-12-01 makes Clavia's emails plain and written freely, and her cards add a person's list of their requests in email, Slack and Teams
decisions: [dec.2026-12-01.emails-are-plain-and-written-freely, dec.2026-12-01.the-email-subject-is-left-as-sent, dec.2026-12-01.every-email-about-a-request-links-to-it, dec.2026-12-01.general-questions-keep-todays-sources, dec.2026-12-01.legal-sets-the-email-team-name, dec.2026-12-01.all-my-requests-is-listed-where-asked]
added: [legal-request.post-request-created-message.r.the-shape-of-an-email, legal-request.post-request-created-message.r.how-an-email-is-formatted, legal-request.post-request-created-message.r.what-an-email-never-holds, legal-request.answer-update-ask.r.lists-a-persons-requests, legal-request.answer-update-ask.r.which-requests-are-listed, legal-request.answer-update-ask.r.the-list-is-sorted-and-capped, legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked, legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal, legal-intake-settings.f.email-team-name, legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails, legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails, feat.intake-channels.scope.all-my-requests, feat.intake-channels.scope.answer-sources-later]
changed: [legal-request.post-request-created-message.r.every-mail-is-made-from-a-template, legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail, legal-request.post-request-created-message.r.the-subject-holds-the-number, legal-request.post-request-created-message.r.the-only-mail-with-the-link, legal-request.post-request-created-message.r.by-mail-in-the-same-thread, legal-request.post-request-created-message.r.one-mail-for-several-requests, legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link, legal-request.post-request-created-message.r.where-templates-live, legal-request.ask-for-mail-details.r.made-from-its-template, legal-request.turn-away-mail.r.made-from-its-template, legal-request.turn-away-mail.r.who-to-ask-instead, legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email, legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link, legal-request.reply-to-mail-ask.r.what-each-reply-says, legal-activity.send-reply-to-channel.r.legals-message-is-emailed-from-its-template, legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed, legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence, legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-mail-reply, legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply, legal-request.read-channel-ask.r.which-replies-go-in-a-box, feat.intake-channels.scope.mail-templates, feat.intake-channels.scope.mail-request-created-email]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until its open questions
are answered.

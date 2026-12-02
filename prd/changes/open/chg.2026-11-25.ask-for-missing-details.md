---
id: chg.2026-11-25.ask-for-missing-details
kind: change
title: On a typed agreement ask in Slack or Teams, Clavia asks for what is missing before the confirm
status: open
---

# On a typed agreement ask in Slack or Teams, Clavia asks for what is missing before the confirm

## 1. Why
Nishtha Sharma, a PM for Intake part 2, asked on 2026-11-25 what Clavia does with "I want to create
an NDA" in Slack, and chose on a card that Clavia asks in the thread for what a contract request
needs before the confirm (pm:request-2026-11-25-ask-for-missing-details.md). The book had no such
step: that ask either went straight to the confirm with no counterparty, paper or due date, or got
the two options. A new action, legal-request.ask-for-missing-details, sits between the reading and
the confirm. What her words plainly say is `decided` under dec.2026-10-27.pm-is-the-reference:
which asks it covers (a mention, legal's own channel, a direct message or 1:1 chat; Slack and
Teams), what is asked (the counterparty's name, our template or their paper, and whether there is a
due date, the form's contract fields minus the title), the confirm then showing what it was told,
raised only on Raise request; and that naming a kind of agreement is a subject, so the two options
stay for asks that name nothing. A general ask is not asked for these. The prototypes
(prototype/slack-v2, prototype/teams-v1) are quoted for the look of the ask only.

Earlier decisions stand where her words do not plainly change them: mail keeps its way, raised on
the confirm with the "request created" email asking for what is missing, and whether mail asks too
is a question.

Open questions, one-way first:
- q.legal-request-channel-missing-details-a-file-is-their-paper (one-way, PM)
- q.legal-request-channel-missing-details-no-due-date (one-way, PM)
- q.legal-request-channel-missing-details-in-mail (one-way, PM)
- q.legal-request-channel-missing-details-one-message-or-one-at-a-time (two-way, PM)
- q.legal-request-channel-missing-details-which-template (two-way, PM)
- q.legal-request-channel-missing-details-nobody-answers (two-way, PM)
- q.legal-request-channel-missing-details-who-may-answer (two-way, PM)
- q.legal-request-channel-missing-details-the-form-instead (two-way, PM)

**Answered on 2026-11-27.** Nishtha Sharma answered all eight on cards. Three one-way doors have
decision pages: a file before the raise is not taken as their paper, and Clavia asks whether to add
it to the request (dec.2026-11-27.a-file-before-the-raise-is-asked-about); a person who says there is
no due date gets none (dec.2026-11-27.a-channel-ask-with-no-due-date-has-none); and mail asks for
what is missing before its confirm too, so the "request created" email no longer asks
(dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). The last changes Aashima Chopra's
mail rules of 2026-11-24: the rule that raised a mail with something missing now asks first, and the
two rules for the request-created email asking and the reply filling it in are removed. The five
two-way answers are carried into their rules: one message, then one more that thanks first; "ours"
gets the template whose type matches the ask, named on the confirm; nothing is raised while the ask
waits seven days; a detail from somebody else is taken; and the form button opens the form in that
thread. Two new two-way questions followed, and she answered both on cards on 2026-11-27, each
the recommended option:
- q.legal-request-channel-missing-details-no-template-or-several-match: Clavia names the matching
  templates, or every template the form offers when none matches, and asks which one.
- q.legal-request-channel-missing-details-our-template-by-mail: a mail ask on our template gets its
  first draft from the template picked, which widens the mail rule of 2026-11-24 (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked).

Merging main brought in the Templates book, which takes away the map of request types to template
keys that "the template whose type matches the ask" leaned on
(dec.2026-11-26.clavia-offers-the-template-that-fits, Hitansh Chandra). One one-way question
followed, q.legal-request-channel-missing-details-template-pick-after-the-templates-book, and
Nishtha Sharma answered it on a card on 2026-11-27 with the recommended option: a thread picks the
Published template that fits by type, side, jurisdiction and language and names it on the confirm;
when several fit it names them and asks which, and when none fits it names every Published template
and asks (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way).

Proof rows written before this change expect a reading with "Raise it as a request?" straight after
an ask that now lacks the paper or a due date, and are for write-proofs to rewrite:
proof.a-tag-in-a-deal-channel-is-read-and-waits, proof.a-yes-with-no-tag-raises-the-request-with-its-source,
proof.slack-has-three-doorways, proof.a-second-ask-by-mail-joins-the-slack-request.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.ask-for-missing-details | added | part-4-requests/legal-request/ask-for-missing-details.md | the ask for what a contract request is missing, before the confirm; not built yet |
| feat.intake-channels.scope.ask-for-what-is-missing, feat.intake-channels.step.give-what-is-missing, feat.intake-channels.work.ask-for-what-is-missing | added | part-4-requests/feature-intake-channels.md | the scope row, the step and the piece of work |
| journey.priya-wants-to-create-an-nda | added | journeys.md | "I want to create an NDA", the ask, the answers and the confirm |
| legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create | changed | part-4-requests/legal-request/offer-two-ways-to-ask.md | a kind of agreement named on its own is a subject, so it is read and not offered the two options |
| legal-request.raise-from-channel.r.what-the-request-holds, legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details | changed | part-4-requests/legal-request/raise-from-channel.md | the request and the confirm also hold the counterparty, our template or their paper, and the due date given |
| legal-request.raise-from-channel | changed | part-4-requests/legal-request/raise-from-channel.md | started_by, touches (legal-request.l.templates, with its ripple row) and writes_fields; examples give what is needed |
| legal-request.read-channel-ask | changed | part-4-requests/legal-request/read-channel-ask.md | what it does names the new step; two examples now show the ask |
| feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways, feat.intake-channels | changed | part-4-requests/feature-intake-channels.md | naming a kind of agreement is a subject; the step and work counts |
| legal-request.open-slack-form, legal-request.reply-to-mail-ask | changed | part-4-requests/legal-request | notes: the contract fields are the list asked for; mail keeps its way until the mail question is answered |
| legal-request, actor.channel | changed | part-4-requests/legal-request/00-about.md, part-0-front/actors.md | the new action in the action lists |
| journeys.md | changed | journeys.md | typed agreement asks in five stories now give their paper and due date, so they still reach the confirm at once |
| legal-request.ask-for-missing-details.r.asked-in-one-message, legal-request.ask-for-missing-details.r.which-template, legal-request.ask-for-missing-details.r.no-due-date-given, legal-request.ask-for-missing-details.r.an-ask-nobody-answers, legal-request.ask-for-missing-details.r.who-may-give-the-missing-details, legal-request.ask-for-missing-details.r.the-form-instead | changed | part-4-requests/legal-request/ask-for-missing-details.md | decided on 2026-11-27; "ours" is the template whose type matches the ask |
| legal-request.ask-for-missing-details.r.a-file-is-asked-about, legal-request.ask-for-missing-details.r.mail-asks-too | changed | part-4-requests/legal-request/ask-for-missing-details.md | renamed from r.a-file-is-their-paper and r.mail-keeps-its-own-way, and decided: a file is asked about, and mail asks too |
| legal-request.ask-for-missing-details.r.no-template-or-several-match, legal-request.ask-for-missing-details.r.our-template-by-mail | added | part-4-requests/legal-request/ask-for-missing-details.md | added on the two new questions, then decided on 2026-11-27 |
| legal-request.raise-from-channel.r.what-the-request-holds | changed | part-4-requests/legal-request/raise-from-channel.md | an agreement ask's file goes only on a yes |
| legal-request.reply-to-mail-ask.r.what-each-reply-says, legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm | changed | part-4-requests/legal-request | mail asks for what is missing before its reading; renamed from r.something-missing-still-raises |
| legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing, legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing | changed | part-4-requests | set to removed: the request-created email no longer asks, so no reply fills anything in |
| feat.intake-channels.scope.mail-what-a-request-holds, feat.intake-channels.scope.ask-for-what-is-missing, feat.intake-channels.step.answer-legal-by-mail, feat.intake-channels.step.give-what-is-missing, feat.intake-channels.work.ask-for-what-is-missing | changed | part-4-requests/feature-intake-channels.md | mail asks too, and the answers |
| legal-request.raise-from-mail.r.only-the-mails-files-become-documents, legal-request.raise-from-mail | changed | part-4-requests/legal-request/raise-from-mail.md | a mail ask on our template gets a first draft from the template picked; touches legal-request.l.templates, with its ripple row (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked) |
| legal-request.raise-from-channel | changed | part-4-requests/legal-request/raise-from-channel.md | the ripple row for legal-request.l.templates names the template the person picks when none or several match |
| journey.omar-asks-legal-by-email, journey.priya-wants-to-create-an-nda | changed | journeys.md | Omar is asked by mail before the reading; Priya gets Mutual NDA with no question |
| legal-request.ask-for-missing-details.r.which-template, legal-request.ask-for-missing-details.r.no-template-or-several-match, legal-request.raise-from-channel~legal-request.l.templates, legal-request.raise-from-mail~legal-request.l.templates, feat.intake-channels.scope.ask-for-what-is-missing, journey.priya-wants-to-create-an-nda | changed | part-4-requests, journeys.md | "ours" gets the Published template that fits by type, side, jurisdiction and language, as the Templates book picks it; several that fit, or every Published template when none fits, are named and asked about; no map of request types (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way) |

## 3. New and changed rows in full

```change
id: chg.2026-11-25.ask-for-missing-details
why: Nishtha Sharma chose on a card that a typed agreement ask in Slack or Teams that leaves out what a contract request needs is asked for it in the thread before the confirm, and that "I want to create an NDA" is an agreement ask; eight questions are opened, three of them one-way
decisions: [dec.2026-11-27.a-file-before-the-raise-is-asked-about, dec.2026-11-27.a-channel-ask-with-no-due-date-has-none, dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm, dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked, dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way]
added: [legal-request.ask-for-missing-details, feat.intake-channels.scope.ask-for-what-is-missing, feat.intake-channels.step.give-what-is-missing, feat.intake-channels.work.ask-for-what-is-missing, legal-request.ask-for-missing-details.r.no-template-or-several-match, legal-request.ask-for-missing-details.r.our-template-by-mail]
changed: [legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create, legal-request.raise-from-channel.r.what-the-request-holds, legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details, legal-request.raise-from-channel, legal-request.read-channel-ask, feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways, feat.intake-channels, legal-request.open-slack-form, legal-request.reply-to-mail-ask, legal-request, actor.channel, legal-request.reply-to-mail-ask.r.what-each-reply-says, legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm, feat.intake-channels.scope.mail-what-a-request-holds, feat.intake-channels.step.answer-legal-by-mail, legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing, legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing, legal-request.raise-from-mail.r.only-the-mails-files-become-documents, legal-request.raise-from-mail, legal-request.ask-for-missing-details.r.which-template, legal-request.ask-for-missing-details.r.no-template-or-several-match, legal-request.raise-from-channel~legal-request.l.templates, legal-request.raise-from-mail~legal-request.l.templates]
removed: []
```

The rows are written in the book as section 2 gives them. The note stays open until Nishtha Sharma
answers its questions on cards.

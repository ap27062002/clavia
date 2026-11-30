---
id: book.answer-legal-request-ask-for-missing-details
kind: generated
title: What happens when someone does this: Ask in the thread for what a contract request is missing, before the confirm
status: generated
---

# What happens when: Ask in the thread for what a contract request is missing, before the confirm

Action `legal-request.ask-for-missing-details`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/ask-for-missing-details.md](../part-4-requests/legal-request/ask-for-missing-details.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Read a channel ask, say what it is, and wait for the person to let it stand.
- **Its own rules:** 14 (14 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A typed ask in Slack or Teams, by a mention, in legal's own
channel or in a direct message or 1:1 chat, is read as an agreement or a negotiation
(legal-request.read-channel-ask). A mail ask is asked too, in its mail thread, since Nishtha Sharma
chose on 2026-11-27 that mail asks as Slack and Teams do
(dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). When it leaves out what a contract request needs, Clavia asks for
it in the thread before it shows the confirm: the counterparty's name, our template or their paper,
and whether there is a due date. Once it has them, it shows the confirm with what it was told filled
in (legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details), and the request is
raised only on the person's yes, as before: a typed yes, in Slack since 2026-11-28
(dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no) and in Teams since 2026-11-30
(dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no). Nothing is raised or
written in the app here. In Slack and Teams the ask is one plain message, with the form as a link in
its sentence (dec.2026-11-28.four-slack-messages-are-plain).

Nishtha Sharma chose this on a card on 2026-11-25, after asking what Clavia does with "I want to
create an NDA". So naming a kind of agreement is a subject: "I want to create an NDA" is read as an
agreement and asked for what is missing, and the two options stay for asks that name nothing
(legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create).

Asking whose paper it is settles no term of the deal, so an agreement is still never answered first
(feat.intake-channels.scope.a-negotiation-is-never-answered-first).

She answered the page's eight questions on cards on 2026-11-27, and each rule below holds her
answer. Three were one-way doors and have decision pages:
dec.2026-11-27.a-file-before-the-raise-is-asked-about,
dec.2026-11-27.a-channel-ask-with-no-due-date-has-none and
dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm.

She answered the two questions those answers raised on cards on 2026-11-27, both two-way: when no
template or more than one matches, Clavia names them and asks which one; and a mail ask on our
template gets its first draft from the template picked, which widens the mail rule of 2026-11-24
(dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked).

The Templates book then took away the map of request types to template keys those two answers
leaned on. Nishtha Sharma chose on a card on 2026-11-27 that a thread picks its template the
Templates book's way: the Published template that fits by type, side, jurisdiction and language,
named on the confirm, with several that fit named and asked about, and every Published template
named and asked about when none fits
(dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way).

(from [part-4-requests/legal-request/ask-for-missing-details.md](../part-4-requests/legal-request/ask-for-missing-details.md))

## 2. Rules it follows

#### legal-request.ask-for-missing-details.r.asks-for-what-is-missing · An agreement ask that leaves out what a contract request needs is asked for it before the confirm
**When** a typed ask in Slack or Teams, by a mention, in legal's own channel or in a direct message or 1:1 chat, is read as an agreement or a negotiation and leaves out any of what a contract request needs (legal-request.ask-for-missing-details.r.what-a-contract-request-needs), **the system shall** ask for what is missing in the thread before it shows the confirm, and **shall** raise nothing yet.
- Status: decided.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.
- Example legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once: Given Teams is connected, and Omar is in the channel Partnerships. When Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request. Then Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it; after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no; read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document.

#### legal-request.ask-for-missing-details.r.what-a-contract-request-needs · What a contract request needs is what the form requires for a contract, and whether there is a due date
**When** Clavia checks an agreement ask for what is missing, **the system shall** look for what the form requires for Get a contract drafted or reviewed, the counterparty's name, and our template or their paper (legal-request.open-slack-form.r.what-the-contract-kind-requires), and for whether there is a due date; **shall** not ask for the title, which it writes from the ask as the confirm shows it; and **shall** not ask for the form's optional counterparty address or details.
- Status: decided.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.
- Example legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once: Given Teams is connected, and Omar is in the channel Partnerships. When Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request. Then Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it; after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no; read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document.

#### legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told · Once it has what is needed, Clavia shows the confirm with what it was told
**When** the thread holds every item of legal-request.ask-for-missing-details.r.what-a-contract-request-needs, in the first ask or in the replies to Clavia's ask, **the system shall** show the confirm with what it was told filled in, as legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details describes, and **shall** raise the request only when the person who asked says yes, typed in Slack or Teams; an ask that holds every item from the start goes straight to the confirm with no ask.
- Status: decided.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.
- Example legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once: Given Teams is connected, and Omar is in the channel Partnerships. When Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request. Then Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it; after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no; read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document.

#### legal-request.ask-for-missing-details.r.a-general-ask-is-not-asked · A general ask is never asked for a contract request's details
**If** an ask is read as a general ask, **then the system shall not** ask for a counterparty, a template or paper or a due date, and **shall** go on as a general ask does: answered first, and raised only after a confirm when Clavia cannot answer it (legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm).
- Status: decided.
- Example legal-request.ask-for-missing-details.x.a-question-is-not-asked-for-a-counterparty: Given Slack is connected. When Priya writes "@Clavia what is our standard payment term?". Then Clavia answers it as a general ask and asks no counterparty, paper or due date; read back: the thread holds the answer and no ask for details, and the Intake list shows no new request.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.

#### legal-request.ask-for-missing-details.r.asked-in-one-message · Everything missing is asked in one message, and what is still missing after a reply in one more
**When** Clavia asks for what is missing, **the system shall** ask for every missing item in one message, and after each reply that leaves some still missing, ask for only those in one more message that thanks the person first.
- Status: decided; answered: q.legal-request-channel-missing-details-one-message-or-one-at-a-time.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.

#### legal-request.ask-for-missing-details.r.which-template · Our template: Clavia picks the Published template that fits the ask, and names it on the confirm
**When** the person says it is to be on our template and names none, **the system shall** work out from the ask and the replies its contract type, which side we are, its jurisdiction and its language, as Submit with AI does (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits); **shall** pick, among the Published templates only, the one that fits on all four, with no map of request types to template keys; **shall** name it on the confirm; and **shall** take it as the template the first draft comes from, from its last published version, as the form does; it asks no question for it.
- Status: decided; answered: q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.

#### legal-request.ask-for-missing-details.r.no-template-or-several-match · Our template, and several Published templates fit the ask or none does
**When** the person says it is to be on our template, names none, and more than one Published template fits the ask's type, side, jurisdiction and language, or none does, **the system shall** name the ones that fit, or every Published template when none fits, in the thread and ask which one, and **shall** take the one named as the template the first draft comes from, from its last published version.
- Status: decided; answered: q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book.
- Example legal-request.ask-for-missing-details.x.lena-wants-an-sow-on-our-template: Given Slack is connected, and no Published template fits a statement of work. When Lena writes "@Clavia we need an SOW with Initech on our template, no due date". Then Clavia names every Published template, since none fits, and asks which one; it asks nothing about the counterparty or the due date, as her words say them; Lena replies "Services Agreement", and the confirm shows Our template Services Agreement; read back: the Intake list shows no Initech request until Lena replies yes, and then her request's page shows a first draft from Services Agreement.

#### legal-request.ask-for-missing-details.r.a-file-is-asked-about · A file in the ask or a reply is not taken as their paper; Clavia asks whether to add it to the request
**When** an agreement ask in Slack or Teams, or a reply in its thread before the request is raised, holds a file, **the system shall** not take the file as their paper, since it may be a reference document; **shall** ask the person who asked whether they want to add the document to the request, before the confirm, in the ask for what is missing or on its own when nothing else is missing, as Clavia asks for a file in a joined thread (dec.2026-11-21.clavia-asks-before-adding-a-thread-file); **shall** send it with the request as one of its documents only on a yes (dec.2026-11-27.a-file-before-the-raise-is-asked-about); and **shall** still ask our template or their paper as a missing item unless the words say it.
- Status: decided; answered: q.legal-request-channel-missing-details-a-file-is-their-paper.
- Example legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once: Given Teams is connected, and Omar is in the channel Partnerships. When Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request. Then Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it; after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no; read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document.

#### legal-request.ask-for-missing-details.r.no-due-date-given · A person who says there is no due date gets a request with none
**When** the person answers that there is no due date, **the system shall** count the due date as answered and raise the request with no due date, which legal sets later, as a form with no due date does (dec.2026-11-21.a-form-with-no-due-date-has-none).
- Status: decided; answered: q.legal-request-channel-missing-details-no-due-date.
- Example legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once: Given Teams is connected, and Omar is in the channel Partnerships. When Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request. Then Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it; after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no; read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document.

#### legal-request.ask-for-missing-details.r.an-ask-nobody-answers · An ask for details nobody answers raises nothing
**While** Clavia's ask for details waits, **the system shall** raise nothing, **shall** take a reply in the thread within seven days as the details, and **shall** read a reply after that as a fresh ask, as for options nobody picks (legal-request.offer-two-ways-to-ask.r.options-nobody-picks).
- Status: decided; answered: q.legal-request-channel-missing-details-nobody-answers.
- Example legal-request.ask-for-missing-details.x.priya-answers-after-ten-days: Given Clavia asked Priya on 1 December who her NDA is with, whose paper and the due date, and nobody answered. When Priya replies "Acme, their paper" in the same thread on 11 December. Then her reply is read as a fresh ask, not as the details of 1 December; read back: the Intake list shows no request from the 1 December ask.

#### legal-request.ask-for-missing-details.r.who-may-give-the-missing-details · A detail given by somebody else in the thread is taken, and the asker still confirms
**When** somebody in the thread other than the person who asked gives a missing detail, **the system shall** take it as given, and **shall** keep the person who asked as the only one who may let the request stand (legal-request.raise-from-channel.r.who-may-let-it-stand).
- Status: decided; answered: q.legal-request-channel-missing-details-who-may-answer.
- Example legal-request.ask-for-missing-details.x.ken-answers-for-priya: Given Clavia asked Priya in #deal-acme who her NDA is with, whose paper and the due date. When Ken replies "Acme, their paper, no due date", and then replies yes to the confirm. Then the confirm says Acme, their paper and no due date; Ken's yes raises nothing, and Clavia says only Priya can raise it; read back: the Intake list shows no Acme request until Priya replies yes.

#### legal-request.ask-for-missing-details.r.the-form-instead · The ask offers the form as a link in its sentence
**When** Clavia asks for what is missing in Slack or Teams, **the system shall** offer the request form as a link in the ask's sentence, with no button, which opens the request form in that thread, as the form option of the two options does (legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form).
- Status: decided; answered: q.legal-request-channel-missing-details-the-form-instead.
- Example legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda: Given Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English. When Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes. Then Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button; after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date; after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template; nothing is raised until she replies yes; then RQ-2170 is raised with those values; read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date.

#### legal-request.ask-for-missing-details.r.mail-asks-too · A mail ask is asked for what is missing before its confirm, and the request-created email no longer asks
**When** a mail ask is read as an agreement or a negotiation and leaves out what a contract request needs, **the system shall** ask for it before the confirm, as in Slack and Teams: as a reply-all (legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail), with every missing item in one message, and with no form button, since mail has no request form; **shall** send the reading with "Reply yes to raise it as a request." only once it has them; and **shall** not ask for anything in the "request created" email (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).
- Status: decided; answered: q.legal-request-channel-missing-details-in-mail.
- Example legal-request.ask-for-missing-details.x.omar-mails-for-an-nda: Given legal@acme.example is legal's shared address. When Omar mails "We need an NDA with Initech", replies "their paper, no due date" to Clavia's ask, and replies "yes" to Clavia's reading. Then Clavia's first reply, to everyone on the mail, asks in one message whether it is our paper or Initech's and whether there is a due date, with no form button, and nothing is raised; after his answer Clavia sends its reading, an NDA with Initech on their paper with no due date, and "Reply yes to raise it as a request."; the request is raised on his yes, and the "request created" email asks for nothing; read back: the Intake list shows no Initech request until his yes, and then one with Counterparty Initech and no due date.

#### legal-request.ask-for-missing-details.r.our-template-by-mail · A mail ask on our template gets a first draft from the template picked
**When** a mail ask is answered "our template", **the system shall** make the first draft from the template picked (legal-request.ask-for-missing-details.r.which-template, or the one named under legal-request.ask-for-missing-details.r.no-template-or-several-match), as for a Slack or Teams ask, so the mail's request holds that first draft beside the mail's own files (legal-request.raise-from-mail.r.only-the-mails-files-become-documents).
- Status: decided; answered: q.legal-request-channel-missing-details-our-template-by-mail.
- Example legal-request.ask-for-missing-details.x.ken-mails-for-a-supply-agreement-on-our-template: Given legal@acme.example is legal's shared address, and Supply Agreement is the one Published template that fits a supply agreement on our side, under English law, in English. When Ken mails "We need a supply agreement with Initech", with no file, replies "ours, no due date" to Clavia's ask, and replies "yes" to Clavia's reading. Then Clavia's reading names Our template Supply Agreement, and the request is raised on his yes; the create run makes the first draft from Supply Agreement, as for a Slack or Teams ask; read back: the request's Documents tab shows the first draft from Supply Agreement, and no other document.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's reply into a channel or a mail fails or times out. What happens?
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-request.read-channel-ask.r.where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) · What the reading is waiting on is read back from the thread itself (decided).
- **empty-input**: [legal-request.ask-for-missing-details.r.what-a-contract-request-needs](../part-4-requests/legal-request/ask-for-missing-details.md) · What a contract request needs is what the form requires for a contract, and whether there is a due date (decided).
- **outside**: [legal-request.ask-for-missing-details.r.asks-for-what-is-missing](../part-4-requests/legal-request/ask-for-missing-details.md) · An agreement ask that leaves out what a contract request needs is asked for it before the confirm (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.ask-for-missing-details.r.what-a-contract-request-needs](../part-4-requests/legal-request/ask-for-missing-details.md) · What a contract request needs is what the form requires for a contract, and whether there is a due date (decided).
- **read-cap**: [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **server-check**: n/a, started only by the reading inside the channel run; nobody calls it from a browser, and the raise it leads to keeps its own check (legal-request.raise-from-channel.r.who-may-let-it-stand).
- **time**: [legal-request.ask-for-missing-details.r.an-ask-nobody-answers](../part-4-requests/legal-request/ask-for-missing-details.md) · An ask for details nobody answers raises nothing (decided; answered: q.legal-request-channel-missing-details-nobody-answers).
- **who-may**: [legal-request.ask-for-missing-details.r.who-may-give-the-missing-details](../part-4-requests/legal-request/ask-for-missing-details.md) · A detail given by somebody else in the thread is taken, and the asker still confirms (decided; answered: q.legal-request-channel-missing-details-who-may-answer).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.where-the-waiting-is-remembered](../part-4-requests/legal-request/read-channel-ask.md) · What the reading is waiting on is read back from the thread itself (decided).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.open-slack-form.r.which-templates-are-offered](../part-4-requests/legal-request/open-slack-form.md) · The templates offered are the ones the New Request form offers: every Published template (decided; answered: q.legal-request-channel-which-templates-the-form-offers).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- [legal-request.raise-from-channel.r.who-may-let-it-stand](../part-4-requests/legal-request/raise-from-channel.md) · Only the person who asked may let the reading stand (decided).

## 10. Open questions on the way

- [q.legal-request-channel-missing-details-a-file-is-their-paper](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): The ask, or a reply to Clavia's ask before anything is raised, holds a contract file. Is it taken as their paper, and does it go on the request without the question of dec.2026-11-21.clavia-asks-before-adding-a-thread-file? If no answer: wait.
- [q.legal-request-channel-missing-details-in-mail](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): Her choice names Slack and Teams. A mail ask for an agreement that leaves out what a contract request needs is raised today on the sender's confirm, and the "request created" email asks for what is missing (Aashima Chopra, 2026-11-24). Does mail now ask before the confirm too? If no answer: wait.
- [q.legal-request-channel-missing-details-no-due-date](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): Clavia asks whether there is a due date, and the person says there is none. Does the request have no due date, as a form with none does, or the create run's working-days date? If no answer: wait.
- [q.legal-request-channel-missing-details-template-pick-after-the-templates-book](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): Two decided texts now disagree. This page says that in a Slack, Teams or mail thread Clavia picks the one template whose type matches the ask, from the create run's map of request types to template keys, and when none or several match it names the matching ones, or every template the form offers, and asks which. The Templates book (dec.2026-11-26.clavia-offers-the-template-that-fits, Hitansh Chandra) says the map goes, a template carries no request type, and Clavia offers the Published template that fits by type, side, jurisdiction and language, asking with a card when more than one could fit and saying so when none fits. Which holds for a typed thread? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: it tries again up to 3 times over a few minutes, then gives up and keeps nothing.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-missing-details-no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says "ours" and names no template, and Clavia picks the template whose type matches the ask (your answer of 2026-11-27). What does Clavia do when no template the form offers matches the ask's type, or more than one does? If no answer: it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft.
- [q.legal-request-channel-missing-details-nobody-answers](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): Clavia asks for what is missing and nobody answers. For how long is a reply taken as the details, and what is raised meanwhile? If no answer: nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options.
- [q.legal-request-channel-missing-details-one-message-or-one-at-a-time](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): Clavia asks a typed agreement ask for what is missing. Does it ask everything missing in one message, or one thing at a time? If no answer: every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does.
- [q.legal-request-channel-missing-details-our-template-by-mail](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): Mail now asks for what is missing as Slack and Teams do (your answer of 2026-11-27), so a mail ask can be answered "our template". A mail's request today holds only the mail's own files as documents, with a first draft only for a self-serve NDA (Aashima Chopra, 2026-11-24). Does a mail ask on our template get a first draft from the template picked? If no answer: yes: the first draft is made from the template picked, as for a Slack or Teams ask.
- [q.legal-request-channel-missing-details-the-form-instead](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The prototype puts a button, Fill in the form instead, under Clavia's ask for what is missing. Is it there, and what does it do? If no answer: yes: it opens the request form in that thread, as the form option of the two options does.
- [q.legal-request-channel-missing-details-which-template](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says the agreement is to be on our template. In a typed thread, how does Clavia learn which template? If no answer: it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form.
- [q.legal-request-channel-missing-details-who-may-answer](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): Somebody in the thread other than the person who asked gives a missing detail. Is it taken? If no answer: yes, and the person who asked still is the only one who may raise it, as the prototype does.
- [q.legal-request-channel-which-templates-the-form-offers](../part-4-requests/legal-request/open-slack-form.md) (two-way door, answered): Start from our template lets the person choose one. Which templates does the Slack form list, and how many? If no answer: the same templates the New Request form in the app lists, all of them, with a search box when there are more than Slack shows at once.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

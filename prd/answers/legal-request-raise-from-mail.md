---
id: book.answer-legal-request-raise-from-mail
kind: generated
title: What happens when someone does this: Raise a request from a mail to legal's shared address once the sender confirms
status: generated
---

# What happens when: Raise a request from a mail to legal's shared address once the sender confirms

Action `legal-request.raise-from-mail`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/raise-from-mail.md](../part-4-requests/legal-request/raise-from-mail.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Reply to a mail ask first, by its kind, and raise it once the sender confirms.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 15 (14 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep; legal-request.l.submitter → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). This is the raising of a mail ask, in Outlook or Gmail
alike. Clavia first replies and waits, as legal-request.reply-to-mail-ask says, and a general
question Clavia can answer raises nothing. Once the sender confirms, this run raises the request
through the one create run, with source outlook or gmail. It reads which of two kinds the request
is, Ask legal a question or Get a contract drafted or reviewed, and fills that kind's details from
the mail. Only the mail's own files become documents, except that a self-serve NDA is drafted from
our template as for every other request (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack),
and when the sender answers "our template", the create run drafts from the one picked, as in Slack
or Teams (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked). What a contract ask leaves out is
asked for first (see legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm).
One mail
asking for two different things raises two requests.

Aashima Chopra, a PM for this request, asked for it on 2026-11-24. Her words also had Clavia raise
with no wait for a yes, and raise a request for every question. In chat that day she chose the book
as it stands for both (q.legal-request-mail-raises-with-no-confirm and
q.legal-request-mail-a-question-is-raised-not-answered, on legal-request.reply-to-mail-ask). A file
the requester sends later in the thread comes in through legal-activity.take-channel-reply.

(from [part-4-requests/legal-request/raise-from-mail.md](../part-4-requests/legal-request/raise-from-mail.md))

## 2. Rules it follows

#### legal-request.raise-from-mail.r.raised-once-the-sender-confirms · A mail's request is raised only once the sender confirms
**When** the sender of a mail ask confirms in the mail thread, as legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply says, **the system shall** raise the request with what the mail gave, and **shall** raise nothing from a mail nobody confirmed.
- Status: decided; answered: q.legal-request-mail-raises-with-no-confirm.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.
- Example legal-request.raise-from-mail.x.omar-asks-a-question: Given legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company. When Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes". Then RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"; its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date; nothing was raised before Omar's "yes"; read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by.

#### legal-request.raise-from-mail.r.one-of-two-kinds · Clavia reads each mail as one of two kinds of request
**When** a mail is raised, **the system shall** read it as one of two kinds: Ask legal a question, or Get a contract drafted or reviewed.
- Status: decided.
- Example legal-request.raise-from-mail.x.omar-asks-a-question: Given legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company. When Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes". Then RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"; its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date; nothing was raised before Omar's "yes"; read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

#### legal-request.raise-from-mail.r.what-type-each-kind-gets · Ask legal a question is Advice; a contract's type is read off what the mail gives
**When** a mail is raised, **the system shall** give an Ask legal a question request the type Advice, and give a Get a contract drafted or reviewed request the type the create run reads off its details, as the Slack form does (legal-request.submit-slack-form.r.what-type-each-kind-gets).
- Status: decided; answered: q.legal-request-mail-what-type-each-kind-gets.
- Example legal-request.raise-from-mail.x.omar-asks-a-question: Given legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company. When Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes". Then RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"; its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date; nothing was raised before Omar's "yes"; read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

#### legal-request.raise-from-mail.r.a-questions-title-details-and-summary · A question's title is written from its details, which become its details and AI summary
**When** an Ask legal a question request is raised from a mail, **the system shall** take the details from the mail, write the title from them, and store the full details as the request's details and as its AI summary.
- Status: decided.
- Example legal-request.raise-from-mail.x.omar-asks-a-question: Given legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company. When Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes". Then RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"; its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date; nothing was raised before Omar's "yes"; read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by.

#### legal-request.raise-from-mail.r.a-contract-holds-what-new-request-holds · A contract ask by mail holds the same details as Submit New Request
**When** a Get a contract drafted or reviewed request is raised from a mail, **the system shall** write its title from what the mail asks for, read the counterparty's name from the mail, and keep the counterparty's address when the mail gives one, in the same fields Submit New Request in the app writes.
- Status: decided.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

#### legal-request.raise-from-mail.r.only-the-mails-files-become-documents · Only the files attached to the mail become documents, beside a first draft from our template when the mail ask is on our template or a self-serve NDA
**When** a request is raised from a mail with files attached, **the system shall** add each attached file to the request as one of its documents, and **shall not** start a draft from one of our contract templates, except the first draft from the template picked when the mail ask is on our template (legal-request.ask-for-missing-details.r.our-template-by-mail) and the self-serve NDA draft of legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request.
- Status: decided.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.
- Example legal-request.raise-from-mail.x.three-files-one-ask: Given Omar is in the company. When Omar mails "Please review the Northwind supply deal, their paper, no due date" with three files, the agreement, its schedule and a price list. Then one request, RQ-2204, is raised, holding all three files as documents; read back: RQ-2204's page lists three documents, and no other request was raised from the mail.

#### legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request · A mail that meets the self-serve NDA test is drafted from our template, as in Slack
**When** a mail asks for a mutual NDA on our own paper with no file, and the create run's self-serve test passes, **the system shall** raise the request through the same create run as a Slack conversation's request, so the NDA is drafted from our template and left for a person to send, as for every other request.
- Status: decided; answered: q.legal-request-mail-no-template-for-a-self-serve-nda.
- Example legal-request.raise-from-mail.x.ken-asks-for-an-initech-nda: Given Initech is on the counterparty register, and a mutual NDA on our paper meets the self-serve test. When Ken (ken@acme.example) mails "We need a mutual NDA with Initech on our paper, no due date", with no file. Then once Ken confirms, RQ-2208 is raised and the create run drafts the NDA from our template, as for a Slack request; a person presses Send; read back: RQ-2208's Documents tab shows the draft NDA, and its Activity shows the draft made by Clavia.

#### legal-request.raise-from-mail.r.other-details-are-added · A due date or any other detail in the mail is added to the request
**When** a mail gives a due date or any other detail beyond the kind's own fields, **the system shall** add it to the request too: a due date as the date the person asked for, floored as for every request (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored), and any other detail in the request's details.
- Status: decided.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

#### legal-request.raise-from-mail.r.a-mail-with-no-due-date · A mail that gives no due date makes a request with none, and legal sets one later
**When** a mail's request is raised with no due date, **the system shall** make it with none, stamping none in the create run and flooring none in routing, show it as a request with no due date is shown (legal-request.submit-slack-form.r.no-due-date-on-the-list), and leave legal to set one later.
- Status: decided; answered: q.legal-request-mail-a-mail-with-no-due-date.
- Example legal-request.raise-from-mail.x.omar-asks-a-question: Given legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company. When Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes". Then RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"; its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date; nothing was raised before Omar's "yes"; read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by.

#### legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm · A contract ask that leaves out what is needed is asked for it before the confirm; one with no file is still raised
**When** a Get a contract drafted or reviewed mail names no counterparty, or does not say our template or their paper, or whether there is a due date, **the system shall** ask for it before the confirm (legal-request.ask-for-missing-details.r.mail-asks-too) and raise the request, with what the sender told Clavia, only once the sender confirms; and **when** it has no file attached, **the system shall** still raise it, with no document, and no mail asks for the file (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).
- Status: decided.
- Example legal-request.raise-from-mail.x.lena-sends-no-file: Given Lena is in the company. When Lena mails "Can legal review the reseller agreement?" with no file and no counterparty named, replies "Northwind Traders, their paper, no due date" to Clavia's ask, and replies "yes" to Clavia's reading. Then Clavia's first reply asks in one message who it is with, whether it is our paper or theirs, and whether there is a due date, and nothing is raised; after her "yes", RQ-2203 is raised as Get a contract drafted or reviewed, with the counterparty Northwind Traders, no documents and no due date; read back: the Intake list shows no RQ-2203 before her "yes", and the "request created" mail in Lena's thread asks for nothing.

#### legal-request.raise-from-mail.r.one-thing-one-request · A mail asking for one thing raises one request with all its files
**When** a mail asks for one thing, with one file or with several, **the system shall** raise one request that holds every file of the mail.
- Status: decided.
- Example legal-request.raise-from-mail.x.three-files-one-ask: Given Omar is in the company. When Omar mails "Please review the Northwind supply deal, their paper, no due date" with three files, the agreement, its schedule and a price list. Then one request, RQ-2204, is raised, holding all three files as documents; read back: RQ-2204's page lists three documents, and no other request was raised from the mail.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

#### legal-request.raise-from-mail.r.two-things-two-requests · A mail asking for two different things raises two requests
**When** a mail asks for two different things, **the system shall** raise two requests, each with its own details and its own files.
- Status: decided.
- Example legal-request.raise-from-mail.x.two-asks-in-one-mail: Given Omar is in the company. When Omar mails "Please review the attached Globex NDA, their paper, no due date. Also, can we use the Initech logo in our sales deck?" with Globex-NDA.pdf; Clavia's reading email lists the two asks and asks which of them Globex-NDA.pdf goes with; Omar replies "yes, the file is for the NDA". Then nothing is raised before Omar's reply; RQ-2205, Get a contract drafted or reviewed, holds Globex-NDA.pdf and the NDA ask; RQ-2206, Ask legal a question, holds the logo question and no file; read back: the Intake list shows both, each with Source Outlook and Omar as Submitted by.

#### legal-request.raise-from-mail.r.which-file-goes-with-which-ask · In a mail with two asks and files, Clavia asks the sender which file goes with which ask before raising
**When** a mail asks for two things or more and has files, **the system shall** ask the sender which file goes with which ask, in the same plain email as its reading and confirm, and raise the requests, each with the files the sender gave it, only once the sender has said which file goes where and confirmed; when a confirm does not say where the files go, **shall** ask once more, and when the next answer still does not say, **shall** raise the requests with each file on the ask that names it and any other file on the first request, and say so in the "request created" email.
- Status: decided; answered: q.legal-request-mail-which-file-goes-with-which-ask.
- Example legal-request.raise-from-mail.x.two-asks-in-one-mail: Given Omar is in the company. When Omar mails "Please review the attached Globex NDA, their paper, no due date. Also, can we use the Initech logo in our sales deck?" with Globex-NDA.pdf; Clavia's reading email lists the two asks and asks which of them Globex-NDA.pdf goes with; Omar replies "yes, the file is for the NDA". Then nothing is raised before Omar's reply; RQ-2205, Get a contract drafted or reviewed, holds Globex-NDA.pdf and the NDA ask; RQ-2206, Ask legal a question, holds the logo question and no file; read back: the Intake list shows both, each with Source Outlook and Omar as Submitted by.

#### legal-request.raise-from-mail.r.the-same-ask-twice-joins · A later mail about the same open ask joins the first request
**When** a later mail from the same sender asks about the same thing as one of their requests that is still open, and the sender confirms it, **the system shall** join it to that request as legal-request.join-channel-ask.r.the-same-ask-joins-the-first says, and **shall not** raise a second request.
- Status: decided; answered: q.legal-request-mail-the-same-ask-twice.
- Example legal-request.raise-from-mail.x.omar-asks-about-the-msa-again: Given RQ-2202, Omar's Globex MSA review, is still open. When Omar sends a new mail, not a reply, "Please also check the liability cap in the Globex MSA", and replies "yes" to Clavia's reading. Then no new request is raised; the mail is joined to RQ-2202 and Omar is told "Added to RQ-2202"; read back: the Intake list holds no new request, and RQ-2202's Activity shows Omar's line marked Outlook.

#### legal-request.raise-from-mail.r.goes-through-the-one-create-run · A mail's request is made by the one create run, called as the channel
**When** a mail's request is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, with source outlook or gmail, legal's shared address as `where`, and the mail thread as `thread`, so it takes a number, routing and an opening line like any request.
- Status: unknown; open: q.legal-request-channel-which-run-makes-the-request.
- Example legal-request.raise-from-mail.x.omar-sends-the-globex-msa: Given legal@acme.example is legal's shared address, on Gmail. When Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes". Then RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"; its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for; Globex-MSA.docx is its one document, and no draft is made from a template; read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. Each new document points at the new request, a first draft from the template picked on a mail ask on our template and a self-serve NDA draft included (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked, dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack); no other document is touched.
  - Rule [legal-request.raise-from-mail.r.only-the-mails-files-become-documents](../part-4-requests/legal-request/raise-from-mail.md) · Only the files attached to the mail become documents, beside a first draft from our template when the mail ask is on our template or a self-serve NDA (its words are above).
- **legal-request.l.submitter** (legal-request → unknown): **keep**. A sender matched to a platform user is pointed at and never written; a forwarded mail names its original sender.
  - Rule [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask](../part-4-requests/legal-request/match-channel-sender.md) (decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward): **When** a mail to legal's shared address forwards a mail somebody else wrote, **the system shall** take the original sender of the forwarded mail as the requester, match them by their address as any sender is, and copy the person who forwarded it on every mail Clavia sends in that thread.
- **legal-request.l.templates** (legal-request → legal-template): **keep**. On a mail ask on our template, the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the sender named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way); its copy becomes the first draft (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked), and a self-serve NDA's template is read the same way (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack).
  - Rule [legal-request.raise-from-mail.r.only-the-mails-files-become-documents](../part-4-requests/legal-request/raise-from-mail.md) · Only the files attached to the mail become documents, beside a first draft from our template when the mail ask is on our template or a self-serve NDA (its words are above).
  - Rule [legal-request.ask-for-missing-details.r.which-template](../part-4-requests/legal-request/ask-for-missing-details.md) (decided; answered: q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book): **When** the person says it is to be on our template and names none, **the system shall** work out from the ask and the replies its contract type, which side we are, its jurisdiction and its language, as Submit with AI does (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits); **shall** pick, among the Published templates only, the one that fits on all four, with no map of request types to template keys; **shall** name it on the confirm; and **shall** take it as the template the first draft comes from, from its last published version, as the form does; it asks no question for it.
  - Rule [legal-request.ask-for-missing-details.r.no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) (decided; answered: q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book): **When** the person says it is to be on our template, names none, and more than one Published template fits the ask's type, side, jurisdiction and language, or none does, **the system shall** name the ones that fit, or every Published template when none fits, in the thread and ask which one, and **shall** take the one named as the template the first draft comes from, from its last published version.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Submitted (kind.legal-activity-ev.submit). Triggers that listen: none.
- Clavia (kind.legal-activity-ev.clavia). Triggers that listen: none.
- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Submitted (kind.legal-activity-ev.submit); see [kind.legal-activity-ev.submit](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Clavia (kind.legal-activity-ev.clavia); see [kind.legal-activity-ev.clavia](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- **copy**: n/a, a request is never copied.
- **deleted-link**: [legal-request.join-channel-ask.r.how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) · The window is for as long as the first request is open (decided; answered: q.legal-request-channel-how-short-the-window-is).
- **empty-input**: [legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm](../part-4-requests/legal-request/raise-from-mail.md) · A contract ask that leaves out what is needed is asked for it before the confirm; one with no file is still raised (decided).
- **forwarded-mail**: [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask](../part-4-requests/legal-request/match-channel-sender.md) · A forwarded mail's requester is its original sender, with the forwarder in CC (decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward).
- **lands-where**: n/a, a request is filed in no folder; it lands in the Intake list and routing picks its owner.
- **outside**: [legal-request.raise-from-mail.r.raised-once-the-sender-confirms](../part-4-requests/legal-request/raise-from-mail.md) · A mail's request is raised only once the sender confirms (decided; answered: q.legal-request-mail-raises-with-no-confirm).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.raise-from-mail.r.goes-through-the-one-create-run](../part-4-requests/legal-request/raise-from-mail.md) · A mail's request is made by the one create run, called as the channel (unknown; open: q.legal-request-channel-which-run-makes-the-request).
- **part-done**: [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- **read-cap**: n/a, it reads the one mail and the one settings row, never a list.
- **same-time**: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- **server-check**: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- **time**: [legal-request.raise-from-mail.r.a-mail-with-no-due-date](../part-4-requests/legal-request/raise-from-mail.md) · A mail that gives no due date makes a request with none, and legal sets one later (decided; answered: q.legal-request-mail-a-mail-with-no-due-date).
- **who-may**: [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask](../part-4-requests/legal-request/match-channel-sender.md) · A forwarded mail's requester is its original sender, with the forwarder in CC (decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward).
- [legal-request.ask-for-missing-details.r.which-template](../part-4-requests/legal-request/ask-for-missing-details.md) · Our template: Clavia picks the Published template that fits the ask, and names it on the confirm (decided; answered: q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book).
- [legal-request.ask-for-missing-details.r.no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) · Our template, and several Published templates fit the ask or none does (decided; answered: q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book).
- [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- [legal-request.join-channel-ask.r.how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) · The window is for as long as the first request is open (decided; answered: q.legal-request-channel-how-short-the-window-is).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).

## 10. Open questions on the way

- [q.legal-request-channel-a-forged-sender](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, open): Matching is on the address the channel gives. A mail can claim any From address, and a webhook call can be made by anyone who finds its address. What is checked first? If no answer: wait.
- [q.legal-request-channel-missing-details-template-pick-after-the-templates-book](../part-4-requests/legal-request/ask-for-missing-details.md) (one-way door, answered): Two decided texts now disagree. This page says that in a Slack, Teams or mail thread Clavia picks the one template whose type matches the ask, from the create run's map of request types to template keys, and when none or several match it names the matching ones, or every template the form offers, and asks which. The Templates book (dec.2026-11-26.clavia-offers-the-template-that-fits, Hitansh Chandra) says the map goes, a template carries no request type, and Clavia offers the Published template that fits by type, side, jurisdiction and language, asking with a card when more than one could fit and saying so when none fits. Which holds for a typed thread? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-mail-no-template-for-a-self-serve-nda](../part-4-requests/legal-request/raise-from-mail.md) (one-way door, answered): Your words say Clavia does not start a mail's request from one of our contract templates. The create run today drafts a self-serve NDA (mutual, on our paper, the other side on the register, no file of theirs) from our template and leaves it for a person to send. Does a mail that meets that test get the draft? If no answer: wait.
- [q.legal-request-mail-raises-with-no-confirm](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): Your request of 2026-11-24 says a mail that says what is needed raises the request straight away, and Clavia does not wait for the person to confirm. Today a mail gets a reply first, by the kind of ask, and the request is raised only when the sender confirms by reply (Apoorva Ankit). Which holds? If no answer: wait.
- [q.legal-request-mail-the-same-ask-twice](../part-4-requests/legal-request/raise-from-mail.md) (one-way door, answered): Your request says one mail asking for two different things raises two requests. Apoorva Ankit ruled that a second ask from the same person about the same thing, while the first request is open, joins it instead of making a second one. How do the two fit? If no answer: wait.
- [q.legal-request-mail-who-is-the-requester-of-a-forward](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, answered): A mail to legal's shared address forwards a mail somebody else wrote. Who is the requester? If no answer: wait.
- [q.legal-request-channel-a-raise-that-fails](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The create run fails or times out while raising a channel ask. What does the person see? If no answer: a reply in the thread that it could not be raised, and saying yes again tries again.
- [q.legal-request-channel-how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) (two-way door, answered): A second ask joins the first only within a short window. How short, and does a closed request still take a join? If no answer: 48 hours from the first ask, and only while the first request is open.
- [q.legal-request-channel-missing-details-no-template-or-several-match](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says "ours" and names no template, and Clavia picks the template whose type matches the ask (your answer of 2026-11-27). What does Clavia do when no template the form offers matches the ask's type, or more than one does? If no answer: it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft.
- [q.legal-request-channel-missing-details-which-template](../part-4-requests/legal-request/ask-for-missing-details.md) (two-way door, answered): The person says the agreement is to be on our template. In a typed thread, how does Clavia learn which template? If no answer: it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.
- [q.legal-request-channel-which-run-makes-the-request](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): Which run makes a request from a channel ask? The book has one create run, legal-intake-settings.legal-intake-create-request, whose who_may already holds actor.channel. If no answer: the one create run, called as actor.channel, so the request is made like any other.
- [q.legal-request-mail-a-mail-with-no-due-date](../part-4-requests/legal-request/raise-from-mail.md) (two-way door, answered): A mail gives no due date. A Slack form with no due date makes a request with none, and every other request gets one stamped by the create run. Which does a mail get? If no answer: the due date the create run stamps on every request but the Slack form's; legal may change it.
- [q.legal-request-mail-what-type-each-kind-gets](../part-4-requests/legal-request/raise-from-mail.md) (two-way door, answered): Which request type does each of the two kinds get when it comes by mail? If no answer: Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form.
- [q.legal-request-mail-which-file-goes-with-which-ask](../part-4-requests/legal-request/raise-from-mail.md) (two-way door, answered): One mail asks for two things and has files. Each request gets its own files. How does Clavia tell which file belongs to which ask, and where does a file go that no ask names? If no answer: each file goes with the ask that names it; a file no ask names goes on the first request, and the "request created" mail says so.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

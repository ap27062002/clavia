---
id: book.answer-legal-request-ask-for-mail-details
kind: generated
title: What happens when someone does this: Ask for the details when a mail to legal does not say what is needed
status: generated
---

# What happens when: Ask for the details when a mail to legal does not say what is needed

Action `legal-request.ask-for-mail-details`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/ask-for-mail-details.md](../part-4-requests/legal-request/ask-for-mail-details.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Ask for the details kind on The situations Clavia writes an email for from legal's shared address; Channel (outside); the action Reply to a mail ask first, by its kind, and raise it once the sender confirms.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Somebody in the company mails legal's shared address and the
mail does not say what they need: "Hi legal, can you help?", a file with no words, or an empty mail.
Clavia replies in the same mail thread asking for the details, and raises nothing yet. Their reply
is taken as the ask, and from there it goes as every mail ask does: Clavia replies first and waits
on the sender's confirm (legal-request.reply-to-mail-ask), which Aashima Chopra kept in chat on
2026-11-24. It works the same in Outlook and Gmail. She asked for it on 2026-11-24.

(from [part-4-requests/legal-request/ask-for-mail-details.md](../part-4-requests/legal-request/ask-for-mail-details.md))

## 2. Rules it follows

#### legal-request.ask-for-mail-details.r.asks-for-the-details · A mail that does not say what is needed gets a reply asking for the details
**When** a mail to legal's shared address does not say what the sender needs, **the system shall** reply in the same mail thread asking for the details, and **shall** raise nothing yet.
- Status: decided.
- Example legal-request.ask-for-mail-details.x.omar-says-hi-legal: Given legal@acme.example is legal's shared address; Omar (omar@acme.example) is in the company. When Omar mails "Hi legal, can you help me with something?", gets Clavia's reply asking for the details, replies "Please review the attached Globex MSA, their paper, no due date" with Globex-MSA.docx, and replies "yes" to Clavia's reading. Then Clavia's first reply, a plain email it writes itself, asks for the details, and no request is raised; Omar's reply with the details gets the reading "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request."; his "yes" raises RQ-2210, with Globex-MSA.docx as its document; read back: the Intake list shows no request until Omar's "yes", and shows RQ-2210 after it.

#### legal-request.ask-for-mail-details.r.what-says-nothing · What counts as a mail that does not say what is needed
**When** a mail names no question, no agreement, no counterparty and no task for legal, in its subject or its words, **the system shall** count it as not saying what is needed; a file sent with no words counts too, and that file goes on the request the reply raises.
- Status: decided; answered: q.legal-request-mail-what-says-what-they-need.
- Example legal-request.ask-for-mail-details.x.a-file-with-no-words: Given Lena is in the company. When Lena mails legal@acme.example with Northwind.pdf and no subject or words, then replies "Please review this, it's the Northwind supply deal, their paper, no due date", then "yes". Then her first mail gets the ask for details, and nothing is raised; her reply gets Clavia's reading, and her "yes" raises RQ-2211, with Northwind.pdf from the first mail as its document; read back: RQ-2211's page lists Northwind.pdf.
- Example legal-request.ask-for-mail-details.x.omar-says-hi-legal: Given legal@acme.example is legal's shared address; Omar (omar@acme.example) is in the company. When Omar mails "Hi legal, can you help me with something?", gets Clavia's reply asking for the details, replies "Please review the attached Globex MSA, their paper, no due date" with Globex-MSA.docx, and replies "yes" to Clavia's reading. Then Clavia's first reply, a plain email it writes itself, asks for the details, and no request is raised; Omar's reply with the details gets the reading "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request."; his "yes" raises RQ-2210, with Globex-MSA.docx as its document; read back: the Intake list shows no request until Omar's "yes", and shows RQ-2210 after it.

#### legal-request.ask-for-mail-details.r.the-reply-is-the-request · The reply with the details is taken as the ask, and goes on as any mail ask
**When** the sender replies in the thread with the details, **the system shall** take the reply as the ask and read it as any mail ask is read (legal-request.reply-to-mail-ask.r.replies-first-by-kind), so the request is raised once the sender confirms.
- Status: decided; answered: q.legal-request-mail-raises-with-no-confirm.
- Example legal-request.ask-for-mail-details.x.omar-says-hi-legal: Given legal@acme.example is legal's shared address; Omar (omar@acme.example) is in the company. When Omar mails "Hi legal, can you help me with something?", gets Clavia's reply asking for the details, replies "Please review the attached Globex MSA, their paper, no due date" with Globex-MSA.docx, and replies "yes" to Clavia's reading. Then Clavia's first reply, a plain email it writes itself, asks for the details, and no request is raised; Omar's reply with the details gets the reading "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request."; his "yes" raises RQ-2210, with Globex-MSA.docx as its document; read back: the Intake list shows no request until Omar's "yes", and shows RQ-2210 after it.

#### legal-request.ask-for-mail-details.r.how-long-it-waits · The ask for details waits seven days
**While** Clavia's ask for details waits on a reply, **the system shall** take a reply in the thread as the details for seven days, and **shall** read a reply after that as a fresh mail.
- Status: decided; answered: q.legal-request-mail-how-long-the-ask-for-details-waits.
- Example legal-request.ask-for-mail-details.x.omar-replies-after-ten-days: Given Clavia asked Omar for the details on 1 December. When Omar replies in the same thread on 11 December "Please review the Globex MSA". Then his reply is read as a fresh mail ask, and gets Clavia's reading, since it says what he needs; read back: the Intake list shows no request until Omar replies "yes" to that reading.

#### legal-request.ask-for-mail-details.r.who-may-give-the-details · Somebody else in the company on the thread may give the details, and the sender stays the requester
**When** somebody in the company other than the sender, who is on the mail thread, replies with the details, **the system shall** take their reply as the ask and keep the sender as the requester, and **shall** write their reply on Activity under their own name without adding them to the request's deal team.
- Status: decided; answered: q.legal-request-mail-who-may-give-the-details.
- Example legal-request.ask-for-mail-details.x.lena-answers-for-omar: Given Omar mailed "Hi legal" with Lena (lena@acme.example) on copy, and Clavia asked for the details. When Lena replies to everyone "We need the Globex NDA reviewed" with Globex-NDA.pdf, and then "yes" to Clavia's reading. Then RQ-2213 is raised with Lena's details and Globex-NDA.pdf, and Omar stays the requester; read back: RQ-2213's Submitted by shows Omar, not Lena.

#### legal-request.ask-for-mail-details.r.made-from-its-template · The ask for details is written by Clavia in the plain email format
**When** Clavia asks for the details by mail, **the system shall** write the ask itself, in the plain email format (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), as one question in a sentence, or two or more as a numbered list.
- Status: decided.
- Example legal-request.ask-for-mail-details.x.omar-says-hi-legal: Given legal@acme.example is legal's shared address; Omar (omar@acme.example) is in the company. When Omar mails "Hi legal, can you help me with something?", gets Clavia's reply asking for the details, replies "Please review the attached Globex MSA, their paper, no due date" with Globex-MSA.docx, and replies "yes" to Clavia's reading. Then Clavia's first reply, a plain email it writes itself, asks for the details, and no request is raised; Omar's reply with the details gets the reading "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request."; his "yes" raises RQ-2210, with Globex-MSA.docx as its document; read back: the Intake list shows no request until Omar's "yes", and shows RQ-2210 after it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Ask for the details (kind.intake-mail-template.ask-for-details): the Ask for the details kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.ask-for-details](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's reply into a channel or a mail fails or times out. What happens?
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not (decided).
- **empty-input**: [legal-request.ask-for-mail-details.r.what-says-nothing](../part-4-requests/legal-request/ask-for-mail-details.md) · What counts as a mail that does not say what is needed (decided; answered: q.legal-request-mail-what-says-what-they-need).
- **outside**: [legal-request.ask-for-mail-details.r.asks-for-the-details](../part-4-requests/legal-request/ask-for-mail-details.md) · A mail that does not say what is needed gets a reply asking for the details (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.ask-for-mail-details.r.made-from-its-template](../part-4-requests/legal-request/ask-for-mail-details.md) · The ask for details is written by Clavia in the plain email format (decided).
- **read-cap**: n/a, it reads one mail, never a list.
- **same-time**: [legal-request.listen-to-outlook.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-outlook.md) · A message Outlook sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- **server-check**: n/a, started only by the mailbox listener inside the mail connection; nobody calls it from a browser.
- **time**: [legal-request.ask-for-mail-details.r.how-long-it-waits](../part-4-requests/legal-request/ask-for-mail-details.md) · The ask for details waits seven days (decided; answered: q.legal-request-mail-how-long-the-ask-for-details-waits).
- **who-may**: [legal-request.ask-for-mail-details.r.who-may-give-the-details](../part-4-requests/legal-request/ask-for-mail-details.md) · Somebody else in the company on the thread may give the details, and the sender stays the requester (decided; answered: q.legal-request-mail-who-may-give-the-details).
- **who-receives**: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not (decided).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.listen-to-outlook.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-outlook.md) · A message Outlook sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 10. Open questions on the way

- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-the-mail-reply-goes-to](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): A mail ask often has other people on To and Cc, some outside the company. Who gets Clavia's reply? If no answer: wait.
- [q.legal-request-mail-raises-with-no-confirm](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): Your request of 2026-11-24 says a mail that says what is needed raises the request straight away, and Clavia does not wait for the person to confirm. Today a mail gets a reply first, by the kind of ask, and the request is raised only when the sender confirms by reply (Apoorva Ankit). Which holds? If no answer: wait.
- [q.legal-request-mail-who-may-give-the-details](../part-4-requests/legal-request/ask-for-mail-details.md) (one-way door, answered): Clavia's ask for details goes to everyone on the mail. Somebody else in the company on the thread replies with the details. Is their reply taken, and who is the requester? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-mail-how-long-the-ask-for-details-waits](../part-4-requests/legal-request/ask-for-mail-details.md) (two-way door, answered): Clavia asks a sender for the details. For how long is their reply taken as the details? If no answer: seven days, the same as an ask in Slack, after which a reply is read as a fresh mail.
- [q.legal-request-mail-what-says-what-they-need](../part-4-requests/legal-request/ask-for-mail-details.md) (two-way door, answered): When does a mail count as not saying what the sender needs, so Clavia asks for the details instead of raising a request? If no answer: it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

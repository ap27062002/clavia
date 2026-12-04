---
id: book.answer-legal-request-post-request-created-message
kind: generated
title: What happens when someone does this: Post the one standard "request created" message, in the thread or in the form's direct message
status: generated
---

# What happens when: Post the one standard "request created" message, in the thread or in the form's direct message

Action `legal-request.post-request-created-message`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/post-request-created-message.md](../part-4-requests/legal-request/post-request-created-message.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Request created kind on The situations Clavia writes an email for from legal's shared address; the action Raise a request from a channel ask, and reply in the thread with its number and link; the action Submit the Slack or Teams request form and raise the request from it; the action Raise a request from a mail to legal's shared address once the sender confirms.
- **Its own rules:** 21 (19 decided, 2 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Once a request is made from Slack, Clavia posts one standard
"request created" message: in the thread the ask came from, also when a person started in a channel thread and finished on the
form, or, for a request made straight from the Slack form, in the person's
direct message with Clavia (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread). It shows the request's number and key details and links to the
request's requester view. The thread stays joined to the request
(legal-request.save-channel-thread). It is the message legal-request.raise-from-channel.r.replies-with-the-number-and-a-link
names, given one standard shape by Nishtha Sharma's request of 2026-11-21, section 4.

**By mail, the same message is a "request created" mail** (Aashima Chopra's request of 2026-11-24,
section 3). Clavia sends it in the same mail thread, to everyone on the mail. It names the number in
its body, gives the key details and View Request ↗, and lists every request when one mail raised
several. It asks for nothing (see legal-request.ask-for-missing-details.r.mail-asks-too).

**Since 2026-12-01 every mail Clavia sends is a plain email, written freely** (Nishtha Sharma's doc,
pm:request-2026-12-01-plain-email-format.md, which wins over the 2026-11-24 email rules). There are
no templates: kinds-intake-mail-template.md lists only the situations Clavia writes for. The format,
the shape and what an email never holds are this page's rules for every mail
(dec.2026-12-01.emails-are-plain-and-written-freely). The subject is the requester's own
(dec.2026-12-01.the-email-subject-is-left-as-sent), and every email about a request links to it
(dec.2026-12-01.every-email-about-a-request-links-to-it).

(from [part-4-requests/legal-request/post-request-created-message.md](../part-4-requests/legal-request/post-request-created-message.md))

## 2. Rules it follows

#### legal-request.post-request-created-message.r.one-standard-message · Every request made from Slack gets one standard request-created message
**When** a request is made from a Slack ask or from the Slack form, **the system shall** post one standard "request created" message, the same in shape whichever way the request was raised.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.where-it-goes · In the thread the ask came from, or in the direct message for a form with no channel message
**When** the request-created message is posted, **the system shall** post it in the same thread the ask came from, also when the person started in a channel thread and then filled in the Slack form from Clavia's two options; only for a request made straight from the Slack form, with no channel message to start from, **shall** it post it in the person's direct message with Clavia.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.number-key-details-and-a-link · It shows the number and the key details, and links to the requester view
**When** the request-created message is posted, **the system shall** show the request's number and its key details, and **shall** link to the request's requester view.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.

#### legal-request.post-request-created-message.r.which-key-details · The key details are the title, the type, who has it, the status and the due date
**When** the request-created message shows the key details, **the system shall** show the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one.
- Status: decided; answered: q.legal-request-channel-which-key-details-the-message-shows.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.the-only-message-with-an-action · It is the only message in the thread with an action on it
**When** the request-created message is posted, **the system shall** put the one action of the thread on it, the link to the requester view, and **shall** put no action on any message Clavia posts in that thread after it; the two options and the confirm before it have no buttons, in Slack since 2026-11-28 and in Teams since 2026-11-30, offering the form as a link and asking for a typed yes or no (dec.2026-11-28.four-slack-messages-are-plain, dec.2026-11-30.teams-boxes-only-what-slack-boxes).
- Status: decided; answered: q.legal-request-channel-the-only-message-with-an-action.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.

#### legal-request.post-request-created-message.r.a-link-the-asker-cannot-open · A sender with no user gets the message with no link
**When** the request's sender has no platform user, **the system shall** post the request-created message with no link for them, and the person keeps hearing of the request through the joined thread.
- Status: decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open.
- Example legal-request.post-request-created-message.x.dan-has-no-user: Given Dan (dan@partner.example) has no platform user; RQ-2141 was raised from his thread. When the request-created message is posted. Then Dan's thread shows the message with the key details and no link; read back: Sam's later message to Dan reaches Dan's thread.

#### legal-request.post-request-created-message.r.holds-only-what-everyone-may-see · The request-created message holds only what everyone may see
**When** the request-created message is posted in Slack, **the system shall** hold in it what legal-request.post-request-created-message.r.which-key-details says and nothing more: the title and the type are the asker's own ask, and the rest is on the requester view, so it fits what everyone may see as it is.
- Status: decided; answered: q.legal-request-channel-does-the-created-message-fit-the-sharing-rule.
- Example legal-request.post-request-created-message.x.rq-2140-after-the-sharing-rule: Given RQ-2140, an NDA with Acme, was just raised from Priya's thread in #deal-acme. When the request-created message is posted. Then it shows Request, Type, Status, Assigned to and Due date, as before; read back: the message holds Priya's own title and type and nothing else that the requester view of RQ-2140 does not show.

#### legal-request.post-request-created-message.r.by-mail-in-the-same-thread · A request raised from a mail gets a "request created" email in the same thread
**When** a request is raised from a mail, **the system shall** send the "request created" email as a reply in the same mail thread, naming the request's number in its body, usually in the opening sentence, giving the key details legal-request.post-request-created-message.r.which-key-details names as **Label:** value bullets, and View Request ↗ on its own line.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.the-only-mail-with-the-link · Every email about an existing request ends with View Request ↗; other links say what they open
**When** Clavia sends an email about a request that exists, **the system shall** put View Request ↗, in those words with the arrow and nothing added, on its own line before the sign-off, linking to the request; **shall** give any other link words that say what it opens, never click here or a bare URL; and **shall** link only to a URL it actually has, naming a page it has no link for in plain text or leaving it out.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.the-subject-holds-the-number · Clavia keeps the requester's subject exactly as sent, and never adds the request number
**When** Clavia sends an email in a mail thread, **the system shall** keep the subject exactly as the requester sent it, with the mail client's usual RE:, and **shall not** add the request number or anything else to it; the number goes in the body.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.
- Example legal-request.post-request-created-message.x.two-requests-one-mail: Given one mail of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question). When the "request created" mail is sent. Then one email goes, with RQ-2205 and RQ-2206 each under its own bold heading with its key details and its own View Request ↗, and the subject as Omar sent it; read back: Omar's thread holds one "request created" mail, not two.

#### legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing · The "request created" mail asks for what the request is missing
**When** a request raised from a mail is missing something its kind needs (a file, or the counterparty's name), **the system shall** list each missing item in the "request created" mail and ask the requester to reply with it.
- Status: removed.
- Example legal-request.post-request-created-message.x.rq-2203-is-missing-two-things: Given Lena's mail "Can legal review the reseller agreement?" had no file and named no counterparty, and RQ-2203 was raised. When the "request created" mail is sent. Then it lists two missing items, the agreement's file and the counterparty's name, and asks Lena to reply with them; read back: after Lena replies with Reseller.docx and "Northwind Traders", RQ-2203's page shows the document and the counterparty Northwind Traders.

#### legal-request.post-request-created-message.r.one-mail-for-several-requests · One mail that raised several requests gets one email, each request under its own bold heading
**When** one mail raised two requests or more, **the system shall** send one "request created" email in which each request has its own bold heading, its number and name, its own details and its own View Request ↗, never two requests under one heading.
- Status: decided.
- Example legal-request.post-request-created-message.x.two-requests-one-mail: Given one mail of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question). When the "request created" mail is sent. Then one email goes, with RQ-2205 and RQ-2206 each under its own bold heading with its key details and its own View Request ↗, and the subject as Omar sent it; read back: Omar's thread holds one "request created" mail, not two.

#### legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link · A mail sender with no account in the app gets the link too
**When** the requester of a request raised from a mail has no account in the app, **the system shall** still put View Request ↗ in every email about the request, and they sign in to open it.
- Status: decided; answered: q.legal-request-mail-a-sender-with-no-account-gets-the-link.
- Example legal-request.post-request-created-message.x.ken-has-no-account: Given Ken (ken@acme.example) is in the company and has no account in the app; RQ-2208 was raised from his mail. When the "request created" mail is sent. Then it holds View Request ↗, linking to RQ-2208's requester view, as every later email about RQ-2208 does; read back: Ken opens the link, signs in, and sees what he is permitted to see of RQ-2208.

#### legal-request.post-request-created-message.r.every-mail-is-made-from-a-template · Every email Clavia sends is written freely to fit the situation, in one plain format, with no fixed template
**When** Clavia sends any email from legal's mailbox, **the system shall** write it for what was actually asked and what actually happened, in its own words, in the plain format of legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail, and **shall not** pick a fixed template or copy fixed wording; the kinds of kinds-intake-mail-template.md are only the situations it writes for.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail · Outlook and Gmail get the same plain format: a few tags only, no styling, and always a plain-text version
**When** Clavia sends an email from Outlook or from Gmail, **the system shall** use only the tags p, br, strong, ul, ol, li and a, with no CSS, tables, images (logos included), buttons, custom fonts or colours, and **shall** always send a plain-text version beside it, with numbered items as 1., 2., bullets as -, details as Label: value and links as their words followed by the address in brackets.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.where-templates-live · Removed: the templates were to be fixed in the app, their wording taken from the prototype
**When** Clavia makes a mail from a template, **the system shall** read the template fixed in the app, its look and wording taken from the prototype once it is there, and **shall** offer no admin a way to edit it.
- Status: removed; answered: q.legal-request-mail-where-templates-live.

#### legal-request.post-request-created-message.r.the-shape-of-an-email · An email opens with a greeting and the point, ends with View Request ↗ and a sign-off, and has nothing after it
**When** Clavia writes an email, **the system shall** use only the parts it needs, in this order: Hi and the first name on its own line, or Dear and the first name for somebody outside the company; one opening sentence with the answer, the outcome or the one thing needed; the body; the next step, when there is one; View Request ↗ when a request exists; then Kind regards, and the legal team's name, or, when a lawyer writes, their name and title; and **shall** put nothing after the sign-off, no footer, logo, disclosure or Sent by Clavia.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.how-an-email-is-formatted · Questions are numbered, facts are Label: value bullets, and text stays short and plain
**When** Clavia writes an email, **the system shall** put two questions or more as a numbered list and one as a sentence; put questions about several requests under each request's bold name; ask only what is still missing, confirming answered ones in one line, and say when details may be skipped; give facts about a request as **Label:** value bullets, with Not given or Not assigned yet for an unknown, dates as Friday, 18 December and money as $50,000; give each request its own bold heading, details and View Request ↗; show a change as before → after; put parallel points as bullets and steps in order as a numbered list, keeping a list to about 7 items and putting a longer one in an attachment or behind a link; use bold only for labels and request names, with no colour, italics for meaning, capitals or emoji; and keep sentences short, paragraphs to 3 sentences at most, with a blank line between parts, in a plain, warm voice.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.
- Example legal-request.post-request-created-message.x.two-requests-one-mail: Given one mail of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question). When the "request created" mail is sent. Then one email goes, with RQ-2205 and RQ-2206 each under its own bold heading with its key details and its own View Request ↗, and the subject as Omar sent it; read back: Omar's thread holds one "request created" mail, not two.

#### legal-request.post-request-created-message.r.what-an-email-never-holds · An email gives no legal advice, invents nothing and asks nothing already answered
**When** Clavia writes an email, **the system shall not** give legal advice or approve a specific clause, quote, logo or deviation; **shall not** invent a request number, lawyer, date, value, document or link; **shall not** ask again what the thread already answered; and **shall not** guess about things outside legal, such as IT, HR, facilities or finance.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2202-by-mail: Given Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam. When the "request created" mail is sent. Then Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number; it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer; Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗; read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts.

#### legal-request.post-request-created-message.r.where-the-teams-card-goes · In Teams, the card goes as a reply to the post, in the 1:1 chat, or for a form with no channel message in the person's 1:1 chat with Clavia
**When** a request is raised from Teams, **the system shall** post its request-created card as a reply to the post in a channel, also when the person started there and then filled in the form from Clavia's two options, and in the chat itself for a 1:1 chat, also when the person filled in the form from Clavia's two options there.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2301-in-teams: Given in her 1:1 chat with Clavia, Priya opens the request form from Clavia's option and submits it, asking legal a question with no due date. When RQ-2301 is raised. Then Priya's 1:1 chat with Clavia gets one card, RQ-2301 created, with Request, Type, Status New and Assigned to Not assigned yet, no Due date as the request has none, the View button, and a last short line saying to use Reply on the card to add anything; no Teams channel gets anything; read back: View opens RQ-2301's requester view; the card is the only message in her chat with a button on it.

#### legal-request.post-request-created-message.r.the-teams-card · The Teams card shows the number and key details, links to the requester view, and is the only card with an action
**When** the request-created card is posted in Teams, **the system shall** show the request's number and its key details (legal-request.post-request-created-message.r.which-key-details), Due date among them when the request has one, link to the request's requester view in Clavia, end with a short line saying to use Reply on it to add anything when it is posted in a 1:1 chat and with no such line when it is a reply to a channel post, and be the only card in the conversation with an action on it from then on; the link follows legal-request.post-request-created-message.r.a-link-the-asker-cannot-open as in Slack.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2301-in-teams: Given in her 1:1 chat with Clavia, Priya opens the request form from Clavia's option and submits it, asking legal a question with no due date. When RQ-2301 is raised. Then Priya's 1:1 chat with Clavia gets one card, RQ-2301 created, with Request, Type, Status New and Assigned to Not assigned yet, no Due date as the request has none, the View button, and a last short line saying to use Reply on the card to add anything; no Teams channel gets anything; read back: View opens RQ-2301's requester view; the card is the only message in her chat with a button on it.
- Example legal-request.post-request-created-message.x.rq-2302-in-teams-with-a-due-date: Given in her 1:1 chat with Clavia, Priya submits the request form asking for an NDA review due Friday, 18 December. When RQ-2302 is raised. Then Priya's 1:1 chat with Clavia gets one card, RQ-2302 created, with Request, Type, Status New, Assigned to Not assigned yet and Due date Friday, 18 December, and the View button; read back: View opens RQ-2302's requester view, which shows the same due date.
- Example legal-request.post-request-created-message.x.a-channel-card-has-no-reply-line: Given Omar posts an ask in the Teams channel Contracts desk and confirms with yes. When RQ-2303 is raised. Then the card RQ-2303 created goes as a reply to Omar's post, with its fields and the View button, and no line about Reply; read back: a reply Omar writes under his post goes to RQ-2303, as every reply in that thread does.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Request created (kind.intake-mail-template.request-created): the Request created kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.request-created](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a message is posted once per request; nothing is copied.
- **deleted-link**: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) · A sender with no user gets the message with no link (decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open).
- **empty-input**: [legal-request.post-request-created-message.r.which-key-details](../part-4-requests/legal-request/post-request-created-message.md) · The key details are the title, the type, who has it, the status and the due date (decided; answered: q.legal-request-channel-which-key-details-the-message-shows).
- **message-that-cannot-be-posted**: [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails](../part-4-requests/legal-request/raise-from-channel.md) · A request is made, and the reply with its number fails (unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out).
- **outside**: [legal-request.post-request-created-message.r.one-standard-message](../part-4-requests/legal-request/post-request-created-message.md) · Every request made from Slack gets one standard request-created message (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.post-request-created-message.r.number-key-details-and-a-link](../part-4-requests/legal-request/post-request-created-message.md) · It shows the number and the key details, and links to the requester view (decided).
- **read-cap**: n/a, it reads the one request just made.
- **same-time**: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- **server-check**: n/a, started only by the raising runs inside the channel connection; nobody calls it from a browser.
- **time**: n/a, posted when the request is made.
- **who-may**: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) · A sender with no user gets the message with no link (decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open).
- **who-receives**: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails](../part-4-requests/legal-request/raise-from-channel.md) · A request is made, and the reply with its number fails (unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 10. Open questions on the way

- [q.legal-request-channel-a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): The message links to the requester view, and that page lets in only the people its own who-may rule names. A sender the workspace has no user for (Apoorva Ankit ruled such asks are taken) cannot open it. What does that sender get? If no answer: wait.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-does-the-created-message-fit-the-sharing-rule](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): Your 2026-11-23 words let Clavia share in Slack what is on the request's requester view. The request-created message shows the title, the type, who in legal has it, the status and the due date. The requester view names the number, the date sent, the due date, who has it and whether legal waits on the requester; the title and the type are not in that list. Does the message already fit your words? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-the-mail-reply-goes-to](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): A mail ask often has other people on To and Cc, some outside the company. Who gets Clavia's reply? If no answer: wait.
- [q.legal-request-mail-a-sender-with-no-account-gets-the-link](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): Your words say the "request created" mail has a link to the request's requester view. Nishtha Sharma ruled on 2026-11-21 that a sender with no user in the app gets the request-created message with no link, and on 2026-11-23 that the message to view more in Clavia carries its link for every asker, who signs in. A mail sender in the company with no account: does their "request created" mail have the link? If no answer: wait.
- [q.legal-request-mail-where-templates-live](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): Every mail Clavia sends is made from a template, one per kind of mail, and their look and wording will be added later. Where are the templates kept: fixed in the app, or stored so a legal admin can change their wording later? If no answer: wait.
- [q.legal-request-channel-the-only-message-with-an-action](../part-4-requests/legal-request/post-request-created-message.md) (two-way door, answered): The request-created message is to be the only message in the thread with an action on it. Before the request exists, the same thread may already hold Clavia's two options (one of which, Fill in the request form, has to be a button, since Slack opens a form only from a press) and the confirm before raising. Which messages may carry an action? If no answer: from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.
- [q.legal-request-channel-which-key-details-the-message-shows](../part-4-requests/legal-request/post-request-created-message.md) (two-way door, answered): The request-created message shows the request number and its key details. Which details? If no answer: the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

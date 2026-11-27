---
who: Aashima Chopra
date: 2026-11-24
kind: request
part: part-4-requests
feature: feat.intake-channels
source: said in chat, on top of the email workflow of Intake part 2 (feature-intake-channels.md, legal-request.reply-to-mail-ask, legal-request.listen-to-outlook, legal-request.listen-to-gmail)
authority: Aashima Chopra is a PM for this request (said in chat 2026-11-24, "Me (Aashima), as PM"). Her words decide what is new here. Where they change an earlier decision (Apoorva Ankit's, Nishtha Sharma's or Harshal Kotti's), the change is a one-way question with these words as the recommended option, answered by a PM on a card; the earlier decision stands until then
---

# Request: on top of the email workflow - asking legal by email, what Clavia reads, request created, updates, questions both ways, other cases and email templates

The PM's words, as given:

On top of the email workflow in the PRD, I want to add the features below. They work the same way in Outlook and Gmail, and the same way as the Slack workflow; only the channel is different.
Already in the PRD for Outlook, so not repeated here. Gmail works the same way:

* legal has one shared email address that people send requests to. A legal admin connects it to Clavia;
* automatic replies (such as out-of-office), emails that couldn't be delivered, and Clavia's own emails are ignored. The same email is only handled once;
* Clavia replies to everyone on the email;
* a request raised from an email shows where it came from: Outlook or Gmail;
* Clavia only tells the requester what they can see on their own view of the request.

1. Asking legal by email

* Anyone in the company can email legal's shared address to ask for something.
* If the email doesn't say what they need, Clavia replies asking for the details. Their reply is taken as the request.
* If the email already says what they need, Clavia raises the request straight away.
* Every email that asks for something raises a request. Clavia doesn't wait for the person to confirm.

2. What Clavia reads from the email

Clavia works out which of two kinds of request it is.
Ask legal a question

* Details: required. Taken from the email.
* Due date: optional, if the email gives one.
* Attachment: optional. Any file attached to the email.
* The title is written from the details.
* The full details become the request's details and its AI summary.

Get a contract drafted or reviewed

* The same details as Submit New Request in the app:
   * request title: written from what the email asks for;
   * documents: the files attached to the email;
   * counterparty name: read from the email;
   * counterparty address: optional, if the email gives one.
* If the email gives a due date or any other details, they are added to the request too.
* Only the attached files become documents. Clavia doesn't start from one of our contract templates.
* If something is missing, for example no file is attached or no counterparty is named, the request is still raised. The "request created" email asks for what's missing, and the requester's reply adds it to the request.

One email, one or more requests

* One email asking for one thing, with one file: one request with that file.
* One email asking for one thing, with several files: one request with all the files.
* One email asking for two different things: two requests, each with its own details and its own files.

3. Request created

* Clavia replies in the same email thread to say the request is created.
* The email shows the request number and its key details.
* It has a link to the request's requester view. It's the only email in the thread with a link like this.
* The request number goes in the subject line, so every later email in the thread is added to the same request.
* If one email raised several requests, one "request created" email lists all of them.

4. Updates to the requester

* Every update that appears on the request's requester view in Intake is emailed in the thread.
* Nothing that isn't on the requester view is emailed. Internal notes and internal steps stay in the app.
* Examples of updates. This list isn't complete: anything else that appears on the requester view, now or later, is emailed here as well.
   * the request being picked up;
   * the request moving forward;
   * messages and questions from legal to the requester;
   * documents and new versions legal shares, with the file attached;
   * the request being completed or cancelled.
* Each update is one line saying what happened, plus at most one plain sentence.
* The same update is never emailed twice.

5. Legal asks the requester a question

* Legal can ask the requester something at any stage of the request.
* There are two ways, and they work the same:
   * an Activity comment that @-mentions the requester;
   * the request's Message [Requester] action.
* The question goes to:
   * the requester's email thread;
   * the requester view.
* Attachments on the comment go with it.
* A comment without the requester's @-mention is an internal note and never leaves the app.

6. The requester answers

* The requester answers by replying in the same thread.
* The reply lands on the request's Activity, marked as from Outlook or Gmail. Clavia confirms in the thread that it was passed on.
* A file in a reply is added to the request.
* If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request.
* If someone else copied on the thread replies to everyone, their reply lands on the request's Activity under their own name.

7. Other cases

* Not a legal matter: Clavia replies saying who to ask instead. No request is raised.
* A forwarded email: the person who forwarded it is the requester, not the person who first wrote it.
* Someone outside the company emails legal's shared address: Clavia replies once, saying the address is only for people in the company and asking them to go through their contact in the company. No request is raised.

8. Email templates

* Every email Clavia sends is made from a template.
* There is one template for each kind of email, for example the "request created" email, or an update to the requester.
* Each template has fixed wording and layout, with spaces for the request's own details: for example the requester's name, the request number, the lawyer's name and the status. Clavia fills these in when it sends the email.
* The same templates are used for Outlook and Gmail. The emails are formatted, with bold text, tables and links.
* The subject line has the request number once a request exists.
* The look and wording of each template will be added later.

---
id: book.answer-legal-request-submit-slack-form
kind: generated
title: What happens when someone does this: Submit the Slack or Teams request form and raise the request from it
status: generated
---

# What happens when: Submit the Slack or Teams request form and raise the request from it

Action `legal-request.submit-slack-form`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/submit-slack-form.md](../part-4-requests/legal-request/submit-slack-form.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Open the Slack request form, from Slack's create shortcut or from Clavia's option; the action Open the request form inside Teams, from Clavia's option.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 18 (15 decided, 3 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.request → keep; legal-request.l.submitter → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). The person submits the Slack request form
(legal-request.open-slack-form). The request is made by the one create run, as for every channel
ask, with source Slack. Uploaded files become the request's documents, and a chosen template becomes
its first draft. Then Clavia posts the request-created message in the channel thread the form was opened from, when
the person started there, or else in the person's direct message with Clavia
(legal-request.post-request-created-message), and that thread or direct message is the request's thread
(legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm,
dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread).

Two of Nishtha Sharma's words met a decision of Apoorva Ankit's, and she answered both on cards on
2026-11-21. The form raises at once, with no reading shown and no confirm, because the fields are the
person's own words (dec.2026-11-21.the-slack-form-raises-at-once); every other doorway still says what
it read and waits. A form with no due date makes a request with no due date, and legal sets one later
(dec.2026-11-21.a-form-with-no-due-date-has-none); a channel ask or a mail raised with none has none too
(dec.2026-11-27.a-channel-ask-with-no-due-date-has-none, legal-request.raise-from-mail.r.a-mail-with-no-due-date).

(from [part-4-requests/legal-request/submit-slack-form.md](../part-4-requests/legal-request/submit-slack-form.md))

## 2. Rules it follows

#### legal-request.submit-slack-form.r.submitting-raises-the-request · Submitting the form raises the request, with no reading shown
**When** the person submits the Slack request form, **the system shall** raise the request at once, with no reading shown and no confirm asked, because the fields are the person's own words.
- Status: decided; answered: q.legal-request-channel-the-form-raises-without-a-reading.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.goes-through-the-one-create-run · The form's request is made by the one create run, as the channel
**When** the form's request is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, with source slack, so it takes a number, a type, routing and an opening thread like any request.
- Status: unknown; open: q.legal-request-channel-which-run-makes-the-request.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-question-gets-a-title-from-its-details · Ask legal a question gets a title made from its details
**When** an Ask legal a question form is submitted, **the system shall** generate the request's title from the details.
- Status: decided.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-questions-details-are-its-detail-and-summary · Ask legal a question keeps its full details as the request's details and its AI summary
**When** an Ask legal a question form is submitted, **the system shall** store the full details as the request's details and as its AI summary.
- Status: decided.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-contract-form-is-stored-like-new-request · Get a contract drafted or reviewed is stored as New Request in the app stores it
**When** a Get a contract drafted or reviewed form is submitted, **the system shall** store its title, its template or paper, its counterparty's name, and the counterparty's address and details when given, in the same fields New Request in the app writes.
- Status: decided.
- Example legal-request.submit-slack-form.x.priya-asks-for-an-nda: Given Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA. When she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits. Then RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA; 28 November is kept as the date Priya asked for; read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab.

#### legal-request.submit-slack-form.r.uploaded-files-become-documents · Files uploaded on the form become the request's documents
**When** the form is submitted with uploaded files, an attachment or their paper, **the system shall** add each file to the request as one of its documents.
- Status: decided.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft · A chosen template becomes the request's first draft
**When** the form is submitted with one of our templates chosen, **the system shall** make the request's first draft from that template's last published version (legal-template.r.drafts-come-from-the-published-version).
- Status: decided.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-request.submit-slack-form.x.priya-asks-for-an-nda: Given Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA. When she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits. Then RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA; 28 November is kept as the date Priya asked for; read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab.

#### legal-request.submit-slack-form.r.no-due-date-means-none · A form with no due date makes a request with no due date
**When** the form is submitted with no due date, **the system shall** make the request with no due date, stamping none in the create run and flooring none in routing, and legal sets one later.
- Status: decided; answered: q.legal-request-channel-a-form-with-no-due-date.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.no-due-date-on-the-list · A request with no due date shows No due date, sorts last, and is never overdue
**While** a request has no due date, **the system shall** show No due date in the Due column of legal's list, sort it after every dated request when the list is sorted by due date, and never count it as overdue until legal sets a date.
- Status: decided; answered: q.legal-request-channel-a-request-with-no-due-date-on-the-list.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-given-due-date-is-the-date-asked-for · A due date given on the form is the date the person asked for
**When** the form is submitted with a due date, **the system shall** keep it as the date the person asked for, as needed-by, and the due date is the later of it and the rule's floor, as for every request (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored).
- Status: decided; answered: q.legal-request-channel-where-the-forms-due-date-goes.
- Example legal-request.submit-slack-form.x.priya-asks-for-an-nda: Given Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA. When she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits. Then RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA; 28 November is kept as the date Priya asked for; read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab.

#### legal-request.submit-slack-form.r.what-type-each-kind-gets · Ask legal a question is Advice; a contract form's type is read off its fields
**When** the form is submitted, **the system shall** give an Ask legal a question form the type Advice, and give a Get a contract drafted or reviewed form the type the create run reads off its fields, as it does for New Request.
- Status: decided; answered: q.legal-request-channel-what-type-a-form-gets.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.
- Example legal-request.submit-slack-form.x.priya-asks-for-an-nda: Given Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA. When she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits. Then RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA; 28 November is kept as the date Priya asked for; read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab.

#### legal-request.submit-slack-form.r.a-question-with-no-details-is-refused · Ask legal a question with no details is not submitted
**If** an Ask legal a question form is submitted with Details empty or blank, **then the system shall** keep the form open, mark Details as required, and raise nothing.
- Status: decided.
- Example legal-request.submit-slack-form.x.no-details: Given Priya picked Ask legal a question. When she presses Submit with Details holding only spaces. Then the form stays open and Details is marked as required; read back: the Intake list shows no new request.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.a-file-the-request-cannot-hold · A file a document cannot be made from is named back to the person
**If** a file on the form is not one a request's document can be made from, **then the system shall** raise the request without it and say in the request-created message which file did not come in.
- Status: decided; answered: q.legal-request-channel-a-form-file-the-request-cannot-hold.
- Example legal-request.submit-slack-form.x.a-pdf-of-their-paper: Given Priya picked Get a contract drafted or reviewed and uploaded their paper as a PDF of the Globex MSA. When she submits, and a document cannot be made from the PDF. Then RQ-2162 is made without the file, and the request-created message says the Globex MSA PDF did not come in; read back: RQ-2162's Documents tab is empty.

#### legal-request.submit-slack-form.r.a-template-gone-by-submit · A template archived or deleted while the form was open is named back to the person
**If** the template the person chose is Archived or deleted by the time the form is submitted, **then the system shall** keep the form open, say the template is no longer available, and raise nothing. The New Request form in the app does the same (legal-request.r.a-picked-template-that-is-gone).
- Status: decided; answered: q.legal-request-channel-a-form-template-that-is-gone.
- Example legal-request.submit-slack-form.x.the-template-is-gone: Given Priya chose MSA on the open form, and Sam then deleted the MSA template. When Priya submits. Then the form stays open and says MSA is no longer available; read back: the Intake list shows no new request.
- Example legal-request.submit-slack-form.x.the-template-is-archived: Given Priya chose Mutual NDA on the open Teams form, and Roger then archived Mutual NDA. When Priya submits. Then the form stays open and says Mutual NDA is no longer available; read back: the Intake list shows no new request, and Mutual NDA is no longer in the form's template list when Priya opens it again.
- Example legal-request.submit-slack-form.x.priya-asks-for-an-nda: Given Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA. When she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits. Then RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA; 28 November is kept as the date Priya asked for; read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab.

#### legal-request.submit-slack-form.r.one-submission-makes-one-request · One submission makes one request, however often it is pressed or delivered
**When** the same form submission reaches the app twice, by a double press or a second delivery, **the system shall** make one request and post one request-created message.
- Status: unknown; open: q.legal-request-channel-a-form-submitted-twice.
- Example legal-request.submit-slack-form.x.pressed-twice: Given Priya filled in Ask legal a question. When Slack delivers her submission twice. Then one request, RQ-2163, is made, and one request-created message is posted; read back: the Intake list shows RQ-2163 once.

#### legal-request.submit-slack-form.r.a-failed-submit-says-so · A submit whose create run fails says so, and leaves nothing
**When** the create run fails or does not answer, **the system shall** leave no request, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says, and **shall** tell the person in their direct message with Clavia that the request was not raised, with the form's words so they can submit again.
- Status: unknown; open: q.legal-request-channel-a-form-that-fails.
- Example legal-request.submit-slack-form.x.the-create-run-fails: Given Priya filled in Ask legal a question, and the create run times out. When the submission ends with no answer from the run. Then Clavia tells Priya in her direct message that the request was not raised, with her words, and she may submit again; read back: the Intake list shows no half-made request.

#### legal-request.submit-slack-form.r.the-submitter-is-who-submitted · The request's submitter is the person who submitted the form
**When** the form is submitted, **the system shall** set the request's submitter, and the person its opening line is written as, to the person who submitted it, matched to a user by address as on every doorway, and kept as a name and an address when no user has it.
- Status: decided; answered: q.legal-request-channel-who-may-use-the-form.
- Example legal-request.submit-slack-form.x.priya-asks-a-question: Given Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question. When she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits. Then RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document; RQ-2160 has no due date; Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia; read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx.

#### legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way · The Teams form is submitted as the Slack form is: it raises at once, with no confirm card
**When** a person submits Clavia's request form inside Teams, **the system shall** raise the request straight away by the rules of this page, with no confirm card: its uploaded files become its documents, a chosen template becomes its first draft, and with no due date it has none, which legal sets later; its source is Teams, and its request-created card goes where legal-request.post-request-created-message.r.where-the-teams-card-goes says: in the post or chat the form was opened from.
- Status: decided.
- Example legal-request.submit-slack-form.x.priya-submits-in-teams: Given Priya opened the form from Clavia's option in her 1:1 chat with Clavia and picked Get a contract drafted or reviewed. When she submits the title "Northwind order form", Their paper with Northwind-order-form.docx, the counterparty Northwind, and no due date. Then RQ-2303 is raised at once, with no confirm card, Source Teams, Northwind-order-form.docx as its document and no due date; read back: the Intake list shows RQ-2303 with No due date, and Priya's 1:1 chat with Clavia holds its request-created card.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. Each new document points at the new request; no other document is touched.
  - Rule [legal-request.submit-slack-form.r.uploaded-files-become-documents](../part-4-requests/legal-request/submit-slack-form.md) · Files uploaded on the form become the request's documents (its words are above).
- **legal-request.l.submitter** (legal-request → unknown): **keep**. A matched sender's platform user is pointed at and never written; a sender no user has is kept as a name and an address, and nothing is pointed at (dec.2026-11-21.anybody-in-the-workspace-may-use-the-form).
  - Rule [legal-request.open-slack-form.r.who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) (decided; answered: q.legal-request-channel-who-may-use-the-form): **When** anybody in the connected Slack workspace opens the form, **the system shall** open it for them, match them to a user by address as legal-request.match-channel-sender does for every other doorway, and keep them as a name and an address when no user has it.
- **legal-request.l.templates** (legal-request → legal-template): **keep**. The chosen template is pointed at and never written; its last published version becomes the first draft.
  - Rule [legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft](../part-4-requests/legal-request/submit-slack-form.md) · A chosen template becomes the request's first draft (its words are above).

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

- **call-fails**: [legal-request.submit-slack-form.r.a-failed-submit-says-so](../part-4-requests/legal-request/submit-slack-form.md) · A submit whose create run fails says so, and leaves nothing (unknown; open: q.legal-request-channel-a-form-that-fails).
- **copy**: n/a, a request is never copied.
- **deleted-link**: [legal-request.submit-slack-form.r.a-template-gone-by-submit](../part-4-requests/legal-request/submit-slack-form.md) · A template archived or deleted while the form was open is named back to the person (decided; answered: q.legal-request-channel-a-form-template-that-is-gone).
- **empty-input**: [legal-request.submit-slack-form.r.a-question-with-no-details-is-refused](../part-4-requests/legal-request/submit-slack-form.md) · Ask legal a question with no details is not submitted (decided).
- **lands-where**: n/a, a request is filed in no folder; it lands in the Intake list and routing picks its owner.
- **outside**: [legal-request.submit-slack-form.r.submitting-raises-the-request](../part-4-requests/legal-request/submit-slack-form.md) · Submitting the form raises the request, with no reading shown (decided; answered: q.legal-request-channel-the-form-raises-without-a-reading).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.submit-slack-form.r.goes-through-the-one-create-run](../part-4-requests/legal-request/submit-slack-form.md) · The form's request is made by the one create run, as the channel (unknown; open: q.legal-request-channel-which-run-makes-the-request).
- **part-done**: [legal-request.submit-slack-form.r.a-file-the-request-cannot-hold](../part-4-requests/legal-request/submit-slack-form.md) · A file a document cannot be made from is named back to the person (decided; answered: q.legal-request-channel-a-form-file-the-request-cannot-hold).
- **read-cap**: n/a, it reads the one settings row and the one chosen template, by key.
- **same-time**: [legal-request.submit-slack-form.r.one-submission-makes-one-request](../part-4-requests/legal-request/submit-slack-form.md) · One submission makes one request, however often it is pressed or delivered (unknown; open: q.legal-request-channel-a-form-submitted-twice).
- **server-check**: [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md). Open question: The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter?
- **time**: [legal-request.submit-slack-form.r.no-due-date-means-none](../part-4-requests/legal-request/submit-slack-form.md) · A form with no due date makes a request with no due date (decided; answered: q.legal-request-channel-a-form-with-no-due-date).
- **who-may**: [legal-request.open-slack-form.r.who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) · Anybody in the connected workspace may open the form (decided; answered: q.legal-request-channel-who-may-use-the-form).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.open-slack-form.r.who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) · Anybody in the connected workspace may open the form (decided; answered: q.legal-request-channel-who-may-use-the-form).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-a-form-submitted-twice](../part-4-requests/legal-request/submit-slack-form.md) (one-way door, open): Slack can deliver one form submission twice, and a person can press twice. How is the second known? If no answer: wait.
- [q.legal-request-channel-a-form-with-no-due-date](../part-4-requests/legal-request/submit-slack-form.md) (one-way door, answered): Every request today gets a due date when it is made - the create run stamps it as so many working days after the ask arrived, and routing makes it the later of that and the date asked for (legal-request.f.due, feat.intake-triage.scope.due-date). Nishtha Sharma's request says a form with no due date makes a request with none, and legal sets it later. That would be the one kind of request with no due date, on the list, in sorting and in overdue. Which holds? If no answer: wait.
- [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, open): The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter? If no answer: wait.
- [q.legal-request-channel-the-form-raises-without-a-reading](../part-4-requests/legal-request/submit-slack-form.md) (one-way door, answered): The Slack form is a sixth way in beside the five doorways settled on 2026-11-20, and on every one of those Clavia says what it read and waits for the person to let it stand (Apoorva Ankit's ruling). Nishtha Sharma's request says submitting the form raises the request. A submitted form is the person's own words, field by field, so a reading has nothing to show. Does the form raise at once? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-may-use-the-form](../part-4-requests/legal-request/open-slack-form.md) (one-way door, answered): Who may open and submit the Slack request form? Every doorway already takes an ask from anybody the channel can name, matched by address, with no user needed. If no answer: wait.
- [q.legal-request-channel-a-form-file-the-request-cannot-hold](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, answered): A request's documents are Word files today (legal-document.add takes only a .docx). The Slack form takes an attachment, or their paper, of any kind. What happens to a PDF or an image? If no answer: the request is raised without it, and the request-created message names the file that did not come in.
- [q.legal-request-channel-a-form-template-that-is-gone](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, answered): The person chose a template on the open form, and it was deleted before they submitted. What happens? If no answer: the form stays open, says the template is no longer there, and raises nothing.
- [q.legal-request-channel-a-form-that-fails](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, open): The create run fails or times out on a form submission. What does the person see? If no answer: a direct message from Clavia that the request was not raised, with their words, so they can submit again.
- [q.legal-request-channel-a-request-with-no-due-date-on-the-list](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, answered): You answered that a Slack form with no due date makes a request with no due date, and legal sets one later. It is the one kind of request with none. How does legal's list show it, where does it sort when sorted by due date, and can it be overdue? If no answer: the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date.
- [q.legal-request-channel-what-type-a-form-gets](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, answered): Which request type does each of the form's two kinds get? If no answer: Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is.
- [q.legal-request-channel-where-the-forms-due-date-goes](../part-4-requests/legal-request/submit-slack-form.md) (two-way door, answered): A person sets a due date on the Slack form. Is that the date they asked for, which routing then floors as it does today, or the request's due date as given? If no answer: the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request.
- [q.legal-request-channel-which-run-makes-the-request](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): Which run makes a request from a channel ask? The book has one create run, legal-intake-settings.legal-intake-create-request, whose who_may already holds actor.channel. If no answer: the one create run, called as actor.channel, so the request is made like any other.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

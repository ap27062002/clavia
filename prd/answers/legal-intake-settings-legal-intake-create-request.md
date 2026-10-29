---
id: book.answer-legal-intake-settings-legal-intake-create-request
kind: generated
title: What happens when someone does this: Submit a request to legal
status: generated
---

# What happens when: Submit a request to legal

Action `legal-intake-settings.legal-intake-create-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/legal-intake-create-request.md](../part-9-settings/legal-intake-settings/legal-intake-create-request.md).

## In short

- **Who may:** Requester (`actor.requester`), Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Clavia (`actor.clavia`).
- **Started from:** "Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs" on New request form (bottom right of the dialog. The control is still here, but what it reaches changed: it now calls the agent team's `Legal Intake | Create Request`, not the retired `intake.create_request` the named action page describes); the Comparison kind on Legal document kinds; the Document kind on Legal document kinds; the Clavia, end to end kind on Who handles a legal request; the Clavia first, then a lawyer kind on Who handles a legal request; the A lawyer kind on Who handles a legal request; the Ours kind on Whose paper a legal request is on; the Theirs kind on Whose paper a legal request is on; the Advice kind on Legal request paths; the Draft kind on Legal request paths; the Notice kind on Legal request paths; the Review kind on Legal request paths; the Sign kind on Legal request paths; the Chat kind on Where a legal request arrived from; the Form kind on Where a legal request arrived from; the Gmail kind on Where a legal request arrived from; the Jira kind on Where a legal request arrived from; the Manual kind on Where a legal request arrived from; the Outlook kind on Where a legal request arrived from; the Salesforce kind on Where a legal request arrived from; the ServiceNow kind on Where a legal request arrived from; the Slack kind on Where a legal request arrived from; the Teams kind on Where a legal request arrived from; the Advice kind on Legal request types; the Contract review kind on Legal request types; the Drafting kind on Legal request types; the NDA kind on Legal request types; the Privacy kind on Legal request types; the Signature kind on Legal request types; the Termination kind on Legal request types; the Counterparty kind on Who a legal request waits on; the Legal kind on Who a legal request waits on; the Requester kind on Who a legal request waits on; the Addendum kind on Legal template kinds; the Agreement kind on Legal template kinds; the Letter kind on Legal template kinds; the Order form kind on Legal template kinds; Clavia (agent).
- **Where the code starts it:** `screen.request-form.submit`.
- **Its own rules:** 12 (6 decided, 6 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-request.l.templates → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Intake | Create Request` makes a request from the New request form, or sends the assistant's chat draft to legal. It reads the type and the path, takes the next number from the settings row's counter, and writes the first two lines of the thread. Since LB-113 the app calls it through `Legal Intake | Create Request (gated)`, which then runs `Legal Intake | Route Request` on the new row, so the routing rules are run on the server and a route the screen sends is ignored; since LB-93 that wrapper also takes back a run that breaks part way. The assistant's own submit tool still calls `Legal Intake | Create Request` directly, so a chat draft submitted there is not routed this way. Its page sits under legal-intake-settings because it writes that row's counter. It took over from the retired create and route pages (chg.2026-10-29.intake-moves-to-legal-objects); the rules the PM decided on those follow below with new ids.

(from [part-9-settings/legal-intake-settings/legal-intake-create-request.md](../part-9-settings/legal-intake-settings/legal-intake-create-request.md))

## 2. Rules it follows

#### legal-intake-settings.legal-intake-create-request.r.claims-the-next-number · Each request takes the next number from the counter
**When** a request is submitted, **the system shall** take the settings row's next number by compare-and-set, trying up to three times, move the counter on by one, and name the request RQ- and that number.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.two-at-once: Given the counter reads 1060, and Roger and Mia submit at the same moment. When both runs take a number. Then one request is RQ-1060 and the other RQ-1061, because the second compare-and-set sees the counter moved and tries again; neither is routed twice.

#### legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path · The type is given or read from the words, and the type picks the path
**When** a request is submitted, **the system shall** keep the type it is given if it is one of the seven, or else read it from the words, and pick the path: advice for Advice, notice for Termination, sign for Signature, review for their paper, and draft otherwise; it starts New at the first rung.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.

#### legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits · The first routing rule that fits decides the owner, the handling and the due date
**When** a request is submitted, **the system shall** take the first routing rule that is on and whose conditions all fit, or leave it unassigned for a lawyer under the name No routing rule fits when none fits, and store who has it, how Clavia handles it, the rule's name, and a due date that many working days on, at five in the afternoon in the settings time zone. The screen's own route is not used.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.

#### legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready · A chat draft goes to legal only when nothing blocks it
**If** the draft sent is not a draft any more, or still lacks something that blocks it, **then the system shall** refuse and say what blocks it; **when** it is sent, **it shall** clear its missing list and mark it ready.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.a-review-with-no-document: Given Roger's chat draft is a contract review on their paper, with no document attached. When the assistant sends it to legal. Then the run refuses with Before it can go to legal and names their document; the draft stays a draft.

#### legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked · Anybody signed in may submit, and is recorded as the person who asked
**When** a request is submitted, **the system shall** record the signed-in person as the person who asked, unless the ask names somebody else, and **shall** run no role test.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.

#### legal-intake-settings.legal-intake-create-request.r.writes-two-lines · Submitting writes two lines: the ask and the routing
**When** a request is submitted, **the system shall** write two thread lines: the person who asked submitting it, and the routing line that names the rule. Create Request's own first routing line is taken out once Route Request has written the real one.
- Status: today.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.

#### legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind · A run that cannot finish leaves nothing stored
**If** a submission breaks part way, after something is already stored, **then the system shall** take back all of it — the request, its documents, its lines and its number — and tell the person it failed. Today the gated wrapper does this: it deletes the documents and lines that run wrote and the request it made, puts a submitted draft back as it was, and gives the number back when no later submission has taken the next one; a number claimed by a run that stopped before its row was stored is not given back.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.a-failed-run: Given RQ-1060 has been stored and its number taken. When the thread lines fail to write. Then the request is undone and no number is used up; Roger is told the submission failed, and submits again.

#### legal-intake-settings.legal-intake-create-request.r.a-date-the-person-asked-for-must-be-captured · A date the person asked for is resolved to a working day and kept as theirs
**When** somebody asking gives a date, **the system shall** fix it to one working day at the moment of submitting, so next week becomes a date, and keep it as theirs. Today the draft keeps the date in `neededBy`, and the due date is the rule's working days alone.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.next-week: Given on Wednesday the 28th Ana asks for it next week, and the rule that fits counts two working days. When the request is submitted. Then next week is resolved there and then to a definite working day, Thursday the 5th; the due date is the 5th, the later of the two, and its source is the person who asked; had Ana asked for tomorrow, the due date would be the rule's, and its source would still say she asked.

#### legal-intake-settings.legal-intake-create-request.r.the-rules-days-are-a-floor · The rule's working days are a floor the person who asked may exceed and never undercut
**While** the person who asked has named a date, **the system shall** store the later of that date and the matched rule's working days, and record the person who asked as the due source even when the floor overrode their date; **when** nobody named one, it shall store the rule's days with the rule as the source. Today the run stores the rule's days and writes no due source at all.
- Status: decided; open: q.obj-lb-request-due-source-hides-the-real-origin.
- Example legal-intake-settings.legal-intake-create-request.x.next-week: Given on Wednesday the 28th Ana asks for it next week, and the rule that fits counts two working days. When the request is submitted. Then next week is resolved there and then to a definite working day, Thursday the 5th; the due date is the 5th, the later of the two, and its source is the person who asked; had Ana asked for tomorrow, the due date would be the rule's, and its source would still say she asked.

#### legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request · A request already routed is not routed again by accident
**If** routing is asked for again on a request it has already placed, **then the system shall** refuse and store nothing, unless a person asks for it again on purpose. Today Route Request sets `triaged` and refuses a second run without `again`; the gated wrapper runs it once per submission, without `again`, and Create Request never sets `triaged`, so the first run is never refused.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.two-at-once: Given the counter reads 1060, and Roger and Mia submit at the same moment. When both runs take a number. Then one request is RQ-1060 and the other RQ-1061, because the second compare-and-set sees the counter moved and tries again; neither is routed twice.

#### legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported · A threshold that is not a number is caught at the builder and at the run
**When** somebody saves a routing rule whose value limit is not a number, **the system shall** refuse the save, and **when** a submission meets such a limit saved earlier, **it shall** name the rule and the value in its message. Today a value that is not a number fits nothing, silently.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.fifty-thousand-in-words: Given a rule saved earlier has a yearly value threshold written as fifty thousand in words. When a request is submitted with a deal value. Then the run names that rule and the value it could not read; nobody is left with a rule that reads as on and fits nothing.

#### legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status · Routing gives a request an owner and a handling and leaves its status New
**When** a rule gives a request an owner and a handling, **the system shall** leave its status New, and Clavia or the assignee moves it on: see legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work and legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand.
- Status: decided.
- Example legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper: Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The new request gets its first two thread lines.
  - Rule [legal-intake-settings.legal-intake-create-request.r.writes-two-lines](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Submitting writes two lines: the ask and the routing (its words are above).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. The templates picked are named on the request and are not changed.
  - Rule [legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · The type is given or read from the words, and the type picks the path (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Comparison (kind.legal-document-kind.comparison): the Comparison kind on Legal document kinds. Home: [kind.legal-document-kind.comparison](../part-4-requests/kinds-legal-document-kind.md).
- Document (kind.legal-document-kind.document): the Document kind on Legal document kinds. Home: [kind.legal-document-kind.document](../part-4-requests/kinds-legal-document-kind.md).
- Clavia, end to end (kind.legal-request-handling.ai): the Clavia, end to end kind on Who handles a legal request. Home: [kind.legal-request-handling.ai](../part-4-requests/kinds-legal-request-handling.md).
- Clavia first, then a lawyer (kind.legal-request-handling.ai-then-lawyer): the Clavia first, then a lawyer kind on Who handles a legal request. Home: [kind.legal-request-handling.ai-then-lawyer](../part-4-requests/kinds-legal-request-handling.md).
- A lawyer (kind.legal-request-handling.lawyer): the A lawyer kind on Who handles a legal request. Home: [kind.legal-request-handling.lawyer](../part-4-requests/kinds-legal-request-handling.md).
- Ours (kind.legal-request-paper.ours): the Ours kind on Whose paper a legal request is on. Home: [kind.legal-request-paper.ours](../part-4-requests/kinds-legal-request-paper.md).
- Theirs (kind.legal-request-paper.theirs): the Theirs kind on Whose paper a legal request is on. Home: [kind.legal-request-paper.theirs](../part-4-requests/kinds-legal-request-paper.md).
- Advice (kind.legal-request-pipe.advice): the Advice kind on Legal request paths. Home: [kind.legal-request-pipe.advice](../part-4-requests/kinds-legal-request-pipe.md).
- Draft (kind.legal-request-pipe.draft): the Draft kind on Legal request paths. Home: [kind.legal-request-pipe.draft](../part-4-requests/kinds-legal-request-pipe.md).
- Notice (kind.legal-request-pipe.notice): the Notice kind on Legal request paths. Home: [kind.legal-request-pipe.notice](../part-4-requests/kinds-legal-request-pipe.md).
- Review (kind.legal-request-pipe.review): the Review kind on Legal request paths. Home: [kind.legal-request-pipe.review](../part-4-requests/kinds-legal-request-pipe.md).
- Sign (kind.legal-request-pipe.sign): the Sign kind on Legal request paths. Home: [kind.legal-request-pipe.sign](../part-4-requests/kinds-legal-request-pipe.md).
- Chat (kind.legal-request-source.chat): the Chat kind on Where a legal request arrived from. Home: [kind.legal-request-source.chat](../part-4-requests/kinds-legal-request-source.md).
- Form (kind.legal-request-source.form): the Form kind on Where a legal request arrived from. Home: [kind.legal-request-source.form](../part-4-requests/kinds-legal-request-source.md).
- Gmail (kind.legal-request-source.gmail): the Gmail kind on Where a legal request arrived from. Home: [kind.legal-request-source.gmail](../part-4-requests/kinds-legal-request-source.md).
- Jira (kind.legal-request-source.jira): the Jira kind on Where a legal request arrived from. Home: [kind.legal-request-source.jira](../part-4-requests/kinds-legal-request-source.md).
- Manual (kind.legal-request-source.manual): the Manual kind on Where a legal request arrived from. Home: [kind.legal-request-source.manual](../part-4-requests/kinds-legal-request-source.md).
- Outlook (kind.legal-request-source.outlook): the Outlook kind on Where a legal request arrived from. Home: [kind.legal-request-source.outlook](../part-4-requests/kinds-legal-request-source.md).
- Salesforce (kind.legal-request-source.salesforce): the Salesforce kind on Where a legal request arrived from. Home: [kind.legal-request-source.salesforce](../part-4-requests/kinds-legal-request-source.md).
- ServiceNow (kind.legal-request-source.servicenow): the ServiceNow kind on Where a legal request arrived from. Home: [kind.legal-request-source.servicenow](../part-4-requests/kinds-legal-request-source.md).
- Slack (kind.legal-request-source.slack): the Slack kind on Where a legal request arrived from. Home: [kind.legal-request-source.slack](../part-4-requests/kinds-legal-request-source.md).
- Teams (kind.legal-request-source.teams): the Teams kind on Where a legal request arrived from. Home: [kind.legal-request-source.teams](../part-4-requests/kinds-legal-request-source.md).
- Advice (kind.legal-request-type.advice): the Advice kind on Legal request types. Home: [kind.legal-request-type.advice](../part-4-requests/kinds-legal-request-type.md).
- Contract review (kind.legal-request-type.contract-review): the Contract review kind on Legal request types. Home: [kind.legal-request-type.contract-review](../part-4-requests/kinds-legal-request-type.md).
- Drafting (kind.legal-request-type.drafting): the Drafting kind on Legal request types. Home: [kind.legal-request-type.drafting](../part-4-requests/kinds-legal-request-type.md).
- NDA (kind.legal-request-type.nda): the NDA kind on Legal request types. Home: [kind.legal-request-type.nda](../part-4-requests/kinds-legal-request-type.md).
- Privacy (kind.legal-request-type.privacy): the Privacy kind on Legal request types. Home: [kind.legal-request-type.privacy](../part-4-requests/kinds-legal-request-type.md).
- Signature (kind.legal-request-type.signature): the Signature kind on Legal request types. Home: [kind.legal-request-type.signature](../part-4-requests/kinds-legal-request-type.md).
- Termination (kind.legal-request-type.termination): the Termination kind on Legal request types. Home: [kind.legal-request-type.termination](../part-4-requests/kinds-legal-request-type.md).
- Counterparty (kind.legal-request-waiting-on.counterparty): the Counterparty kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.counterparty](../part-4-requests/kinds-legal-request-waiting-on.md).
- Legal (kind.legal-request-waiting-on.legal): the Legal kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.legal](../part-4-requests/kinds-legal-request-waiting-on.md).
- Requester (kind.legal-request-waiting-on.requester): the Requester kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.requester](../part-4-requests/kinds-legal-request-waiting-on.md).
- Addendum (kind.legal-template-kind.addendum): the Addendum kind on Legal template kinds. Home: [kind.legal-template-kind.addendum](../part-3-templates/kinds-legal-template-kind.md).
- Agreement (kind.legal-template-kind.agreement): the Agreement kind on Legal template kinds. Home: [kind.legal-template-kind.agreement](../part-3-templates/kinds-legal-template-kind.md).
- Letter (kind.legal-template-kind.letter): the Letter kind on Legal template kinds. Home: [kind.legal-template-kind.letter](../part-3-templates/kinds-legal-template-kind.md).
- Order form (kind.legal-template-kind.order-form): the Order form kind on Legal template kinds. Home: [kind.legal-template-kind.order-form](../part-3-templates/kinds-legal-template-kind.md).

History types it writes, and the triggers that listen to them:

- Submitted (kind.legal-activity-ev.submit). Triggers that listen: none.
- Clavia (kind.legal-activity-ev.clavia). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.itself](../part-4-requests/legal-activity/00-about.md): the line itself: this thing is the request's history. Copies: legal-activity.f.who · legal-activity.f.what · legal-activity.f.to · legal-activity.f.msg · legal-activity.f.rule · legal-activity.f.mentions · dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Name readable after the target is deleted: yes, for ever: the line keeps the person map, the sentence and the words it was written with. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a member's name stays and only free text is masked once the request is done. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- [legal-request.history.thread](../part-4-requests/legal-request/00-about.md): one or more legal-activity rows per write, of a kind from kind.legal-activity-ev. Submitting copies the person who asked in as who acted; a field change puts the new value into the words of the line. Copies: legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title · legal-request.f.counterparty-name · legal-request.f.deal-name · dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Name readable after the target is deleted: yes, for ever: the thread row keeps the person map and the words it copied, and under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a name stays and only free text is masked once the request is done. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- [legal-intake-settings.history.none](../part-9-settings/legal-intake-settings/00-about.md): none about the settings row: moving the counter on writes no line of its own, and the lines a submission writes are the request's (legal-request.history.thread). The store marks the object auditable, and what the platform's own audit keeps is not read here. Copies: none. Name readable after the target is deleted: n/a: nothing is copied. Kept for: n/a: nothing is written.
- A person's history row of type Submitted (kind.legal-activity-ev.submit); see [kind.legal-activity-ev.submit](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Clavia (kind.legal-activity-ev.clavia); see [kind.legal-activity-ev.clavia](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, a second ask is a second request; nothing is copied.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
- **outside**: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper](../part-9-settings/legal-intake-settings/legal-intake-create-request.md). Given Roger is signed in and fills the form for a mutual NDA on our paper; the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days. When Roger presses Submit Request. Then the request is an NDA on the draft path, New, at the first rung; Roger is the person who asked, and nobody checked his role; Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon; the thread has two lines: Roger's submission, and Clavia's routing line.
- **part-done**: [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · A run that cannot finish leaves nothing stored (decided).
- **same-time**: [legal-intake-settings.legal-intake-create-request.r.claims-the-next-number](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Each request takes the next number from the counter (today).
- **time**: [legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · The first routing rule that fits decides the owner, the handling and the due date (today).
- **who-may**: [legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Anybody signed in may submit, and is recorded as the person who asked (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-due-source-hides-the-real-origin](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, open): The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded? If no answer: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

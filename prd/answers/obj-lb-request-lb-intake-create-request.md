---
id: book.answer-obj-lb-request-lb-intake-create-request
kind: generated
title: What happens when someone does this: Submit a request
status: generated
---

# What happens when: Submit a request

Action `obj-lb-request.lb-intake-create-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md).

## In short

- **Who may:** Requester (`actor.requester`), Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Channel (`actor.channel`).
- **Started from:** the Event kind on Request activity kinds; the Default, nobody asked kind on Where a due date came from; the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from; the Gmail kind on Where an ask arrived from; the Jira kind on Where an ask arrived from; the Manual kind on Where an ask arrived from; the Outlook kind on Where an ask arrived from; the Salesforce kind on Where an ask arrived from; the ServiceNow kind on Where an ask arrived from; the Slack kind on Where an ask arrived from; the Teams kind on Where an ask arrived from; the Advice kind on Request types; the Contract review kind on Request types; the Drafting kind on Request types; the NDA kind on Request types; the Privacy kind on Request types; the Signature kind on Request types; the Termination kind on Request types.
- **Where the code starts it:** `screen.request-form.submit`.
- **Its own rules:** 12 (2 decided, 10 removed).
- **Linked things it reaches:** 5 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request.l.counterparty → keep; obj-lb-request.l.deal → keep; obj-lb-request.l.submitter → keep; obj-lb-request.l.thread → keep; obj-lb-request.l.thread-message → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**This page is retired, and the automation it describes is not.** `LB | intake.create_request` is
still in the repo, still at saved version 3, and still the version the platform holds live
(`be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "workflowVersion"`). Not a node
of it changed. What changed is the caller: Submit Request now reaches
`Legal Intake | Create Request` instead
(`fe:data/intakeActions.ts "LB-72: Intake writes go to the agent team"`), so nothing in the app
starts this run any more. Taking it off disk is a later ticket that has not happened
(`fe:data/automationTypes.ts "the Legal Intake set and LB-74 deletes them"`).

So `status: removed` here means **no screen starts this run now** — it does not mean the automation
was deleted. Anybody who opens the workflow folder will find it, and that is the expected state
rather than a stale book. The submit path Intake uses now is
`legal-intake-settings.legal-intake-create-request`, under
chg.2026-10-29.intake-moves-to-legal-objects, and the two rules below that a person settled are
carried onto that page under new ids, so nothing here is the only copy of a decision.

The automation behind it is `LB | intake.create_request`, at saved version 3
(`be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json:6`), which is the version the platform
has live (`be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json:25`). So every quote below is
from the definition that runs.

Somebody fills the short form in and presses Submit Request, or a channel hands an ask in. One automation then does the whole of it: it works out who is filing, checks the payload, picks the next request number, derives the pipeline and the stage, stores the row, stores any attached document with a first version, puts the submission on the activity thread, and finishes by checking the details and running the routing rules.

(from [part-4-requests/obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md))

## 2. Rules it follows

#### obj-lb-request.lb-intake-create-request.r.makes-the-row · The automation decides the number, the pipeline and the opening stage
**When** an ask is submitted, **the system shall** number it one above the highest RQ- number stored or above the allocator's floor of 1037, whichever is greater, derive the pipeline from the type and the paper, and store the row at stage Intake, status New, not triaged.
- Status: removed.
- Example obj-lb-request.lb-intake-create-request.x.nda-on-our-paper: Given RQ-1051 is the highest request number in use; Ana is a requester on the legal team, and picks our mutual NDA template on the form. When Ana presses Submit Request with the title "Northwind Ltd — NDA". Then the row is stored as RQ-1052, in the draft pipeline, at stage Intake with stage index zero; its status is New and it is not yet triaged; Ana is taken to the new request's page.

#### obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload · A payload the object cannot hold is refused before anything is written
**If** the title or the type is missing, or no submitter is given and no acting member could be resolved to stand in for one, or the title is longer than five hundred characters, or the type, source, paper, team or urgent value is not one the object declares, or an attachment is not an object, carries no title, or has a side that is neither ours nor theirs, or a due date is given that is neither blank nor zero and is not a whole number of milliseconds, **then the system shall** refuse, gather every fault into one message and write no row at all.
- Status: removed; answered: q.obj-lb-request-create-due-zero.
- Example obj-lb-request.lb-intake-create-request.x.no-title: Given a channel hands in an ask with no title, a type of banana, and one attachment with no title of its own. When the create automation is called with it. Then nothing is stored: no request, no document, no activity row; the message names all three faults in one line, the attachment's by its place in the list.
- Example obj-lb-request.lb-intake-create-request.x.no-submitter-and-no-actor: Given a connector calls the create automation with no submitter and no acting member it could resolve. When the call is made. Then the run refuses and stores nothing; the message says a submitter is required and that no acting member could be resolved to stand in for one; no request is stored with an empty submitter, which the record marks as required.

#### obj-lb-request.lb-intake-create-request.r.requester-files-for-themselves · A requester may only file for themselves
**If** the acting member's role is requester and the submitter given is not that same member, **then the system shall** refuse and write no row; for anybody else the submitter defaults to the acting member.
- Status: removed.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` was given the same test in its own words under LB-84, and lost it again in its version 5 (dec.2026-10-31.intake-people-are-platform-users). Since dec.2026-11-02.no-member-records the retired resolver no longer applies this test either: it reads no member row, and refuses only a caller who is not signed in. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.lb-intake-create-request.x.files-for-somebody-else: Given Ana is a requester on the legal team; Tom is another member. When Ana calls the create automation with Tom as the submitter. Then the run refuses and stores nothing; the message says a requester may only file for themselves and names the member she tried to file for.

#### obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from · A date the caller gives wins over the provisional one
**When** the caller gives a due date above zero, **the system shall** store that date and record the due source as the requester; **when** the date is missing, blank or zero, it shall store a provisional date of one working day for an urgent ask and five working days otherwise, at five in the afternoon London time, and record the due source as the default, so a caller that sends zero meaning the epoch gets a date it did not ask for under a source saying nobody asked. That is the settled behaviour, not a defect: zero means no date, and the connector contract is where callers are told so.
- Status: removed; answered: q.obj-lb-request-create-due-zero.
- Example obj-lb-request.lb-intake-create-request.x.provisional-due-date: Given it is Thursday and the ask is not marked urgent; the form sends no due date, because it has no date field. When the ask is submitted. Then the due date is the fifth working day after today, at five in the afternoon London time; the due source is recorded as the default, so nothing says the person who asked chose it.
- Example obj-lb-request.lb-intake-create-request.x.due-of-zero: Given a connector sends a due date of zero, meaning either the epoch or no date at all. When the ask is submitted. Then the run does not refuse, because a zero skips the date test altogether; the request carries the provisional date, with the due source recorded as the default; the detail check then reports a date as still missing, because the source is not the requester.

#### obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again · A number already taken is given up and a new one taken
**If** the number it picked is already in use by the time it writes, **then the system shall** read the numbers in use again, take the next one after the highest, and store the row under that number, so two asks submitted at once never share a number.
- Status: removed.
- Example obj-lb-request.lb-intake-create-request.x.two-at-once: Given RQ-1051 is the highest number in use; Ana and Tom both press Submit Request in the same second. When both runs pick RQ-1052. Then one run stores RQ-1052; the other reads the numbers again and stores RQ-1053; neither person is shown an error.

#### obj-lb-request.lb-intake-create-request.r.stores-each-attachment · Each attachment becomes a document with a first version
**When** documents come in with the ask, **the system shall** store one document row for each, in the order given, with a first version holding its name and its text, and shall mark whose paper each one is on.
- Status: removed.
- Example obj-lb-request.lb-intake-create-request.x.their-paper-attached: Given Tom drags one Word file onto Their paper on the form. When Tom presses Submit Request. Then one document row is stored for that file, marked as the other side's paper; a first version is stored under it, holding the file name; the request's paper is stored as theirs, so it walks the review ladder and not the draft one.

#### obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing · The row is checked and routed in the same run
**When** the row is stored, **the system shall** check its details and then run the routing rules over it, and **if** either of those does not finish, **then it shall** still return the new request and say in its message what was left undone.
- Status: removed; answered: q.obj-lb-request-create-half-done.
- Example obj-lb-request.lb-intake-create-request.x.routing-did-not-finish: Given RQ-1060 has just been stored. When the routing step fails while the detail check has already written what is missing. Then RQ-1060 exists, with its missing details recorded, and triaged still false; it has no owner, no handling and keeps its provisional due date; the message says routing did not complete, and the person is not told the request failed.

#### obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind · A run that cannot finish leaves no request anybody can see
**The system shall** write the request last, after its documents, their versions and the thread entry, so **if** any step before that fails, **then** no request exists for anybody to find and there is nothing half-made to undo; it shall tell the person the submission failed, and no rollback is needed because nothing reachable was ever written.
- Status: removed; answered: q.obj-lb-request-create-undo-is-achievable.
- Example obj-lb-request.lb-intake-create-request.x.a-failed-run-is-undone: Given a submission has stored one document, its first version and the thread entry, and has not yet written the request. When the step that writes the request fails. Then no request row exists, so nothing of the attempt appears on the list or on any view; the document, the version and the thread entry are orphans with no request to reach them, and nothing undoes them; Ana is told the submission failed, and submits again rather than finding a half-made request.

#### obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured · A date the person asked for is resolved to a working day and recorded as theirs
**When** the person asking names a date, **the system shall** turn a phrase such as next week into a definite working day at the moment the request is submitted and store it with the requester recorded as its source; today no screen captures a date at all, so every request starts with the default source and the matched rule's working days decide alone.
- Status: removed.
- Example obj-lb-request.lb-intake-create-request.x.a-date-asked-for-is-kept: Given Ana picks Next week from the suggestions in the conversation, and it is Wednesday the 28th; the rule that will fit counts two working days. When the request is submitted. Then next week is resolved there and then to a definite working day, and stored with the requester as its source; routing compares it with the rule's two working days and keeps whichever gives legal more time; today neither way of asking captures a date at all, so RQ-1052 recorded no date of Ana's and the rule's date stood unchallenged.

#### obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real · Submitting from the conversation calls this automation
**When** somebody submits from the conversation beside the request preview, **the system shall** call this automation as the form does, and **shall** show them the request number it stored rather than one made up in the browser. **This is met.** LB-99 made Submit with AI open the Clavia Intake agent, whose submit tool calls Create Request, so the number a person is shown is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent).
- Status: decided.
- Example obj-lb-request.lb-intake-create-request.x.the-conversation-stores-it: Given Ana has described an NDA in the conversation and the preview beside it shows the whole request. When Ana presses Submit Request on the preview and then reloads the page. Then the automation runs, stores the row, and allocates its number; the number the chat shows Ana is that stored number, and opening it finds the request; after the reload the request is still there, on the Intake list like any other.

#### obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card · Submit on the card beside a Submit with AI chat shows the working card until the request is read again
**While** Submit on the request card beside a Submit with AI chat runs, **the system shall** show the working card in the card's place: Sending <request title> to legal (Sending your request to legal, untitled), with from <the signed-in person> under it; then Creating the request, ticked with the number it was given, Drafting from the <template> template ticked with v1 when the card's Starts from row names one of our templates, and Telling you where to follow it, which runs while the request is read again. **If** Create Request fails, **then the system shall** turn the running step red with its reason and offer Try again, the same Create Request again, and Close, which brings back the card; **when** it answers, every step ticks a moment and the card returns, its button now Open <number>.
- Status: decided; answered: q.working-card-which-waits, q.working-card-on-a-failure.
- Example obj-lb-request.lb-intake-create-request.x.submit-with-ai-is-refused-and-tried-again: Given Grace's Submit with AI chat has built Acme — NDA, starting from our Mutual NDA template. When Grace presses Submit Request, and Create Request says other requests took the next numbers first. Then the card beside the chat shows the working card, Sending Acme — NDA to legal, from Grace Hall; Creating the request turns red with Other requests took the next numbers first. Submit again.; Drafting from the Mutual NDA template and Telling you where to follow it stay pending; Try again runs Create Request again; when it answers, Creating the request ticks with the number, the request is read again, and the card returns with Open RQ-….

#### obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing · The conversation does not reach this automation
**If** an ask is submitted from the conversation beside the request preview, **then the system shall** store no request: the conversation fills a draft and adds a row to a store in the browser only, so the number it shows is not a stored number and the ask is gone on reload. Since LB-99 this conversation is no longer reached from Intake: Submit with AI opens the Clavia Intake agent, whose submit tool calls this automation, so the number it gives is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent).
- Status: removed.
- Example obj-lb-request.lb-intake-create-request.x.ai-path-loses-it: Given Ana described an NDA in the conversation and the preview beside it shows the whole request. When Ana presses Submit Request on the preview and then reloads the page. Then the chat shows a request number, and no row exists under it; the Intake list does not hold the request; after the reload the request is gone, and Ana has to ask again.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request.l.counterparty** (obj-lb-request → n/a: the other side of the deal, stored in `OBJ_lb_counterparty`, whose thing page is not written this run): **keep**. The counterparty row is read and never written, and no key to it is stored either: the form sends the counterparty as the name the person typed, and the request it writes keeps that name as text rather than as a lookup.
- **obj-lb-request.l.deal** (obj-lb-request → n/a: the sales deal, stored in `OBJ_lb_deal`, whose thing page is not written this run): **keep**. The deal row is not written; the request stores its key when the caller gives one.
- **obj-lb-request.l.submitter** (obj-lb-request → n/a: a member of the team, stored in `OBJ_lb_member`, whose thing page is not written this run): **keep**. No member row is read or written: since dec.2026-11-02.no-member-records the actor is the signed-in platform user, and the member key the resolver returns is always blank.
- **obj-lb-request.l.thread** (obj-lb-request → n/a: an outside handle, kept to reply back into the same thread, and not a record of this app): **keep**. Nothing of this app is written: the thread handle is stored on the request as it was given.
- **obj-lb-request.l.thread-message** (obj-lb-request → n/a: an outside handle, kept to reply to the one message, and not a record of this app): **keep**. Nothing of this app is written: the message handle is stored on the request as it was given.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Event (kind.obj-lb-request-activity-kind.event): the Event kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.event](../part-4-requests/kinds-request-activity-kind.md).
- Default, nobody asked (kind.obj-lb-request-due-source.default): the Default, nobody asked kind on Where a due date came from. Home: [kind.obj-lb-request-due-source.default](../part-4-requests/kinds-request-due-source.md).
- Requester gave a date, whether or not the date stored is theirs (kind.obj-lb-request-due-source.requester): the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from. Home: [kind.obj-lb-request-due-source.requester](../part-4-requests/kinds-request-due-source.md).
- Gmail (kind.obj-lb-request-source.gmail): the Gmail kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.gmail](../part-4-requests/kinds-request-source.md).
- Jira (kind.obj-lb-request-source.jira): the Jira kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.jira](../part-4-requests/kinds-request-source.md).
- Manual (kind.obj-lb-request-source.manual): the Manual kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.manual](../part-4-requests/kinds-request-source.md).
- Outlook (kind.obj-lb-request-source.outlook): the Outlook kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.outlook](../part-4-requests/kinds-request-source.md).
- Salesforce (kind.obj-lb-request-source.salesforce): the Salesforce kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.salesforce](../part-4-requests/kinds-request-source.md).
- ServiceNow (kind.obj-lb-request-source.servicenow): the ServiceNow kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.servicenow](../part-4-requests/kinds-request-source.md).
- Slack (kind.obj-lb-request-source.slack): the Slack kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.slack](../part-4-requests/kinds-request-source.md).
- Teams (kind.obj-lb-request-source.teams): the Teams kind on Where an ask arrived from. Home: [kind.obj-lb-request-source.teams](../part-4-requests/kinds-request-source.md).
- Advice (kind.obj-lb-request-type.advice): the Advice kind on Request types. Home: [kind.obj-lb-request-type.advice](../part-4-requests/kinds-request-type.md).
- Contract review (kind.obj-lb-request-type.contract-review): the Contract review kind on Request types. Home: [kind.obj-lb-request-type.contract-review](../part-4-requests/kinds-request-type.md).
- Drafting (kind.obj-lb-request-type.drafting): the Drafting kind on Request types. Home: [kind.obj-lb-request-type.drafting](../part-4-requests/kinds-request-type.md).
- NDA (kind.obj-lb-request-type.nda): the NDA kind on Request types. Home: [kind.obj-lb-request-type.nda](../part-4-requests/kinds-request-type.md).
- Privacy (kind.obj-lb-request-type.privacy): the Privacy kind on Request types. Home: [kind.obj-lb-request-type.privacy](../part-4-requests/kinds-request-type.md).
- Signature (kind.obj-lb-request-type.signature): the Signature kind on Request types. Home: [kind.obj-lb-request-type.signature](../part-4-requests/kinds-request-type.md).
- Termination (kind.obj-lb-request-type.termination): the Termination kind on Request types. Home: [kind.obj-lb-request-type.termination](../part-4-requests/kinds-request-type.md).

History types it writes, and the triggers that listen to them:

- Event (kind.obj-lb-request-activity-kind.event). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- obj-lb-request.l.deal: Salesforce (kind.obj-lb-request-source.salesforce).
- obj-lb-request.l.thread: Gmail (kind.obj-lb-request-source.gmail), Jira (kind.obj-lb-request-source.jira), Outlook (kind.obj-lb-request-source.outlook), ServiceNow (kind.obj-lb-request-source.servicenow), Slack (kind.obj-lb-request-source.slack), Teams (kind.obj-lb-request-source.teams).

## 6. History rows it writes

- [obj-lb-request.history.submitted](../part-4-requests/obj-lb-request/00-about.md): one activity row of kind.obj-lb-request-activity-kind.event, with the words "submitted this request". Copies: obj-lb-request.f.request-key · obj-lb-request.f.submitter. Name readable after the target is deleted: yes, for ever: the row keeps the submitter key it copied, so the thread still names who asked after the member row has gone, and dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps it there with nothing to mask it and nothing to erase it. Kept for: for ever.
- [obj-lb-request-activity.history.timeline](../part-4-requests/obj-lb-request-activity/00-about.md): the activity row itself: this thing **is** the request's history, of a kind from kind.obj-lb-request-activity-kind. Copies: obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.rule-text. Name readable after the target is deleted: yes: the row keeps the full name it copied, the first name a reply was addressed to, and the owner's full name inside the rule sentence, so all three read back after the member row is gone. dec.2026-10-29.kept-for-ever-and-only-free-text-masked is why they are there, and why they stay: no name is ever erased and nothing in a row is ever masked, so all five fields read back for as long as the row does (obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever). dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a period, is superseded, and the masking half of dec.2026-10-29.kept-for-ever-and-only-free-text-masked is dropped. Kept for: for ever: nothing sweeps a row away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Event (kind.obj-lb-request-activity-kind.event); see [kind.obj-lb-request-activity-kind.event](../part-4-requests/kinds-request-activity-kind.md).

## 7. Other cases

- **copy**: n/a, a request is never copied; a second ask is a second request with its own number.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs.
- **outside**: [obj-lb-request.lb-intake-create-request.x.ai-path-loses-it](../part-4-requests/obj-lb-request/lb-intake-create-request.md). Given Ana described an NDA in the conversation and the preview beside it shows the whole request. When Ana presses Submit Request on the preview and then reloads the page. Then the chat shows a request number, and no row exists under it; the Intake list does not hold the request; after the reload the request is gone, and Ana has to ask again.
- **part-done**: [obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind](../part-4-requests/obj-lb-request/lb-intake-create-request.md) · A run that cannot finish leaves no request anybody can see (removed; answered: q.obj-lb-request-create-undo-is-achievable).
- **same-time**: [obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again](../part-4-requests/obj-lb-request/lb-intake-create-request.md) · A number already taken is given up and a new one taken (removed).
- **time**: [obj-lb-request.lb-intake-create-request.x.provisional-due-date](../part-4-requests/obj-lb-request/lb-intake-create-request.md). Given it is Thursday and the ask is not marked urgent; the form sends no due date, because it has no date field. When the ask is submitted. Then the due date is the fifth working day after today, at five in the afternoon London time; the due source is recorded as the default, so nothing says the person who asked chose it.
- **who-may**: [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (removed).

## 8. Where the screen says something else

- screen.request-form.submit shows: Submit Request, then Submitting… while it runs. What really happens: the run also stores every attachment, writes the thread's first entry, checks the details and runs the routing rules, and the button says none of it (rule [obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing](../part-4-requests/obj-lb-request/lb-intake-create-request.md)).
- screen.request-artifact.submit shows: Submit Request, and then a number to open. What really happens: nothing is stored: the button only sends the words into the thread, and the number comes from a store in the browser. Since LB-99 Intake no longer opens this preview, so nobody reaches the button from there (rule [obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing](../part-4-requests/obj-lb-request/lb-intake-create-request.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever](../part-4-requests/obj-lb-request-activity/00-about.md) · A thread row is kept whole and for ever: nothing is masked, swept or erased (decided).
- [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (removed).

## 10. Open questions on the way

- [q.obj-lb-request-ai-path-reaches-the-automation](../part-4-requests/obj-lb-request/lb-intake-create-request.md) (two-way door, answered): The conversation is the way the walkthrough went through, and it stores nothing. Should the conversation call the create automation, and if so at which moment? If no answer: the conversation calls the create automation when the person submits, and the number it shows is the stored one.
- [q.obj-lb-request-create-due-zero](../part-4-requests/obj-lb-request/lb-intake-create-request.md) (two-way door, answered): A due date of zero skips the date test: it is neither refused nor stored, and the request gets the provisional date under a source saying nobody asked. Zero is both a real instant and the usual way a caller says no date. Which should it mean? If no answer: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch.
- [q.obj-lb-request-create-half-done](../part-4-requests/obj-lb-request/lb-intake-create-request.md) (two-way door, answered): One run writes a request, its documents, their first versions and an activity row, and then calls two more automations. When the run stops after the request is stored, what should the half-finished state be? If no answer: leave what was written and report what was left undone, as the code does today, and let a person re-run the check and the routing from the request page.
- [q.obj-lb-request-create-undo-is-achievable](../part-4-requests/obj-lb-request/lb-intake-create-request.md) (two-way door, answered): The decided answer is that a failed submission undoes everything it wrote. One run writes four stored things and then calls two further automations, and nothing in the saved definitions rolls a write back. Can the platform undo a run that has already written, and if not, what should stand in for an undo? If no answer: no: the run deletes what it wrote itself, in reverse order, before it reports the failure.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.
- [q.working-card-on-a-failure](../part-4-requests/legal-request/00-about.md) (two-way door, answered): What happens on the working card when the call fails: a red step with Try again, as the prototype draws it, or the card goes and a toast says why? (LB-559) If no answer: a red step with Try again, which runs the same call again.
- [q.working-card-which-waits](../part-4-requests/legal-request/00-about.md) (two-way door, answered): The prototype also draws the working card on these waits — the upload of their paper, a document or a new version; send for signature; ask for an approval; the AI summary's first read; email into a request; and Submit with AI (build, counterparty lookup, standard NDA, submit). Which should the app get? (LB-559) If no answer: all of them.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

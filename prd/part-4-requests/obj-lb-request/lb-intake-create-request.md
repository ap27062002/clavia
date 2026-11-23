---
id: obj-lb-request.lb-intake-create-request
kind: action
thing: obj-lb-request
verb: create
title: Submit a request
who_may: [actor.requester, actor.lawyer, actor.legal-admin, actor.channel]
started_from: [screen.request-form.submit]
started_by: []
touches: [obj-lb-request.l.counterparty, obj-lb-request.l.deal, obj-lb-request.l.submitter, obj-lb-request.l.thread, obj-lb-request.l.thread-message]
writes_fields: [obj-lb-request.f.request-key, obj-lb-request.f.title, obj-lb-request.f.type, obj-lb-request.f.pipeline, obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.f.status, obj-lb-request.f.counterparty, obj-lb-request.f.deal, obj-lb-request.f.submitter, obj-lb-request.f.due, obj-lb-request.f.due-source, obj-lb-request.f.created-at, obj-lb-request.f.updated-at, obj-lb-request.f.urgent, obj-lb-request.f.detail, obj-lb-request.f.source, obj-lb-request.f.source-where, obj-lb-request.f.purpose, obj-lb-request.f.triaged, obj-lb-request.f.paper, obj-lb-request.f.team, obj-lb-request.f.thread-ref]
writes_history: [kind.obj-lb-request-activity-kind.event]
edits_kinds: []
status: removed
old_ids: []
---

# Submit a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-lb-intake-create-request.md](../../answers/obj-lb-request-lb-intake-create-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-request.lb-intake-create-request.r.makes-the-row · The automation decides the number, the pipeline and the opening stage
**When** an ask is submitted, **the system shall** number it one above the highest RQ- number stored or above the allocator's floor of 1037, whichever is greater, derive the pipeline from the type and the paper, and store the row at stage Intake, status New, not triaged.

```rule
id: obj-lb-request.lb-intake-create-request.r.makes-the-row
ears: event
uses: [obj-lb-request.f.request-key, obj-lb-request.f.pipeline, obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.f.status, obj-lb-request.f.triaged]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "long highest = 1037L"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "return 'RQ-' + (highest + 1L)"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "pipeline = 'draft'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "stage: 'intake'"
```

#### obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload · A payload the object cannot hold is refused before anything is written
**If** the title or the type is missing, or no submitter is given and no acting member could be resolved to stand in for one, or the title is longer than five hundred characters, or the type, source, paper, team or urgent value is not one the object declares, or an attachment is not an object, carries no title, or has a side that is neither ours nor theirs, or a due date is given that is neither blank nor zero and is not a whole number of milliseconds, **then the system shall** refuse, gather every fault into one message and write no row at all.

```rule
id: obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload
ears: unwanted
uses: [obj-lb-request.f.title, obj-lb-request.f.type]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-create-due-zero]
examples: [obj-lb-request.lb-intake-create-request.x.no-title, obj-lb-request.lb-intake-create-request.x.no-submitter-and-no-actor]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "title is required"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "type must be one of"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "title must be at most 500 characters"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "source must be one of"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "paper must be ours or theirs"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "team must be one of"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "urgent must be true or false"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "submitter_member_key is required, and no acting member could be resolved to default it to"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "must be an object"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "side must be ours or theirs"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "due must be a date in epoch milliseconds"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "Payload rejected?"
```

#### obj-lb-request.lb-intake-create-request.r.requester-files-for-themselves · A requester may only file for themselves
**If** the acting member's role is requester and the submitter given is not that same member, **then the system shall** refuse and write no row; for anybody else the submitter defaults to the acting member.

```rule
id: obj-lb-request.lb-intake-create-request.r.requester-files-for-themselves
ears: unwanted
uses: [obj-lb-request.f.submitter, obj-lb-request.c.may-touch]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.files-for-somebody-else]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "a requester may only file a request for themselves"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "if (submitter == '') { submitter = actorKey }"
```

#### obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from · A date the caller gives wins over the provisional one
**When** the caller gives a due date above zero, **the system shall** store that date and record the due source as the requester; **when** the date is missing, blank or zero, it shall store a provisional date of one working day for an urgent ask and five working days otherwise, at five in the afternoon London time, and record the due source as the default, so a caller that sends zero meaning the epoch gets a date it did not ask for under a source saying nobody asked. That is the settled behaviour, not a defect: zero means no date, and the connector contract is where callers are told so.

```rule
id: obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from
ears: complex
uses: [obj-lb-request.f.due, obj-lb-request.f.due-source, obj-lb-request.f.urgent]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-create-due-zero]
examples: [obj-lb-request.lb-intake-create-request.x.provisional-due-date, obj-lb-request.lb-intake-create-request.x.due-of-zero]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "dueDays = urgent ? 1 : 5"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "atTime(17, 0)"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "if (dueRaw != null && text(dueRaw) != '' && text(dueRaw) != '0') {"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "dueSource = 'requester'"
  - pm:answers.md "treat zero as no date, carry on as today"
```

#### obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again · A number already taken is given up and a new one taken
**If** the number it picked is already in use by the time it writes, **then the system shall** read the numbers in use again, take the next one after the highest, and store the row under that number, so two asks submitted at once never share a number.

```rule
id: obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again
ears: unwanted
uses: [obj-lb-request.f.request-key]
cases: [same-time]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.two-at-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "highest = 1037L"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "Allocate the next key again"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "Create the request after a key collision"
```

#### obj-lb-request.lb-intake-create-request.r.stores-each-attachment · Each attachment becomes a document with a first version
**When** documents come in with the ask, **the system shall** store one document row for each, in the order given, with a first version holding its name and its text, and shall mark whose paper each one is on.

```rule
id: obj-lb-request.lb-intake-create-request.r.stores-each-attachment
ears: event
uses: [obj-lb-request.f.paper]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.their-paper-attached]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "Store its first version"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "document_key: dk.toString()"
```

#### obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing · The row is checked and routed in the same run
**When** the row is stored, **the system shall** check its details and then run the routing rules over it, and **if** either of those does not finish, **then it shall** still return the new request and say in its message what was left undone.

```rule
id: obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing
ears: complex
uses: [obj-lb-request.f.missing-details, obj-lb-request.f.triaged]
cases: [part-done]
states: []
status: removed
decision: none
questions: [q.obj-lb-request-create-half-done]
examples: [obj-lb-request.lb-intake-create-request.x.routing-did-not-finish]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "The detail check did not complete"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "Routing did not complete"
```

#### obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind · A run that cannot finish leaves no request anybody can see
**The system shall** write the request last, after its documents, their versions and the thread entry, so **if** any step before that fails, **then** no request exists for anybody to find and there is nothing half-made to undo; it shall tell the person the submission failed, and no rollback is needed because nothing reachable was ever written.

```rule
id: obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind
ears: ubiquitous
uses: [obj-lb-request.f.request-key]
cases: [part-done]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-request-create-undo-is-achievable]
examples: [obj-lb-request.lb-intake-create-request.x.a-failed-run-is-undone]
proofs: []
sources:
  - pm:answers.md "undo everything and tell the person the submission failed"
  - pm:answers.md "the request is written last, after the documents and the thread entry"
```

#### obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured · A date the person asked for is resolved to a working day and recorded as theirs
**When** the person asking names a date, **the system shall** turn a phrase such as next week into a definite working day at the moment the request is submitted and store it with the requester recorded as its source; today no screen captures a date at all, so every request starts with the default source and the matched rule's working days decide alone.

```rule
id: obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured
ears: event
uses: [obj-lb-request.f.due, obj-lb-request.f.due-source]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.a-date-asked-for-is-kept]
proofs: []
sources:
  - pm:answers.md "a phrase like next week is resolved to a definite working day when the request is submitted"
  - fe:clavia/intake/RequestForm.tsx "Create Request decides the number"
```

#### obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real · Submitting from the conversation calls this automation
**When** somebody submits from the conversation beside the request preview, **the system shall** call this automation as the form does, and **shall** show them the request number it stored rather than one made up in the browser. **This is met.** LB-99 made Submit with AI open the Clavia Intake agent, whose submit tool calls Create Request, so the number a person is shown is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent).

```rule
id: obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real
ears: event
uses: [obj-lb-request.f.request-key]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.the-conversation-stores-it]
proofs: []
sources:
  - pm:answers.md "the conversation calls the create automation when the person submits, and the number it shows them is the stored one"
```

#### obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card · Submit on the card beside a Submit with AI chat shows the working card until the request is read again
**While** Submit on the request card beside a Submit with AI chat runs, **the system shall** show the working card in the card's place: Sending <request title> to legal (Sending your request to legal, untitled), with from <the signed-in person> under it; then Creating the request, ticked with the number it was given, Drafting from the <template> template ticked with v1 when the card's Starts from row names one of our templates, and Telling you where to follow it, which runs while the request is read again. **If** Create Request fails, **then the system shall** turn the running step red with its reason and offer Try again, the same Create Request again, and Close, which brings back the card; **when** it answers, every step ticks a moment and the card returns, its button now Open <number>.

```rule
id: obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card
ears: complex
uses: [obj-lb-request.f.request-key]
cases: [call-fails, input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.working-card-which-waits, q.working-card-on-a-failure]
examples: [obj-lb-request.lb-intake-create-request.x.submit-with-ai-is-refused-and-tried-again]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "2> a red step with Try again"
  - proto:src/intake-ai.js "['Telling you where to follow it', '']].filter(Boolean),"
  - fe:clavia/shared/waitCards.ts "steps.push({ label: 'Telling you where to follow it' })"
  - fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "onRetry={() => void submit(submitting)}"
```

**Built 2026-11-11 (LB-559).** Creating the request stays turning while Create Request runs; when it answers, it and the
template's draft tick and Telling you where to follow it starts, so the
number on the first step is the stored one (obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real).
The prototype puts the next number under the title before it is given; the app does not know it
until Create Request answers, so the line under the title names only who sent it. Submit stays
pressed from the click until the card goes, so a second click sends nothing, as before. A failure
used to be the toast The request was not submitted. Try again.; it is now the red step, with the
same words when Create Request gives none of its own.

The prototype's standard NDA, which Clavia fills and sends for signature with no lawyer
(`proto:src/intake-ai.js "['Filling in the Mutual NDA template', 'no blanks'],"`), has no card in
the app because it has no such path: the agent submits every request to legal. Not built
(ours: no-code-yet), under legal-request.r.every-wait-shows-the-working-card.

#### obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing · The conversation does not reach this automation
**If** an ask is submitted from the conversation beside the request preview, **then the system shall** store no request: the conversation fills a draft and adds a row to a store in the browser only, so the number it shows is not a stored number and the ask is gone on reload. Since LB-99 this conversation is no longer reached from Intake: Submit with AI opens the Clavia Intake agent, whose submit tool calls this automation, so the number it gives is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent).

```rule
id: obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing
ears: unwanted
uses: [obj-lb-request.f.request-key]
cases: []
states: []
status: removed
decision: dec.2026-10-29.submit-with-ai-opens-the-agent
questions: []
examples: [obj-lb-request.lb-intake-create-request.x.ai-path-loses-it]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "add(makeRequest(d, id, tpl))"
  - fe:clavia/intake/RequestForm.tsx "useCreateRequest()"
  - fe:clavia/intake/RequestArtifact.tsx "Submit the request"
```

## 3. Examples

```example
id: obj-lb-request.lb-intake-create-request.x.submit-with-ai-is-refused-and-tried-again
rules: [obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card]
case: call-fails
states: []
given:
  - Grace's Submit with AI chat has built Acme — NDA, starting from our Mutual NDA template
when: Grace presses Submit Request, and Create Request says other requests took the next numbers first
then:
  - the card beside the chat shows the working card, Sending Acme — NDA to legal, from Grace Hall
  - Creating the request turns red with Other requests took the next numbers first. Submit again.; Drafting from the Mutual NDA template and Telling you where to follow it stay pending
  - Try again runs Create Request again; when it answers, Creating the request ticks with the number, the request is read again, and the card returns with Open RQ-…
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.nda-on-our-paper
rules: [obj-lb-request.lb-intake-create-request.r.makes-the-row]
case: outside
states: []
given:
  - RQ-1051 is the highest request number in use
  - Ana is a requester on the legal team, and picks our mutual NDA template on the form
when: Ana presses Submit Request with the title "Northwind Ltd — NDA"
then:
  - the row is stored as RQ-1052, in the draft pipeline, at stage Intake with stage index zero
  - its status is New and it is not yet triaged
  - Ana is taken to the new request's page
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.no-title
rules: [obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload]
case: outside
states: []
given:
  - a channel hands in an ask with no title, a type of banana, and one attachment with no title of its own
when: the create automation is called with it
then:
  - nothing is stored: no request, no document, no activity row
  - the message names all three faults in one line, the attachment's by its place in the list
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.a-failed-run-is-undone
rules: [obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind]
case: part-done
states: []
given:
  - a submission has stored one document, its first version and the thread entry, and has not yet written the request
when: the step that writes the request fails
then:
  - no request row exists, so nothing of the attempt appears on the list or on any view
  - the document, the version and the thread entry are orphans with no request to reach them, and nothing undoes them
  - Ana is told the submission failed, and submits again rather than finding a half-made request
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.a-date-asked-for-is-kept
rules: [obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured]
case: time
states: []
given:
  - Ana picks Next week from the suggestions in the conversation, and it is Wednesday the 28th
  - the rule that will fit counts two working days
when: the request is submitted
then:
  - next week is resolved there and then to a definite working day, and stored with the requester as its source
  - routing compares it with the rule's two working days and keeps whichever gives legal more time
  - today neither way of asking captures a date at all, so RQ-1052 recorded no date of Ana's and the rule's date stood unchallenged
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.no-submitter-and-no-actor
rules: [obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload]
case: who-may
states: []
given:
  - a connector calls the create automation with no submitter and no acting member it could resolve
when: the call is made
then:
  - the run refuses and stores nothing
  - the message says a submitter is required and that no acting member could be resolved to stand in for one
  - no request is stored with an empty submitter, which the record marks as required
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.due-of-zero
rules: [obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from]
case: time
states: []
given:
  - a connector sends a due date of zero, meaning either the epoch or no date at all
when: the ask is submitted
then:
  - the run does not refuse, because a zero skips the date test altogether
  - the request carries the provisional date, with the due source recorded as the default
  - the detail check then reports a date as still missing, because the source is not the requester
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.files-for-somebody-else
rules: [obj-lb-request.lb-intake-create-request.r.requester-files-for-themselves]
case: who-may
states: []
given:
  - Ana is a requester on the legal team
  - Tom is another member
when: Ana calls the create automation with Tom as the submitter
then:
  - the run refuses and stores nothing
  - the message says a requester may only file for themselves and names the member she tried to file for
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.provisional-due-date
rules: [obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from]
case: time
states: []
given:
  - it is Thursday and the ask is not marked urgent
  - the form sends no due date, because it has no date field
when: the ask is submitted
then:
  - the due date is the fifth working day after today, at five in the afternoon London time
  - the due source is recorded as the default, so nothing says the person who asked chose it
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.two-at-once
rules: [obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again]
case: same-time
states: []
given:
  - RQ-1051 is the highest number in use
  - Ana and Tom both press Submit Request in the same second
when: both runs pick RQ-1052
then:
  - one run stores RQ-1052
  - the other reads the numbers again and stores RQ-1053
  - neither person is shown an error
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.their-paper-attached
rules: [obj-lb-request.lb-intake-create-request.r.stores-each-attachment]
case: outside
states: []
given:
  - Tom drags one Word file onto Their paper on the form
when: Tom presses Submit Request
then:
  - one document row is stored for that file, marked as the other side's paper
  - a first version is stored under it, holding the file name
  - the request's paper is stored as theirs, so it walks the review ladder and not the draft one
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.routing-did-not-finish
rules: [obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing]
case: part-done
states: []
given:
  - RQ-1060 has just been stored
when: the routing step fails while the detail check has already written what is missing
then:
  - RQ-1060 exists, with its missing details recorded, and triaged still false
  - it has no owner, no handling and keeps its provisional due date
  - the message says routing did not complete, and the person is not told the request failed
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.the-conversation-stores-it
rules: [obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real]
case: outside
states: []
given:
  - Ana has described an NDA in the conversation and the preview beside it shows the whole request
when: Ana presses Submit Request on the preview and then reloads the page
then:
  - the automation runs, stores the row, and allocates its number
  - the number the chat shows Ana is that stored number, and opening it finds the request
  - after the reload the request is still there, on the Intake list like any other
proof: none
```

```example
id: obj-lb-request.lb-intake-create-request.x.ai-path-loses-it
rules: [obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing]
case: outside
states: []
given:
  - Ana described an NDA in the conversation and the preview beside it shows the whole request
when: Ana presses Submit Request on the preview and then reloads the page
then:
  - the chat shows a request number, and no row exists under it
  - the Intake list does not hold the request
  - after the reload the request is gone, and Ana has to ask again
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.counterparty | obj-lb-request.l.counterparty | keep | the counterparty row is read and never written, and no key to it is stored either: the form sends the counterparty as the name the person typed, and the request it writes keeps that name as text rather than as a lookup | n/a: the counterparty row itself is not touched | today | fe:clavia/intake/RequestForm.tsx "the legal request keeps it as text, not as a lookup" |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.deal | obj-lb-request.l.deal | keep | the deal row is not written; the request stores its key when the caller gives one | n/a: the deal row itself is not touched | today | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "deal_key" |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.submitter | obj-lb-request.l.submitter | keep | no member row is read or written: since dec.2026-11-02.no-member-records the actor is the signed-in platform user, and the member key the resolver returns is always blank | n/a: the member row itself is not touched | today | be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_6.json "member_key: ''," |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.thread | obj-lb-request.l.thread | keep | nothing of this app is written: the thread handle is stored on the request as it was given | n/a: the thread lives in the channel, not in this app | today | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "thread_id" |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.thread-message | obj-lb-request.l.thread-message | keep | nothing of this app is written: the message handle is stored on the request as it was given | n/a: the message lives in the channel, not in this app | today | be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "message_id" |

## 5. People part way through
None: a request is made here, so nobody is yet part way through it. The two waits on the thing page are written by obj-lb-request.lb-intake-change-status.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.lb-intake-create-request.k.same-time | same-time | obj-lb-request.lb-intake-create-request.r.takes-the-next-number-again |
| obj-lb-request.lb-intake-create-request.k.copy | copy | n/a: a request is never copied; a second ask is a second request with its own number |
| obj-lb-request.lb-intake-create-request.k.outside | outside | obj-lb-request.lb-intake-create-request.x.ai-path-loses-it |
| obj-lb-request.lb-intake-create-request.k.who-may | who-may | obj-lb-request.r.who-may |
| obj-lb-request.lb-intake-create-request.k.time | time | obj-lb-request.lb-intake-create-request.x.provisional-due-date |
| obj-lb-request.lb-intake-create-request.k.part-done | part-done | obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind |
| obj-lb-request.lb-intake-create-request.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.lb-intake-create-request.t.submit | screen.request-form.submit | Submit Request, then Submitting… while it runs | the run also stores every attachment, writes the thread's first entry, checks the details and runs the routing rules, and the button says none of it | obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing | no |
| obj-lb-request.lb-intake-create-request.t.ai-submit | screen.request-artifact.submit | Submit Request, and then a number to open | nothing is stored: the button only sends the words into the thread, and the number comes from a store in the browser. Since LB-99 Intake no longer opens this preview, so nobody reaches the button from there | obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing | no |
| obj-lb-request.lb-intake-create-request.t.new-with-ai | screen.intake-list.new-with-ai | Submit with AI, Say what you need | since LB-99 it opens the Clavia Intake agent, which stores a draft request as it learns and submits it through this automation, so the request is real and its number is the stored one | obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing | yes |

## 8. Open questions

```question
id: q.obj-lb-request-create-due-zero
blocks: [obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload, obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from, obj-lb-request.lb-intake-create-request.x.due-of-zero]
ask: A due date of zero skips the date test: it is neither refused nor stored, and the request gets the provisional date under a source saying nobody asked. Zero is both a real instant and the usual way a caller says no date. Which should it mean?
options: [no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch; a bad date: refuse it, so a caller that meant no date has to leave the field out; a date: store it and record the requester as the source, which makes a nonsense due date visible rather than silent]
recommended: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch
default_if_no_answer: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: treat zero as no date, carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch (pm:answers.md "treat zero as no date, carry on as today, and say so in the connector contract")
```

```question
id: q.obj-lb-request-create-half-done
blocks: [obj-lb-request.lb-intake-create-request.r.ends-by-checking-and-routing, obj-lb-request.lb-intake-create-request.k.part-done]
ask: One run writes a request, its documents, their first versions and an activity row, and then calls two more automations. When the run stops after the request is stored, what should the half-finished state be?
options: [leave what was written and report what was left undone, as the code does today, and let a person re-run the check and the routing from the request page; undo everything and tell the person the submission failed; leave what was written and queue the unfinished steps so nobody has to re-run them]
recommended: leave what was written and queue the unfinished steps so nobody has to re-run them
default_if_no_answer: leave what was written and report what was left undone, as the code does today, and let a person re-run the check and the routing from the request page
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: undo everything and tell the person the submission failed (pm:answers.md "undo everything and tell the person the submission failed")
```

```question
id: q.obj-lb-request-create-undo-is-achievable
blocks: [obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind, obj-lb-request.lb-intake-create-request.k.part-done]
ask: The decided answer is that a failed submission undoes everything it wrote. One run writes four stored things and then calls two further automations, and nothing in the saved definitions rolls a write back. Can the platform undo a run that has already written, and if not, what should stand in for an undo?
options: [yes, the platform can roll the whole run back, and the rule is built as decided; no: the run deletes what it wrote itself, in reverse order, before it reports the failure; no: the request is written last, after the documents and the thread entry, so a failure before that point leaves nothing a person can see]
recommended: no: the run deletes what it wrote itself, in reverse order, before it reports the failure
default_if_no_answer: no: the run deletes what it wrote itself, in reverse order, before it reports the failure
door: two-way
who: whoever builds the automations, with the PM
status: answered
answer: no rollback is needed: the request is written last, after the documents and the thread entry, so a failure before that point leaves no request for anybody to see and there is nothing half-made to undo (pm:answers.md "the request is written last, after the documents and the thread entry")
```

```question
id: q.obj-lb-request-ai-path-reaches-the-automation
blocks: [obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit]
ask: The conversation is the way the walkthrough went through, and it stores nothing. Should the conversation call the create automation, and if so at which moment?
options: [the conversation calls the create automation when the person submits, and the number it shows is the stored one; the conversation keeps its draft in the browser and the person is handed to the form to submit it; the conversation stores a draft request on the server from the first answer, and submitting only moves it out of draft]
recommended: the conversation calls the create automation when the person submits, and the number it shows is the stored one
default_if_no_answer: the conversation calls the create automation when the person submits, and the number it shows is the stored one
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the conversation calls the create automation when the person submits, and the number it shows them is the stored one (pm:answers.md "the number it shows them is the stored one"). Carried into dec.2026-10-29.submit-with-ai-opens-the-agent as a two-way door, and shipped under LB-99: Submit with AI opens the Clavia Intake agent, whose submit tool calls Create Request.
```

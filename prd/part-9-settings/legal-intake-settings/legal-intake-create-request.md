---
id: legal-intake-settings.legal-intake-create-request
kind: action
thing: legal-intake-settings
verb: domain
title: Submit a request
feature: feat.intake-submit.scope.key-and-draft
who_may: [actor.requester, actor.lawyer, actor.legal-admin, actor.channel, actor.clavia]
started_from: [screen.request-form.submit]
started_by: [legal-intake-settings.let-a-channel-caller-create]
touches: [legal-request.l.submitter, legal-request.l.templates, legal-activity.l.request, legal-activity.l.who]
writes_fields: [legal-intake-settings.f.next-number, legal-request.f.number, legal-request.f.title, legal-request.f.type, legal-request.f.pipe, legal-request.f.stage, legal-request.f.status, legal-request.f.urgent, legal-request.f.due, legal-request.f.received, legal-request.f.source, legal-request.f.where, legal-request.f.submitter, legal-request.f.handling, legal-request.f.delegated-to, legal-request.f.followers, legal-request.f.linked-to, legal-request.f.detail, legal-request.f.counterparty, legal-request.f.counterparty-name, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.document-count, legal-request.f.last-activity-at, legal-request.f.open-comments, legal-request.f.signed-count, legal-request.f.portal-token, legal-request.f.thread, legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.rule-name, legal-request.f.submitted-at, legal-request.f.missing, legal-request.f.ready, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-activity.f.rule]
writes_history: [kind.legal-activity-ev.submit, kind.legal-activity-ev.clavia]
edits_kinds: []
status: draft
old_ids: [legal-intake-settings.legal-intake-create-request.r.claims-the-next-number, legal-intake-settings.legal-intake-create-request.r.reads-the-ask-and-picks-the-ladder, legal-intake-settings.legal-intake-create-request.r.routes-with-the-first-rule-that-fits, legal-intake-settings.legal-intake-create-request.r.a-draft-that-is-not-ready-is-refused, legal-intake-settings.legal-intake-create-request.r.writes-two-activity-lines, legal-intake-settings.legal-intake-create-request.r.a-submission-that-stops-part-way-is-undone, legal-intake-settings.legal-intake-create-request.r.the-rules-run-once-and-cannot-run-twice, legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-named, legal-intake-settings.legal-intake-create-request.r.a-check-that-could-check-nothing-leaves-the-list-alone, legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked, legal-intake-settings.legal-intake-create-request.r.a-date-the-person-asked-for-must-be-captured, legal-intake-settings.legal-intake-create-request.r.the-rules-days-are-a-floor, legal-intake-settings.legal-intake-create-request.x.a-failed-submission-leaves-nothing, legal-intake-settings.legal-intake-create-request.x.a-draft-with-no-file, legal-intake-settings.legal-intake-create-request.x.a-date-asked-for-is-floored, legal-intake-settings.legal-intake-create-request.x.a-threshold-that-is-not-a-number, legal-intake-settings.legal-intake-create-request.x.the-rules-cannot-run-again, legal-intake-settings.legal-intake-create-request.x.nothing-could-be-checked]
---

# Submit a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-legal-intake-create-request.md](../../answers/legal-intake-settings-legal-intake-create-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A request comes into being three ways: from the short form, from a channel handing an ask in, or from
the Intake agent sending on the draft it has been building in a chat. Whichever way, one automation,
`Legal Intake | Create Request`, does the whole of it: it reads the ask, works out the kind of work
and which ladder it walks, routes it with the first routing rule that fits, **claims its number from
the stored counter on the settings row**, writes the request, writes the first two lines of its
activity thread, and asks a second automation to make a document for each template picked and each
file sent (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "claims its number by compare-and-set"`).

**This page sits in the settings folder because the number allocator is the settings row's.** The
request is the record this run writes most of, and its page is
[legal-request/00-about.md](../../part-4-requests/legal-request/00-about.md); but the one column any
run of this automation changes on a record of its own is
[legal-intake-settings.f.next-number](00-about.md#2-fields), and no other automation on disk raises
it. An action lives on the thing whose record it writes, and the counter is what makes this run the
settings row's.

Saved version 0 is what the platform runs, which the file says of itself
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "workflowVersion"`); so every
quote below comes from the definition in use. It replaced `LB | intake.create_request`, whose page is
[obj-lb-request/lb-intake-create-request.md](../../part-4-requests/obj-lb-request/lb-intake-create-request.md)
and is kept as the historical record under chg.2026-10-29.intake-moves-to-legal-objects.

**The app no longer calls this automation directly, and three rules below turn on that.** Since LB-113
and LB-93 (chg.2026-10-29.create-routes-on-the-server) the screens call
`Legal Intake | Create Request (gated)`, which puts three things round this run: an authority gate in
front of it (legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger),
routing on the server afterwards through `Legal Intake | Route Request`
(legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits), and an undo
for a run that breaks part way
(legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind). The
assistant's own submit tool still calls this automation directly, so a chat draft submitted there
goes through none of the three; each rule says so where it matters.

## 2. Rules

#### legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter · The number is claimed from a stored counter, never worked out from the requests that exist
**When** a request is about to be written, **the system shall** raise `nextNumber` on the one settings row by one, under a filter that also matches the value it had just read, **shall** give the request `RQ-` and the value its own claim returned, and **shall** read no stored request to work a number out, so the handle a request is given owes nothing to which requests happen to be in the store.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter
ears: event
uses: [legal-intake-settings.f.next-number, legal-request.f.number]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.the-counter-hands-out-the-number]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "properties_nextNumber"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "INCREMENT"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "properties.nextNumber"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Integer n = ok(v('ok1')) ? asInt(v('n1'))"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String number = 'RQ-' + next"
```

**This is also what honours the PM's reservation, and it honours it by its shape rather than by a
rule anybody has to keep.** `pm:answers.md "keep the number reserved so it is never handed out
again"` was answered against the retired allocator, which read the highest number still stored and
added one — a mechanism under which deleting the highest-numbered request really would hand its
number out a second time, which is the tension
[dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md)
wrote into its own reason. A counter cannot do that: a number leaves the pool when it is claimed, and
deleting or refusing the request it was claimed for never brings it back. So the reservation is
satisfied, and it is satisfied by the mechanism. The decided rule that asks for it keeps its own id
on the delete page, where the control that would free a number lives.

**One number does go back, and it is the only one that can.** A submission that breaks part way is
taken back by the gated wrapper, and the last thing that undo does is lower the counter by one —
under a filter matching the value it had just read, so it lowers it only when no later submission has
already taken the next number
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "DECREMENT"`,
`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "Give the number back, only if no later request has taken the next one"`).
That cannot hand a number out twice: the number being given back was never on a request anybody saw,
because the request it was claimed for has been deleted in the same undo. Which is why this is
consistent with the reservation rather than an exception to it.

One consequence a reader should expect all the same: numbers have gaps. A run that claims a number
and stops before its row is stored is not given back by the undo either — the undo only gives back a
number whose request it could find and destroy — so that number is spent for good.

#### legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run · Three lost claims end the run and nothing is written
**If** another run raises the counter between this run reading the value and claiming it, **then the system shall** read the counter again and claim again, up to three times in all, and **if** the third claim is lost too, **then it shall** stop, answer with the single word busy and a line saying other requests took the next three numbers first, and write no request, no activity line and no document.

```rule
id: legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run
ears: unwanted
uses: [legal-intake-settings.f.next-number]
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.three-at-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "properties_nextNumber"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "properties_nextNumber"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "busy"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "busy: other requests took the next three numbers first; submit again"
  - fe:data/intakeActions.ts "result.error === 'busy'"
```

**The run says it failed by filling in an answer, not by failing.** Every way out of this automation
is a successful return; what tells the caller it did not work is a non-empty `error`, and the form is
written to read that rather than a flag (`fe:data/intakeActions.ts "if (result.error) {"`). That
is the shape `q.obj-lb-request-create-half-done` was answered against on the retired automation,
where the same news came back as `success: false`.

#### legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path · What kind of work it is, whose paper it starts from and which ladder it walks are all read off the ask
**When** the ask names no kind of work, **the system shall** read one off the words of the title, the ask and the file names, falling back to advice when nothing matches; **shall** take the paper as theirs when a file came in and as ours when a template was ticked; and **shall** pick the ladder from the two together, then store the request at the first rung with the opening status and nobody holding it.

```rule
id: legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path
ears: event
uses: [legal-request.f.type, legal-request.f.paper, legal-request.f.pipe, legal-request.f.stage, legal-request.f.status]
cases: []
states: [legal-request.s.new]
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (!TYPES.contains(type)) {"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "paper = !files.isEmpty() ? 'theirs'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String pipe = type == 'Advice' ? 'advice'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "stage: 0, status: 'new'"
```

The ladders themselves are on [kinds-legal-request-pipe.md](../../part-4-requests/kinds-legal-request-pipe.md),
and what each rung is named is the change-one-field run's business: see
legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step.

#### legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits · The first routing rule that is on and fits decides who holds it and how far Clavia goes
**When** the ask has been read, **the system shall** take the routing rules in the order the settings window keeps them, **shall** use the first one that is switched on and every one of whose conditions fits, **shall** fall back on the Everything else rule when none fits, **shall** pick the member with the fewest open requests when the chosen rule says to take turns, and **shall** store the owner's name, the handling, the rule's own name and, where Clavia has the work, how far it goes.

```rule
id: legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.handling, legal-request.f.rule-name, legal-request.f.delegated-to]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.no-rule-fits]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map w = asMap(asMap(st.design).settings)"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.ruleName = str(rt.rule)"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "no routing rule fits; unassigned, with no due date"
```

**Two things on this rule a reader should not have to find out the hard way.** The rules it obeys are
the ones kept inside the settings window's own column and not the routing-rule record the Routing
rules screen reads, which is
[legal-intake-settings.conflict.routing-rules-live-in-two-places](00-about.md#13-conflicts). And the
routing that counts is no longer this run's. Since LB-113
(chg.2026-10-29.create-routes-on-the-server) the app calls this automation through
`Legal Intake | Create Request (gated)`, which calls it without a route, runs `Legal Intake | Route Request`
on the stored row, and then keeps the opening Clavia line this run wrote and gives it Route Request's outcome
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "6ae3110f56c6807dc1e6dbdf"`,
`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1157: keep Clavia's opening line and give it the routing outcome"`; until 2026-11-30 it
deleted that line, dec.2026-11-30.clavia-opens-every-thread).
A route the form worked out in the browser and sent in is therefore ignored. What this rule describes
is still what this automation does when called directly — which the agent's own submit tool does, so
a chat draft submitted that way is routed by this run and not on the server. When Route Request finds
no rule that fits and the person asked for no date, it now gives the request a due date of its own:
legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days.

#### legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days · The due date is counted in working days from when the ask arrived
**When** a request is stored, **the system shall** count the matched rule's number of working days forward from the moment the ask arrived, skipping days the workspace does not work and dates on its holiday list, starting from the next working day when the ask came in after the cutoff or on a day off, and **shall** set the date at five in the afternoon of the workspace's own timezone.

```rule
id: legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days
ears: event
uses: [legal-request.f.due, legal-request.f.received, legal-intake-settings.f.working-days, legal-intake-settings.f.cutoff, legal-intake-settings.f.holidays]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-friday-evening-ask]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "long ruleDue = dueIn > 0 ? dueAfter(received, dueIn, st) : 0L"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (!isWork(t) || afterCutoff)"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()"
```

**This run does not record where the date came from; the run after it does.** This run writes the
date and no due source, so
[legal-request.f.due-source](../../part-4-requests/legal-request/00-about.md#2-fields) is empty
when the row is first stored. Legal Intake | Route Request, which the gated wrapper calls once the
row exists, writes it
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "properties.dueSource"`):
`requester` when the person asked for a date
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = 'requester'"`),
`rule` when the matched rule's days set it
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = 'rule'"`), and
`default` when no rule fitted and no date was asked
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = 'default'"`,
legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days),
and otherwise the source the row already had, which is often empty
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = existingSource"`).
A due date set by hand later records `manual`
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('dueSource', 'manual')"`).
[legal-request.conflict.due-source-values](../../part-4-requests/legal-request/00-about.md#13-conflicts)
is where the words sit on the record; how the asked-for date is used is in
legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored.

#### legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days · A request no rule fits, with no date asked, is due on the third working day
**When** Route Request finds no routing rule that fits a new request and the person asked for no date, **the system shall** set its due date at five in the afternoon of the team's timezone on the third working day after it arrived, counted as a rule's working days are, and **shall** record the due source as default; a date the person asked for is kept as before, with the source requester.

```rule
id: legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days
ears: event
uses: [legal-request.f.due, legal-request.f.due-source]
cases: [time]
states: []
status: decided
decision: dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days]
proofs: [proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days]
sources:
  - pm:answers.md "a new request arrives unassigned with three working days to run"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "long floorMs = (!matched && neededBy <= 0) ? dueAfter(now, 3, st) : 0L"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = 'default'"
```

Built on 2026-11-30 (Atlas LB-1229), in Route Request v31 on QA. Before it, the same branch said
`LB-428: no default due date` and stored none, so with the rules switched off
(dec.2026-10-30.part-1-ships-with-the-rules-switched-off) a new request had no due date at all.
The app shows the source default as "the workspace default". This is Route Request's work, so a
chat draft submitted straight through Create Request, which skips Route Request, does not get it, and
nor does a request somebody on the legal team raises, which is not routed. The three is fixed in the
run: the settings row's default number of days
([legal-intake-settings.f.default-due-in](00-about.md#2-fields)) is read and not used on this path
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "int defaultDueIn = intOf(st.defaultDueIn)"`),
so a workspace that sets another number still gets three; F-2026-11-30-115703 in
`prd-work/findings/part-9-settings.md` asks whether the setting should win. Re-route calls the same run,
so re-routing an older request with no due date and no rule that fits now gives it one, counted from
the re-route.

#### legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready · A draft is refused while anything blocking is still missing from it
**If** the run is submitting a draft, **then the system shall** work out what that type of request must carry from the workspace's own list for the type, **shall** stop and name what blocks it when the other side's document, the final document or their privacy questions are wanted and not there, or when the paper is theirs and no file came in, and **shall** refuse a draft that has already been submitted by naming the number it got.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready
ears: unwanted
uses: [legal-request.f.missing, legal-request.f.ready, legal-intake-settings.f.details-by-type]
cases: []
states: [legal-request.s.draft]
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-review-with-no-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "def BLOCKING_LABELS = ['Their document', 'The final document', 'Their DPA or questions']"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Before it can go to legal: "
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (str(d.status) != 'draft') return [ok: false, error: 'already submitted as '"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.missing = needs(st, d + set).missing"
```

**The refusal runs on the draft path only.** A request made straight from the form or from a
channel is never stopped by a blocking label. Since version 7 it does store what is still missing
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.missing = needs(st, req + [draftFiles: files]).missing"`), but whether it is ready is written
only where a draft becomes a request (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.ready = true"`).
So a form submission that is short of four of its type's details is stored with those four on its
missing list and no ready flag. What must happen instead is
legal-request.legal-intake-update-draft.r.a-check-that-checked-nothing-leaves-the-list, which is where
the PM's answer about an unchecked list lives, on the run that does the measuring;
`f.a-request-is-only-measured-when-it-was-a-draft` in `prd-work/findings.md` is this half of it, and
`f.create-marks-every-draft-ready` is the other — the submission marks the request ready whatever is
still on its missing list.

#### legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents · The request is written first, then its thread, then its documents
**When** the run has claimed its number and built the row, **the system shall** write the request, then write its first activity lines, then make its documents one at a time, so a run that stops after the first of those three leaves a request a person can find with no thread under it and no documents on it.

```rule
id: legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents
ears: event
uses: [legal-request.f.number, legal-activity.f.request-id]
cases: [part-done]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-create-request-write-order-against-nothing-left]
examples: [legal-intake-settings.legal-intake-create-request.x.the-thread-write-fails]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "n_create"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "n_acts"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "n_each"
```

#### legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call · Each document is a separate call, and one that fails does not stop the rest
**When** the ask carries templates or files, **the system shall** call the document automation the settings row names once for each of them, in template order and then file order, **shall** carry on through the rest when one call fails, and **shall** store on the request the number of templates and files it was given rather than the number of documents that were made.

```rule
id: legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call
ears: event
uses: [legal-request.f.document-count, legal-request.f.template-ids, legal-intake-settings.f.automation-ids]
cases: []
states: []
status: today
decision: none
questions: [q.legal-intake-settings-create-document-count-is-a-promise]
examples: [legal-intake-settings.legal-intake-create-request.x.a-document-call-fails]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "automationIds.add_doc"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "CONTINUE"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "items = asList(p.templateIds).collect { str(it) }.findAll { it }.collect { [templateKey: it, name: 'First draft', whose: 'clavia'] }"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "documentCount: files.size() + templateIds.size()"
```

**On the one path a person can reach, this loop never runs at all.** The form sends neither the
templates it ticked nor the files it uploaded to this automation. Built in code on
feat/lb-561-every-version-editable, not yet proven: it sends them as `papers` to the gated submit run
(`fe:data/intakeActions.ts "papers: input.papers?.length ? input.papers : undefined,"`), which adds each one
through the document automation itself rather than through this loop, built in draft Legal Intake |
Create Request (gated) v8, not deployed, so the count here stays nought either way. While
the deployed run answers no papers, the form calls the document automation itself, once per template
and once per file (`fe:clavia/intake/RequestForm.tsx "a submit run from before LB-561 takes no papers"`).
So a form submission stores a document count of nought and then has documents, and the count is wrong
from the moment the first one lands. The agent's draft path does send both, and there the loop runs
and the count is right. q.legal-intake-settings-create-document-count-is-a-promise asks which of the
two ways is the one to keep.

**Which templates it drafts from.** Only Published templates, each from its last published version
(legal-template.r.drafts-come-from-the-published-version), their blanks filled as Intake fills them today;
a template picked and since Archived or deleted is
no longer available, and nothing is raised (legal-request.r.a-picked-template-that-is-gone). Today the run reads
the templates by their `live` flag. It also picks a template itself at submit, for a chat draft on our paper that
has none, from the same fixed map of request types the update run uses
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }"`).
That map goes (dec.2026-11-26.clavia-offers-the-template-that-fits): the template is the one Clavia picked in the
chat, or the person, and the submit adds none of its own
(legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits).

**The count this run stores is not the last word on the gated path.** Once the gated wrapper has
added the asker's papers, it writes the number of documents the request then holds over it:
legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds.

#### legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds · After the asker's papers are added, the count is the documents the request holds
**When** the gated submit has added the asker's papers to a new request, **the system shall** read the documents the request then holds and are not removed, **shall** store that number as the request's document count and answer it, and **shall** keep the count Create Request stored when that read fails.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds
ears: event
uses: [legal-request.f.document-count]
cases: []
states: []
status: decided
decision: dec.2026-11-30.the-count-is-the-documents-the-request-holds
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one]
proofs: [proof.legal-intake-the-count-is-the-papers-the-request-holds]
sources:
  - pm:answers.md "developers' call"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1308: read the documents the request now holds, after the papers step"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1308: write the count on the request row"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "properties.documentCount"
```

Built on 2026-11-30 (Atlas LB-1308), in Create Request (gated) v74 on QA. Before it, the gated run
added the papers after Create Request had stored a count of nought, so a request with one paper read 0.

#### legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from · A template picked on the gated path stays on the request
**When** the gated submit has added a paper made from one of our templates to a new request, **the system shall** keep that template's key in the request's templates, beside every template the request already held (a draft's own included), **shall** make no second document for it, and **shall** leave the request's templates untouched when no template paper was added and the template itself unchanged.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from
ears: event
uses: [legal-request.f.template-ids]
cases: []
states: []
status: decided
decision: dec.2026-11-30.a-picked-template-is-kept-on-the-request
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-picked-template-stays-on-the-request]
proofs: [proof.legal-intake-a-picked-template-stays-on-the-request]
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1313 (legal-intake-settings.legal-intake-create-request~legal-request.l.templates): the request keeps the key of each"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1313: keep the templates on the request row"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "properties.templateIds"
```

The form sends a picked template inside `papers`, not as `templateIds`, so Create Request stored an empty
list and the gated run added the first draft itself. Built on 2026-11-30 (Atlas LB-1313), Create Request
(gated) v78 on QA; since v79 (the same day) it starts from the templates Create Request stored, so a
draft submitted from chat keeps its own, adds the key of each template paper it added, and writes
`templateIds` only when that added a key; the document count is a write of its own. The keys are not passed into
Create Request, whose own loop would make a second document for each. A paper that could not be added is
not kept. The template row is still only read (legal-intake-settings.legal-intake-create-request~legal-request.l.templates).

#### legal-intake-settings.legal-intake-create-request.r.writes-two-lines · Every new request opens its thread with two lines, one from the submitter and one from Clavia
**When** a request is stored, **the system shall** write two lines on its activity thread: a submitted line recorded as the submitter, naming the files that came with it, and, a second later, a line recorded as Clavia carrying the routing sentence and saying who the request went to or that it went to nobody.

```rule
id: legal-intake-settings.legal-intake-create-request.r.writes-two-lines
ears: event
uses: [legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-activity.f.rule, legal-activity.f.who]
cases: []
states: []
status: decided
decision: dec.2026-11-30.clavia-opens-every-thread
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.the-thread-opens-with-two-lines, legal-intake-settings.legal-intake-create-request.x.the-submitted-line-names-the-paper]
proofs: [proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed, proof.legal-intake-the-submitted-line-names-the-papers]
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'submit'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'clavia', rule: ruleLine"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "at: received + 1000"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1157: keep Clavia's opening line and give it the routing outcome"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1207: name the files that came with the request in the submitted line"
```

**On the gated path, the one the app calls, three automations make these two lines.** Create Request
writes both. The gated wrapper keeps the Clavia line and, once Route Request has run, gives it Route
Request's outcome: its words say who the request went to or that it went to nobody, and its rule is
the routing sentence
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1157: Clavia's opening line is kept and carries the routing outcome (the sentence Route Request wrote), never deleted"`).
The asker's papers reach Create Request after it has written the submitted line, so on its own that line
named no file. Once the papers step has run, the gated wrapper rewrites the submitted line this run wrote
from the words Create Request gave it: "submitted the request with" and the files it named, then each paper
this run added and that line does not already name, a template paper by its template's name (v79); a paper
that could not be added is not named, and with no paper added the line stays as Create Request wrote it
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1207 (legal-intake-settings.legal-intake-create-request.r.writes-two-lines): the submitted line names the files that came"`).
Built on 2026-11-30 (Atlas LB-1207), Create Request (gated) v78 on QA,
decided by engineering (dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added).
Route Request's own assign line, which the thread does not show, is recorded as Clavia with no user id
and the person who asked in `onBehalfOf`, on every call and not only an agent's
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "LB-1325: the routing line is always recorded as Clavia, with no user id of its own; the person who asked is kept in onBehalfOf"`).
Built on 2026-11-30 (Atlas LB-1157, LB-1158, LB-1325), Create Request (gated) v74 and Route Request
v31 on QA, decided by engineering (dec.2026-11-30.clavia-opens-every-thread). Until then the gated run
deleted the Clavia line, so a form request opened with the submitted line and a line recorded as the
person who asked.

**A request legal raises gets this Clavia line too, and the PM's rule says it should not.** The gated
run writes it as "gave this to <name>, who raised it", with a rule saying no routing rule was run
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "gave this to "`). That breaks
legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing ("no routing line is written to its thread")
and its proof, proof.legal-intake-a-request-legal-raises-is-not-routed, which wants exactly one line.
q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line asks the PM.
proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned is not counted as this
rule's proof until it is run on v74: where the Everything else rule matches, the Clavia line names that rule
rather than saying no routing rule fits.

Both lines leave the line between what legal says to itself and what the person who asked may read
unset, so neither reaches the requester's own view of their request: see
legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not.

#### legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind · A submission that cannot finish is undone and the person is told it failed
**The system shall** leave nothing behind when a submission cannot finish: it shall undo everything it has written and tell the person the submission failed, and the way it is built to make that achievable is that the request is written last, after the documents and the thread entry, so a failure before that point leaves no request for anybody to find and nothing half-made to undo.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind
ears: ubiquitous
uses: [legal-request.f.number]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-failed-run]
proofs: []
sources:
  - pm:answers.md "undo everything and tell the person the submission failed"
  - pm:answers.md "the request is written last, after the documents and the thread entry"
  - pm:ruling-2026-10-30-abhishek.md "His call on 12 is a code change, not a book row"
```

**The outcome the PM asked for is now built, and the mechanism they chose is still not.** Two answers
stand behind this rule. The first, of 2026-10-28, asked for the outcome: undo everything and tell the
person it failed. That is built. Since LB-93 the app calls this automation through
`Legal Intake | Create Request (gated)`, which keeps a copy of any draft it is submitting and the ids
of every row that existed before the run, and on a broken run deletes the documents and the thread
lines that run wrote, deletes the request it made, writes a submitted draft's properties back as they
were, gives the number back where it safely can, and tells the person nothing was kept
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "The submission failed, so nothing was kept"`).

**The second answer, of 2026-10-29, asked for a shape, and the code still has the opposite shape.**
It said no rollback need be built at all, because the request would be written *last* — after the
documents and the thread entry — so a failure before that point would leave nothing anybody could
find. The senior lead upheld it on 2026-10-30 and recorded it as a code change
(`pm:ruling-2026-10-30-abhishek.md "His call on 12 is a code change, not a book row"`).
This run writes in the opposite order: the request, then the
thread, then the documents
(legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents).
So the wrapper's undo is a mitigation of the write order and not the thing that was asked for: **the
undo is not atomic**, the platform offers no transaction across objects, and a failure inside the
undo itself leaves rows already destroyed. That gap stands, as
`f.create-writes-the-request-first` in `prd-work/findings.md`, and so does this rule's wording.

#### legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored · A date the person asked for is resolved, kept in its own column, and floored by the rule's days
**When** a date is named in the ask itself, **the system shall** settle a phrase such as next week into one definite working day there and then, **shall** write that settled date into a column kept for it alone so both what was wanted and what was promised can be read off the row, **shall** promise whichever of the two dates is the later, making the matched rule's count of working days a floor nobody may be given less than and anybody may be given more than, and **shall** put the person who asked down as where the date came from even where the floor beat the sooner date they wanted, so that nothing goes on asking them for a date they gave.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored
ears: event
uses: [legal-request.f.due, legal-request.f.due-source, legal-request.f.needed-by]
cases: []
states: []
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.next-week]
proofs: []
sources:
  - pm:answers.md "a phrase like next week is resolved to a definite working day when the request is submitted"
  - pm:answers.md "the matched routing rule's working days are a floor, so a requester may ask for more time than the rule gives and never for less"
  - pm:answers.md "the source records the requester, because they did answer and their date was only overridden by the floor"
  - pm:answers.md "keep the date the requester actually asked for, always, in a field of its own beside the stored one"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "due = Math.max(neededBy, floorMs)"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "due = Math.max(neededBy, existingDue)"
  - be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.neededBy = fromPhrase ? onWorkingDay(e) : e"
```

**One rule now, where the old layer had two.** The resolving half was decided on the submit page and
the flooring half on the routing page, because the old layer ran those as two automations; this run
does both in one node, so the two rulings have one home. All four answer rows are the same person's
and none of them has lapsed.

**What the code does of it: this is met, in two automations, since LB-94 (1 Nov 2026).** The
assistant turns the phrase into a date and sends it to Legal Intake | Update Draft, which keeps it in
[legal-request.f.needed-by](../../part-4-requests/legal-request/00-about.md#2-fields). A date that
lands on a non-working day or a holiday of the intake settings moves back to the working day before
it, because needed-by is a deadline (dec.2026-11-01.a-needed-by-on-a-day-off-moves-back): "5 weeks
from now" said on Sunday 1 Nov gave Sunday 6 Dec, and is now kept as Friday 4 Dec. Legal Intake |
Route Request, which this run's gated wrapper calls once the row exists, then stores the later of
that date and the floor as the due date and writes `requester` as the due source. The floor is the
matched rule's working days; where no rule fits, or the rule sets no days, it is the due date the
row already carries. That is the date this run stamped: the days of the rule, or the fallback rule, its
own routing picked, else the settings' default, else five
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "int dueIn = rt.dueIn instanceof Number ? rt.dueIn as int : ((st.defaultDueIn instanceof Number) ? st.defaultDueIn as int : 5)"`). Before LB-94 that second path
kept the default and ignored the asked date (RQ-1422, RQ-1541 were due Thursday 5 Nov when Friday
20 Nov was asked). A due date later set by hand records `manual` instead
(legal-request.f.due-source).

#### legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run · Submitting from the conversation goes through this run and shows the number it stored
**When** somebody submits from the conversation, **the system shall** call this automation as the form does, **shall** show them the number this run claimed rather than one made up in the browser, and **shall** leave the request on the Intake list like any other once they reload.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run
ears: event
uses: [legal-request.f.number]
cases: []
states: [legal-request.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.the-conversation-stores-it]
proofs: []
sources:
  - pm:answers.md "the conversation calls the create automation when the person submits, and the number it shows them is the stored one"
```

**This is built, and the way in was the last piece of it.** The automation takes a chat handle and
submits the draft built in that chat, the draft itself is a stored request the assistant keeps up to
date, and a screen mounts the app's one agent, the one that answers in every Clavia chat
(`fe:clavia/assistant/agent.ts "export const CLAVIA_AGENT_ID = 'clavia_agent'"`). LB-99 pointed
Submit with AI on the Intake list at that screen
(`fe:clavia/intake/IntakeListScreen.tsx "onPick={(k) => (k === 'ai' ? navigate('/assistant') : setForm(true))}"`),
under dec.2026-10-29.submit-with-ai-opens-the-agent. It used to open a simulated conversation that
filled a draft in the browser and showed a number that was gone on reload — which is what
obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing records on the retired page.
The number a person is now shown is the one this run claimed off the counter.

#### legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given · A name the person gave is kept as they gave it, never swapped for a company a lookup found
**When** the person says the company they named is not one of the companies a lookup found, **the system shall** keep their words as the draft's counterparty — the name they gave, and the legal name where they gave one — and **shall not** match, substitute or store any company the lookup found in their place.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given
ears: event
uses: [legal-request.f.counterparty, legal-request.f.counterparty-name]
cases: [empty-input]
states: [legal-request.s.draft]
status: decided
decision: dec.2026-11-30.a-name-the-person-gave-is-kept-as-given
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found]
proofs: []
sources:
  - be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word"
  - be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them"
```

**The companies a lookup found are the options Clavia asks with, not the answer.** Clavia's
`intake-drafting` skill looks the other party up on the web before it asks anything about it, and
the companies it finds are what the question offers (`be:.claude/skills/intake-drafting/SKILL.md "One registered company fits: store it."`).
A name the lookup did not find is the person's own answer, and it is what the draft's counterparty
holds; the requirement is the same one the agent's own instructions carry
(`be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them"`).
It is the free-text counterparty dec.2026-11-15.counterparty-is-free-text-on-each-document settled
for the Repository, read onto the chat's draft.

```question
id: q.legal-intake-settings-create-request-what-an-unmatched-name-holds
blocks: [legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given]
ask: Clavia looks the other side up on the web when the person names it, and the companies a lookup finds become the options its question offers. When the person says their company is not one of them, what does the draft's counterparty hold — their own words, the closest company the lookup found, or both?
options: [the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place; the closest company the lookup found, stored as the counterparty, with Clavia saying which one it used; the person's words and the company the lookup found, stored side by side]
recommended: the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place
default_if_no_answer: the words the person gave, kept as they gave them, with no company the lookup found matched or stored in their place
door: two-way
level: edge
who: [engineering]
status: answered
answer: the first option, decided by engineering (Harshal Kotti) on 2026-11-30: the words the person gave are kept as they gave them, and no company the lookup found is matched or stored in their place. Carried by dec.2026-11-30.a-name-the-person-gave-is-kept-as-given
```

#### legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send · On a self-serve NDA the run goes as far as the finished draft and stops there
**When** an ask meets every self-serve test — a mutual NDA on our own paper, the other side already on the register, no file of theirs, and a matched rule that lets Clavia finish alone — **the system shall** carry out every step up to the send, filling the template in, putting the draft on the request, recording how far Clavia took it and leaving the request open with the draft ready, and **shall not** put that draft out for signature, which waits on a person pressing Send, so that no contract leaves the company without somebody having looked at it.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send
ears: complex
uses: [legal-request.f.nda-kind, legal-request.f.paper, legal-request.f.counterparty, legal-request.f.handling, legal-request.f.resolved-by, legal-request.f.status]
cases: []
states: [legal-request.s.draft, legal-request.s.drafting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-self-serve-nda-waits-for-a-hand]
proofs: []
sources:
  - pm:answers.md "Clavia does everything up to the send and a person presses Send"
  - pm:answers.md "No contract leaves the company unseen"
```

**The spec sends it, and one person has ruled that a hand does.** Section 5.3 of
`prd-work/spec/requests-prd-2026-10-30.md` has a self-serve NDA drafted from the template and put out
for signature straight away, with the request marked resolved by Clavia. Apoorva Ankit's ruling of
2026-10-30 keeps every part of that except the sending. She alone has ruled: the self-serve send was
never put to the senior lead, so his word is behind none of this, and how the spec and her answer
would rank against each other is left unwritten on purpose. Reinstating the immediate send is
therefore an open argument, to be had with whoever is asked, and not something either document
decides by itself.

**It unhooks the draft from the signing connector, which is a real change and not a detail.** The
configuration Part 1 ships with has every signing rule switched off
([dec.2026-10-30.part-1-ships-with-the-rules-switched-off](../../decisions/dec.2026-10-30.part-1-ships-with-the-rules-switched-off.md)),
so a send goes out through DocuSign and nobody may send at all until DocuSign is connected
([dec.2026-10-30.docusign-is-the-default-signing-service](../../decisions/dec.2026-10-30.docusign-is-the-default-signing-service.md)).
While the run did its own sending, that made the whole self-serve path wait on a connector. With the
send moved to a person, the two come apart: the drafting finishes on a workspace with no signing
service connected at all, the request sits there with a filled-in NDA on it, and the connector is
needed only at the moment somebody presses Send. So the connection requirement is unchanged and what
it reaches is narrower.

**The code is wrong about the spec and wrong about this ruling, in opposite directions.** The path a
person can actually click sends nothing and files nothing: the conversation adds a row to a store in
the browser and answers that the NDA is out for signature with both parties
(`fe:clavia/chat/chatStore.ts "useIntakeStore.getState().add(makeSelfServe(d, id, tpl))"`,
`fe:clavia/intake/requestDraft.ts "export const selfServe"`). Measured against the spec that is a
send that never happened; measured against this ruling it is a claim of a send that was not anybody's
to make. `f.submit-with-ai-reports-a-success-it-did-not-have` in `prd-work/findings.md` is the row,
and it is the one defect on this page that gets no better whichever way the question had gone.

**Why this rule lives on the create action and not in Chat.** What the ruling settles is where a
run stops — the last step the submitting automation performs on a self-serve ask — and that is a fact
about this automation, which is also the one that reads the matched rule's permission to let Clavia
finish (legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits).
Chat's part in it is only the words a conversation says about what happened, and those are already
held as screen text on chat-thread.ask; `part-1-chat` is not reopened here, and a rule about the last
step of the create run is not a change to anything that part decides.

#### legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request · The rules are run once, in the submitting run, and cannot be run over a request again
**If** the routing rules have already been run over a request, **then the system shall** not run them again, so no second run can give one request two owners or two routing lines on its thread.

```rule
id: legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request
ears: unwanted
uses: [legal-request.f.triaged, legal-request.f.rule-name]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.two-at-once]
proofs: []
sources:
  - pm:answers.md "a second run on a request that is already triaged refuses unless somebody asks for it again on purpose"
```

**Satisfied, and the mark that was missing has come back.** When this page was first written, routing
was a few lines inside the submitting run with no way in of its own, and the triaged column was
written by nothing — so there was nothing to refuse and nothing to test. LB-113 made routing an
automation again: `Legal Intake | Route Request` sets the triaged mark and refuses a second run on an
already-triaged request unless the caller asks for it again on purpose
(`be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "triaged is refused unless the caller asks for it again on purpose"`),
which is the refusal the PM asked for, word for word. The gated wrapper runs it exactly once per
submission and never passes the ask-again flag
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "again"`).

**One seam is left and it is harmless today.** `Legal Intake | Create Request` itself never sets the
mark, so a request submitted by the agent's own tool — which calls this automation directly rather
than through the wrapper — is routed by this run and left un-triaged. A later re-routing feature
would find such a request looking un-routed. Nothing reads the mark for any other purpose, so no
rule here depends on it.

#### legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported · A rule whose threshold cannot be read is named rather than passed over
**When** the run meets a routing rule whose deal-value threshold is not a number, **the system shall** name that rule and its unreadable value in the answer it gives back, rather than treating the condition as one that did not fit and routing the request by a later rule or by the fallback with nobody told.

```rule
id: legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported
ears: event
uses: [legal-request.f.rule-name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.fifty-thousand-in-words]
proofs: []
sources:
  - pm:answers.md "at both, because a rule saved before the builder was tightened would still run"
```

**The run still passes over it in silence, and more quietly than the old one did.** A threshold is
compared by pulling the digits out of both sides and reading the first number it finds; where there is
no number the comparison is against a not-a-number and is simply false
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "m.find() ? Double.parseDouble(m.group(1)) : Double.NaN"`).
So a rule saved with a threshold of about a million never fits anything, the request is routed by
whatever comes after it, and no warning is given. Half of the answer — the check at the builder — is
the Routing rules screen's and not this run's.

#### legal-intake-settings.legal-intake-create-request.r.every-rule-that-is-on-is-read · Every routing rule that is switched on is read, however many there are
**When** a request is matched against the rules, **the system shall** try each switched-on rule, in the order the workspace keeps them, with none left untried however long the list has grown, so that no request is placed by a later rule merely because an earlier one was never looked at.

```rule
id: legal-intake-settings.legal-intake-create-request.r.every-rule-that-is-on-is-read
ears: event
uses: [legal-request.f.rule-name, legal-intake-settings.f.design]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.every-rule-is-read]
proofs: []
sources:
  - pm:answers.md "a read cap to remove: page through every rule that is switched on, so no rule is ever unreachable"
```

**Satisfied, and again by the shape of the new store rather than by anything that was built.** The
rules are now a list inside one column of one settings row, read whole with that row, so there is no
page to turn and nothing to cut short. The read cap the PM asked to be removed has gone because the
read it capped has gone.

**A different read cap arrived in its place, and it is not this one.** To answer a rule that says to
take turns, the run reads the open requests to count who holds how many, and that read stops at five
hundred (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Open requests, for a rule that takes turns"` · `be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "limit"`). On a
workspace with more open requests than that, taking turns counts only some of them and hands the
request to somebody who is not in fact the least busy. A read cap is a bug candidate rather than a
product rule, so it is `f.take-turns-counts-only-five-hundred-open-requests` in
`prd-work/findings.md` and not a rule here.

#### legal-intake-settings.legal-intake-create-request.r.a-hand-picked-owner-is-never-overwritten · An owner somebody picked by hand is never overwritten by the rules
**If** a person chose who holds a request, **then the system shall** treat that choice as settled: a later matching of the rules shall touch neither who holds it, nor how much Clavia does of it, nor when it is owed, and shall only displace the person's choice where the caller says in so many words that it is to be displaced.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-hand-picked-owner-is-never-overwritten
ears: unwanted
uses: [legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.handling, legal-request.f.due]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-hand-picked-owner-stands]
proofs: []
sources:
  - pm:answers.md "running the rules again leaves the request alone entirely, unless somebody asks for it to be overwritten"
```

Satisfied for the same reason as
legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request: the rules
only ever run at the moment a request is made, when no person has picked anybody, and there is no way
to run them again. A caller that has already routed the request itself is honoured rather than
overruled, which is the same ruling read from the other end.

#### legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once · A request somebody on the legal team raises is assigned to them as it is stored
**When** the person raising a request is on the legal team, **the system shall** store the request with that person as its owner, naming them in both the owner's key and the owner's name, whoever the row records as the submitter, and **shall** let no routing rule pick an owner for it, so a lawyer or a legal admin who raises a request holds it from the moment it exists and never waits in Unassigned for somebody to hand it to them; a request raised by anybody who is not on the legal team is routed as it is today.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once
ears: event
uses: [legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-intake-settings-create-request-legal-raises-its-own, q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else]
examples: [legal-intake-settings.legal-intake-create-request.x.a-lawyer-raises-her-own-request, legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person]
proofs: [proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it, proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it]
sources:
  - pm:answers.md "a request raised by somebody on the legal team is assigned to that person as it is stored"
  - pm:answers.md "the person who raised it gets it if they are from legal team"
  - pm:request-2026-11-15-legal-raises-its-own.md "a request raised by a legal team member is auto assigned to that user"
```

**The raiser, not the submitter.** This run accepts a submitter who is not the caller, so a legal
admin can file a request on a business person's behalf. That request is the legal admin's: the PM
ruled that the person who raised it holds it whenever they are on the legal team, whoever the row
records as the submitter (q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else).
The submitter is still recorded as given. "On the legal team" on this page means holding the Legal
access side role, as legal-request.r.a-person-is-one-team-and-one-role reads it, not membership of
the old Legal team (dec.2026-11-19.side-and-level-roles-given-by-six-teams).

**Built on 2026-11-30, on the gated wrapper the app calls (Atlas LB-1154, LB-1155, LB-1248).** The
wrapper reads the caller's app roles and counts them as legal when one of them is in the settings row's
`legalAccess.legalSideRoleIds`, with no team id and no fixed fallback, and a failed read or an empty
setting counts as not legal
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "List legalSide = idsIn(asMap(value('legal_access')).legalSideRoleIds)"`,
`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "LB-1154: read the caller's roles in the app (a failed read holds no role)"`;
dec.2026-11-30.legal-on-create-is-the-legal-side-role). Until then it tested the caller's teams for the
old Legal team, so a first-level lawyer or a legal admin who held the side role got no owner. Create
Request itself still reads nothing of the kind: the rules read the
type, the paper and their own conditions, and the owner comes from them alone
(legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits). Since
LB-113 the routing that counts runs on the server after the row is stored, so the owner this rule
sets and the rules that would otherwise set one are two separate automations. For a request legal
raised the second does not run at all
(legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing),
so nothing can overwrite the raiser.

**Who may press Assign is untouched.** Only a legal admin may assign a request
(dec.2026-11-02.who-may-change-a-request), and this changes nothing about that: it is the system
giving the raiser their own work at the moment of creation, not a person pressing anything. A lawyer
who raises a request therefore holds it and cannot pass it on; a legal admin can.

#### legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing · Routing leaves a request legal raised entirely alone
**When** a request is raised by somebody on the legal team, **the system shall** run no routing rule over it at all, so no rule gives it a due date, a handling or a rule name and no routing line is written to its thread; the request keeps only what creation stored, with no due date, and the raiser sets the due date and the handling by hand.

```rule
id: legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing
ears: event
uses: [legal-request.f.due, legal-request.f.due-source, legal-request.f.handling, legal-request.f.rule-name]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-intake-settings-create-request-what-else-routing-gives-a-legal-raised-request]
examples: [legal-intake-settings.legal-intake-create-request.x.a-legal-raised-request-reaches-routing]
proofs: [proof.legal-intake-a-request-legal-raises-is-not-routed]
sources:
  - pm:answers.md "routing leaves a request legal raised entirely alone"
  - pm:answers.md "the raiser sets the due date and the handling by hand"
```

#### legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger · The run works out who is calling it and refuses a caller who may not act
**If** a caller who may not file a request calls this run, **then the system shall** refuse and write nothing, resolving who is calling first, and **shall** refuse a caller that files for somebody who is not themselves unless that caller is allowed to file for others.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-stranger-files-for-somebody-else]
proofs: []
sources:
  - pm:answers.md "gate it like the others, and refuse a caller who may not touch the request"
```

**This is built, and it is built one layer out.** `Legal Intake | Create Request` itself still has no
notion of a role: it takes the signed-in person's handle, name and email from the platform and writes
them as the submitter, and where the payload names a submitter by name or email it writes that
instead with the signed-in person's handle still attached
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map submitter = [userId: channelAsk ? str(p.submitterUserId) : userId, name: str(p.submitterName) ?: userName"`).
The gate is on the wrapper the app calls: it decides whether the caller may create a request, and
refuses without creating anything when they may not
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "Resolve the acting member and decide whether they may create a request"`,
`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "Refuse without creating anything"`).
It once read the team and resolved a member row; since dec.2026-10-31.intake-people-are-platform-users
it reads no member row and checks no role, and refuses only a caller who is not signed in
(`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "The caller is the signed-in platform user (dec.2026-10-31): no member record is read and no role is checked; roles come later."`).
That is the same gate as the one on legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked
today, which the answer asked for in shape — gate it like the others — but not in what it tests: any
signed-in user may file, so a caller who may not touch the request is not refused and
`f.create-is-not-gated` is open again for that half.

The submitter's name and email the caller sends are kept only on a channel call; any other call is
filed as the signed-in person: legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person.
That also stops a legal admin filing from the browser in a business person's name, which
legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person and its agreed
proof still expect: q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name asks the PM.

The same gate refuses a channel, which is not a signed-in person. Letting a real channel call through, and keeping the sender it names, is its own piece of work: legal-intake-settings.let-a-channel-caller-create, not built yet.

**Two halves of this rule are not met by that, and the page says which.** The gate is on the wrapper
and not on the automation, so the agent's own submit tool — which calls the automation directly —
goes through no gate at all. And nothing anywhere tests the second half of this rule: a caller may
still name somebody else as the submitter, and no check asks whether they are allowed to file for
others. `f.the-agent-path-to-create-goes-through-no-gate` and
`f.create-accepts-a-submitter-who-is-not-the-caller` in `prd-work/findings.md` are the two rows left.

#### legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person · A request made from a browser is filed as the signed-in person, whatever name it sends
**If** a call that is not a channel call sends a submitter name or email of its own, **then the system shall** file the request with the signed-in person's own name and contact email and **shall** keep the caller's words only when the run has resolved the call as a channel call, so no call through the gated submit can file a request in another person's name.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.a-browser-files-as-the-signed-in-person
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else]
proofs: [proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person]
sources:
  - pm:answers.md "gate it like the others, and refuse a caller who may not touch the request"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString(),"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "fwd_submitter_email: (channelCall ? text(value('submitter_email')) : email).toString()"
```

Built on 2026-11-30 (Atlas LB-1140, LB-1141), in Create Request (gated) v74 on QA. Before it, the
wrapper passed the caller's `submitterName` and `submitterEmail` on, and Create Request stored them
over the signed-in person's name. Two things it leaves as they were: a user key the caller sends on a
call that is not a channel call is still passed on, and Create Request, which the assistant's own
submit tool calls directly, still keeps a sent name.

#### legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request · One message is one request, however many things it asks for
**The system shall** turn each arriving message into a single request, however many separate things the person wrote into it, and **shall** at no point break one message up into two or more requests.

```rule
id: legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request
ears: ubiquitous
uses: [legal-request.f.linked-to, legal-intake-settings.f.split]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.three-asks-one-request]
proofs: []
sources:
  - pm:answers.md "three asks in one message go into ONE request, not three"
  - pm:answers.md "splitting is not a thing the product does"
```

Honoured, and honoured because nothing was built: one call makes one row, no node reads a message for
several asks, and the column declared for other requests one is tied to is written by nothing
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "linkedTo: []"`). The switch the
settings row still declares for splitting is
[legal-intake-settings.conflict.the-split-switch-was-decided-away](00-about.md#13-conflicts).

#### legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status · Routing gives a request an owner and a handling and leaves its status alone
**When** a rule gives a request an owner and a handling, **the system shall** leave its status at the opening one, and whoever has the work **shall** move it on from there.

```rule
id: legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status
ears: event
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.assignee-name]
cases: []
states: [legal-request.s.new]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.no-rule-fits]
proofs: []
sources:
  - pm:answers.md "routing leaves the status alone"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "properties.assigneeName"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "properties.handling"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "properties.triaged"
```

Honoured at this end. Route Request's write sets the owner, the handling, the rule's name, the due
date, the due source, the triaged mark and the last-active moment, and no status. The two halves of what happens next are on the change-one-field run:
legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work where the rules handed
the work to Clavia, and legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand where
they handed it to a lawyer. Neither is a thing this run does; the only reason the first half is named
here is that the owner and the handling this run stores are what decide which of the two applies.

## 3. Examples

```example
id: legal-intake-settings.legal-intake-create-request.x.the-counter-hands-out-the-number
rules: [legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter]
case: outside
states: []
given:
  - the settings row's counter reads 1052, and the highest number on any stored request is RQ-1049 because three requests were deleted
when: Ana presses Submit Request
then:
  - the counter is raised to 1053 and the request is stored as RQ-1052
  - the three numbers above RQ-1049 are not handed out again, because the counter never went back down for them
  - no stored request was read to work the number out
  - read back: the Intake list, opened next, shows the new request as RQ-1052
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.three-at-once
rules: [legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run]
case: same-time
states: []
given:
  - the counter reads 1052
  - four people press Submit Request inside the same instant
when: all four runs read 1052 and try to claim it
then:
  - three of them get 1052, 1053 and 1054, one on their first try and two after reading the counter again
  - the fourth loses three claims in a row, is answered with busy and a line saying other requests took the next three numbers first, and stores nothing at all
  - the form shows that person a message asking them to submit again, and no half-made request exists for them
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper
rules: [legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path]
case: outside
states: [legal-request.s.new]
given:
  - a channel hands in an ask titled "Northwind Ltd — mutual non-disclosure agreement", with no kind of work named, no file and our mutual NDA template ticked
when: the ask is submitted
then:
  - the kind of work is read off the words as an NDA, and the paper as ours because a template was ticked and no file came in
  - the ladder is the drafting one, and the request is stored at its first rung with the opening status
  - nobody holds it yet, and the routing rules are what decide that next
  - read back: the Intake list shows the new request as an NDA at the New status, with nobody in its Assigned to column until routing names one
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.no-rule-fits
rules: [legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits, legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status]
case: outside
states: []
given:
  - the workspace has saved no routing rules of its own, so the run uses the ones written into it
  - the ask is for advice on a question from the Finance team, which no rule names
when: the request is routed
then:
  - every rule that is on is tried in order and none of them fits
  - the Everything else rule decides: nobody holds it, a lawyer handles it, and it is due in its number of working days
  - the rule's own name is stored on the request, and the thread's second line says no routing rule fits it
  - the status is left at the opening one, as it would be had a rule named an owner: routing never moves it
  - read back: the Intake list, opened next, shows the request as New and Unassigned, and the reopened request's Activity tab ends with the line saying no routing rule fits
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-friday-evening-ask
rules: [legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days]
case: time
states: []
given:
  - the workspace works Monday to Friday, with a cutoff of five in the afternoon and the following Monday on its holiday list
  - an ask arrives at seven on a Friday evening and the rule that fits gives two working days
  - the person asking names no date of their own
when: the request is stored
then:
  - the count starts from Tuesday, because Friday evening is after the cutoff, the weekend is not worked and the Monday is a holiday
  - the date stored is Thursday at five in the afternoon of the workspace's own timezone
  - this run writes no due source; once Route Request runs, the due source reads `rule`, because the rule's two days set the date and nobody asked for one
  - read back: the Intake list shows the request due on that Thursday
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-review-with-no-document
rules: [legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready]
case: outside
states: [legal-request.s.draft]
given:
  - the Intake agent has built a draft for a contract review, with a counterparty and a deal value and no document attached
when: the agent submits the draft
then:
  - the run stops before claiming a number and answers that before it can go to legal it needs their document
  - the draft is left as a draft, still not ready, and no number has been spent
  - a second ask to submit the same draft after the document is attached goes through, and a third is refused by naming the number it already got
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.the-thread-write-fails
rules: [legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents]
case: part-done
states: []
given:
  - a draft for an NDA with one template ticked has been read, routed and given the number RQ-1052
when: the request is written and the step that writes its first two activity lines then fails
then:
  - RQ-1052 is on the Intake list, with its owner, its handling and its due date
  - its Activity tab is empty, so nothing on it says it was ever submitted or who it was routed to
  - its document count reads one and no document was made, because the loop that makes them comes after the thread
  - the counter has been spent and the caller is told the run failed, with nothing undone
  - read back: the Intake list shows RQ-1052, and its reopened page shows an empty Activity tab
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-document-call-fails
rules: [legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call]
case: outside
states: []
given:
  - the Intake agent submits a draft with two templates ticked and one uploaded file
when: the call that makes the document for the second template fails
then:
  - the first template's document and the uploaded file's document are both made, because the loop carries on past the failure
  - the request's document count reads three, and two documents exist
  - the same submission from the form instead stores a count of nought and then has three documents, because the form adds them itself after the request is made
  - read back: the reopened request lists two documents on its Documents tab
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.the-thread-opens-with-two-lines
rules: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines]
case: outside
states: []
given:
  - Ana submits an NDA for Northwind with one file of theirs attached, and the Large deals rule fits it and names Grace
when: the request is stored
then:
  - the first line is recorded as Ana and says she submitted the request with that file named in it
  - the second line, a second later, is recorded as Clavia, carries the sentence the conditions read and says Grace has it and how it is handled
  - neither line is marked for the person who asked, so neither shows on their own view of the request
  - read back: the reopened request shows the two lines on its Activity tab, and the requester view of it shows neither
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-failed-run
rules: [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind]
case: part-done
states: []
given:
  - a submission has claimed RQ-1052 and is about to write
when: any step of the run fails
then:
  - nothing a person can find exists under RQ-1052: not on the Intake list, not on any view, not on any thread
  - Ana is told the submission failed and submits again rather than finding a half-made request
  - today the run does the opposite: the request is written first, so a failure after that leaves RQ-1052 on the list with no thread and no documents
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.next-week
rules: [legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored]
case: time
states: []
given:
  - Ana asks for it by next week, and it is Wednesday the 28th
  - the rule that fits counts two working days, which lands on the Friday
when: the request is submitted
then:
  - next week is resolved there and then to a definite working day, and that day is kept in the request's own needed-by column
  - the later of the two is stored as the due date, so the rule's two days are a floor and Ana's later date stands
  - the due source records Ana, so the missing-details check stops asking for a date she has already given
  - had Ana asked for a Sunday, the date kept would be the Friday before it
  - read back: the Intake list shows the request due on the later of the two dates
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.the-conversation-stores-it
rules: [legal-intake-settings.legal-intake-create-request.r.the-conversation-submits-through-this-run]
case: outside
states: [legal-request.s.draft]
given:
  - Ana has described an NDA in the conversation and the draft beside it holds the whole ask
when: Ana submits from the conversation and then reloads the page
then:
  - this automation runs, claims a number from the counter and sends the draft to legal
  - the number Ana is shown is that number, and opening it finds the request
  - after the reload the request is still there, on the Intake list like any other
  - today Submit with AI opens the simulated conversation instead, which stores nothing, so the number Ana is shown is made up in the browser
  - read back: the Intake list, after the reload, shows the request under the number Ana was given
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-self-serve-nda-waits-for-a-hand
rules: [legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send]
case: outside
states: [legal-request.s.draft, legal-request.s.drafting]
given:
  - Ana asks for a mutual NDA on our own paper with Northwind, who is already on the register, and attaches nothing
  - the rule that matches lets Clavia finish on its own, and the workspace has no signing service connected
when: Ana submits the ask
then:
  - the NDA is filled in from our template, put on the request, and the request is left open with the draft ready on it
  - nothing goes out for signature: the envelope waits for a person to press Send, and nobody is told the NDA has been sent
  - the whole of that happens with no signing service connected, because only the send needs one
  - today the conversation adds a row to a store in the browser and answers that the NDA is already out for signature with both parties
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.two-at-once
rules: [legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request]
case: same-time
states: []
given:
  - RQ-1052 was routed when it was submitted, and the Privacy rule gave it to Elena
when: somebody tries to have the rules run over RQ-1052 a second time
then:
  - there is nothing to call: the rules run only inside the submitting run, and no screen and no automation reaches them again
  - Elena keeps it, and no second routing line appears on the thread
  - nothing on RQ-1052 records that its rules were ever run, because the run writes no triaged mark
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.fifty-thousand-in-words
rules: [legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported]
case: outside
states: []
given:
  - the Large deals rule was saved with a yearly value threshold of "about a million"
  - a customer contract worth two million comes in, which that rule is meant to catch
when: the request is routed
then:
  - the run says in its answer that the Large deals rule has a threshold it cannot read, and names the value
  - today it says nothing: the comparison is against a value that is not a number, so the condition simply does not fit
  - the request is routed by a later rule or by Everything else, and nobody is told the rule they rely on never fires
  - read back: the reopened request shows the rule that did route it, a later one or Everything else, and nothing about Large deals
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.every-rule-is-read
rules: [legal-intake-settings.legal-intake-create-request.r.every-rule-that-is-on-is-read]
case: outside
states: []
given:
  - the workspace has saved sixty routing rules, and the one that fits this ask is the fifty-eighth
when: the request is routed
then:
  - all sixty are read in order and the fifty-eighth decides
  - no rule is skipped because of where it sits in the list, since the whole list comes in with the settings row
  - read back: the reopened request names the fifty-eighth rule as the one that routed it
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-hand-picked-owner-stands
rules: [legal-intake-settings.legal-intake-create-request.r.a-hand-picked-owner-is-never-overwritten]
case: outside
states: []
given:
  - Roger took RQ-1052 on himself by hand after it was submitted, and changed nothing else
when: anybody asks for the routing rules to be applied to RQ-1052
then:
  - Roger keeps it, the handling stays as it was and the due date is untouched
  - today that holds because there is no way to apply the rules to a request that already exists
  - a caller that routes the request itself at submission is honoured rather than overruled, which is the same ruling from the other end
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-lawyer-raises-her-own-request
rules: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
case: who-may
states: []
given:
  - Grace is a lawyer on the legal team, and no routing rule names her
  - she opens the request form herself to open an NDA with Northwind Ltd, because the deal came to her directly
when: she submits the form
then:
  - the request is stored with Grace as its owner, her handle in the owner's key and her name beside it
  - no routing rule is allowed to pick an owner for it, so the Everything else rule does not leave it in Unassigned
  - the status is left at the opening one, as routing would leave it, so the request reads New with Grace's name on it
  - the form's confirmation names Grace as the person who has it, and does not say it waits in Unassigned
  - read back: the Intake list, opened next, shows the new request as New with Grace in its Assigned to column and nothing in Unassigned
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person
rules: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
case: who-may
states: []
given:
  - Priya is a legal admin on the legal team
  - she files a request on behalf of Tom, a sales manager who is not on the legal team, so the row records Tom as the submitter
when: the request is stored
then:
  - the request is stored with Priya as its owner, because she raised it and she is on the legal team
  - Tom is still recorded as the submitter
  - no routing rule picks an owner for it
  - read back: the request page shows Priya under Assigned to and Tom as the person who asked
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-legal-raised-request-reaches-routing
rules: [legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing]
case: outside
states: []
given:
  - Grace, a lawyer on the legal team, raises an NDA request, and a routing rule for NDAs with 3 working days and Clavia-first handling is on
when: the request is stored
then:
  - no routing rule is run over it, so the NDA rule's 3 working days and its handling are not applied
  - the request has no due date and no rule name, and its thread has no routing line
  - Grace sets the due date and the handling by hand on the request page if she wants them
  - read back: the request page shows Grace as owner, no due date, and no routing rule named
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-stranger-files-for-somebody-else
rules: [legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger]
case: who-may
states: []
given:
  - actor.link-guesser has found the automation and calls it with a submitter name of Ana Flores and an email of Ana's
when: the call is made
then:
  - the run works out who is calling, finds they may not file a request, refuses and writes nothing
  - today it refuses nobody: it claims a number, stores the request with Ana's name and email as the submitter, and opens a thread recorded as the caller
  - no node of the run reads a member row or asks what the caller may do
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.three-asks-one-request
rules: [legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request]
case: outside
states: []
given:
  - one email from Sales asks for an NDA, a review of a supplier's paper and advice on a renewal
when: the email is handed in
then:
  - one request is made, holding all three asks in the words the person wrote
  - no second or third request is made, and nothing records siblings, because the column for them is written by nothing
  - read back: the Intake list shows one new request for the email, not three
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-company-no-lookup-found
rules: [legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given]
case: empty-input
states: [legal-request.s.draft]
given:
  - Priya asks in a Submit with AI chat for an NDA with a company called Kestrel Freight, and Clavia's web lookup finds no registered company of that name
when: Priya says the company is not one of the companies the lookup found
then:
  - the request is with Kestrel Freight, the words Priya gave, and nothing else
  - no company the lookup found is matched to it or stored in its place, and no name is changed to fit one
  - read back: reopening the chat's draft shows its Counterparty as Kestrel Freight, the name Priya wrote
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days
rules: [legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days]
case: time
states: []
given:
  - the routing rules are switched off, and the team works Monday to Friday in India time
  - Nora, a requester who is not on the legal team, submits a question on Monday 30 November at 11:00 and asks for no date
when: the request is stored and routed
then:
  - no rule fits, so nobody holds it
  - it is due on Thursday 3 December at 17:00 India time, and its due source is default
  - read back: the Intake list shows the request due on 3 December, and the request page's due date says it is the workspace default
proof: proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days
```

```example
id: legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one
rules: [legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds]
case: outside
states: []
given:
  - Nora, a requester, fills in the form, picks one file of her own under Their paper and submits it
when: the request is stored and her paper is added
then:
  - the request holds one document, and its document count is 1, not 0
  - read back: the reopened request's Documents tab shows the one document and the stored count reads 1
proof: proof.legal-intake-the-count-is-the-papers-the-request-holds
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-picked-template-stays-on-the-request
rules: [legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from]
case: outside
states: []
given:
  - Nora, a requester, fills in the form, picks our Mutual NDA template and submits it
when: the request is stored and the template's first draft is added
then:
  - the request's templates hold Mutual NDA's key
  - the request holds exactly one document, the first draft, and its count reads 1
  - the Mutual NDA template is unchanged
  - a request she submits with no template paper keeps the templates it already held, a chat draft's included
  - read back: the reopened request still holds Mutual NDA's key and one document
proof: proof.legal-intake-a-picked-template-stays-on-the-request
```

```example
id: legal-intake-settings.legal-intake-create-request.x.the-submitted-line-names-the-paper
rules: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines]
case: outside
states: []
given:
  - Nora, a requester, fills in the form, picks one file of her own under Their paper and submits it
when: the request is stored and her paper is added
then:
  - the submitted line, recorded as Nora, reads "submitted the request with" and the file's name
  - a request she submits with no paper keeps the line "submitted the request"
  - read back: the reopened request's Activity tab shows the submitted line naming the file
proof: proof.legal-intake-the-submitted-line-names-the-papers
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else
rules: [legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person]
case: who-may
states: []
given:
  - Nora, a requester, is signed in, and her browser sends a submit naming Dan, with Dan's email, as the submitter
when: the request is stored
then:
  - the request is filed as Nora, with her name and her email, and Dan's name is on no part of it
  - read back: the Intake list and the request page name Nora as the person who submitted it
proof: proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | legal-request.l.submitter | keep | the platform's own user record is never written: the run takes the signed-in person's handle from the run context and copies it onto the request it makes, and reads no row to do it | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | today | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map submitter = [userId: channelAsk ? str(p.submitterUserId) : userId, name: str(p.submitterName) ?: userName" |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | legal-request.l.templates | keep | a template row is read for its key and whether it is offered, its live flag today and its Published status once Templates is built (legal-template.c.is-offered), and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it, from its last published version, is a document of its own; the request keeps the template's key in its templates, also when the template came as a paper on the gated path (legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from) | n/a: the template row itself is not touched | today | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "legal_template" · be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "properties.templateIds" |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | legal-activity.l.request | keep | the two lines this run opens the thread with are given the id of the request it has just written, and the request row is not read or changed again to attach them | n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields | today | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "asMap(a) + [requestId: requestId]" |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | legal-activity.l.who | copy | whoever the run is acting as is copied into each of the two lines rather than pointed at, so the lines read the same for ever afterwards however the platform user behind them changes; the Clavia line carries no handle at all | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | today | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "acts << [who: submitter, ev: 'submit'" |

## 5. People part way through
None: a request is made here, so nobody is yet part way through it. The three waits the request
record holds are entered and left by legal-activity.legal-intake-update-field, and that page carries
their rows.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.legal-intake-create-request.k.same-time | same-time | legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run |
| legal-intake-settings.legal-intake-create-request.k.copy | copy | n/a: a request is never copied and the settings row is never copied; a second ask is a second request with its own number from the counter, and the counter is a single column on a single row that no run duplicates |
| legal-intake-settings.legal-intake-create-request.k.outside | outside | legal-intake-settings.legal-intake-create-request.x.a-document-call-fails |
| legal-intake-settings.legal-intake-create-request.k.who-may | who-may | legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger |
| legal-intake-settings.legal-intake-create-request.k.time | time | legal-intake-settings.legal-intake-create-request.r.counts-the-due-date-in-working-days |
| legal-intake-settings.legal-intake-create-request.k.part-done | part-done | legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents |
| legal-intake-settings.legal-intake-create-request.k.call-fails | call-fails | legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents |
| legal-intake-settings.legal-intake-create-request.k.changed-while-open | changed-while-open | n/a: the request form reads and writes only `legal-intake-settings.f.next-number`, the counter it claims a number from. The other writer of this thing's fields, legal-template.open-in-editor, only ever writes `legal-intake-settings.f.template-library-folder`, which the form never reads or shows, so a session open on the form cannot go stale over a field it never held |
| legal-intake-settings.legal-intake-create-request.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.t.submit | screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | the run also spends a number from the workspace's counter whether or not it finishes, routes the request by the rules kept in the settings window, counts a due date in working days and opens the thread with two lines; the button says none of it, and the busy answer it may get back reads to the person as a plain ask to submit again | legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run | no |
| legal-intake-settings.legal-intake-create-request.t.submitted-toast | screen.request-form.submit | the request number, then either a name saying who has it or the words that it waits in Unassigned | the name shown is the one the browser's own reading of the routing rules picked, and the run stores that same name because the form sends its answer in; so the words match the record, while the rules behind them are the ones on the routing-rule record and not the ones this run would otherwise have used | legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits | yes |

## 8. Open questions

```question
id: q.legal-intake-settings-create-request-write-order-against-nothing-left
blocks: [legal-intake-settings.legal-intake-create-request.r.writes-the-request-before-its-thread-and-its-documents]
ask: This rule says the run writes the request first, then its thread, then its documents, so a run that stops part way leaves a request with no thread and no documents. The decided rule legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says the opposite: the request is written last, so a failure leaves nothing anybody can find. No build can pass a test of both. Should this rule be retired, since your answer already says the request is written last?
options: [retire this rule: the decided rule stands, the request is written last and a failure leaves nothing; keep this rule as the order the build must have, and change the decided rule's way of getting there to an undo after the fact; keep both and say which one wins when they disagree]
recommended: retire this rule: the decided rule stands, the request is written last and a failure leaves nothing
default_if_no_answer: retire this rule: the decided rule stands, the request is written last and a failure leaves nothing
door: two-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-intake-settings-create-request-legal-raises-its-own
blocks: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
ask: When somebody on the legal team raises a request themselves, who holds it — the routing rules' pick, as today, or the person who raised it?
options: [the person who raised it, assigned as the request is stored, with no rule picking an owner; the routing rules decide as they do for a business requester, and a legal member who wants their own request takes it afterwards; the person who raised it, unless a rule names somebody else, in which case the rule wins]
recommended: the person who raised it, assigned as the request is stored, with no rule picking an owner
default_if_no_answer: the person who raised it, assigned as the request is stored, with no rule picking an owner
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "a request raised by somebody on the legal team is assigned to that person as it is stored". Her words were pm:request-2026-11-15-legal-raises-its-own.md "a request raised by a legal team member is auto assigned to that user". A request raised by anybody who is not on the legal team is routed exactly as it is today. The two follow-ups below were answered on LB-867
```

```question
id: q.legal-intake-settings-create-request-what-else-routing-gives-a-legal-raised-request
blocks: [legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing]
ask: A request legal raised comes out of creation with its owner already set. Does the routing run that follows still give it a due date, a handling and a rule name, or does it leave the whole request alone as it does for an owner picked by hand? Read strictly, leaving it alone means a request with an owner, no due date and no handling.
options: [routing still runs for everything but the owner, so the matched rule's working days and handling are stored and only the owner is left as it is; routing leaves the request entirely alone, and the raiser sets the due date and the handling by hand; the Everything else rule's days and handling are used for every legal-raised request, without matching any rule]
recommended: routing still runs for everything but the owner, so the matched rule's working days and handling are stored and only the owner is left as it is
default_if_no_answer: routing still runs for everything but the owner, so the matched rule's working days and handling are stored and only the owner is left as it is
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: not the recommended option — routing leaves the request entirely alone, and the raiser sets the due date and the handling by hand. pm:answers.md "routing leaves a request legal raised entirely alone". Her words on LB-867: "leave the request alone"
```

```question
id: q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else
blocks: [legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
ask: This run accepts a submitter who is not the caller, so a legal admin can file a request on a business person's behalf and the row records the business person as the submitter. Whose request is that — the legal admin who raised it, or nobody, with routing deciding as usual? Your words name the raiser, which would hand legal admins every request they file for the business.
options: [the request goes to whoever the row records as the submitter, so a request filed for a business person is routed as usual; the legal member who raised it holds it, whoever the submitter is, because they are the one who raised it; the legal member holds it only where they are also the submitter, and anything filed for somebody else is routed as usual]
recommended: the legal member holds it only where they are also the submitter, and anything filed for somebody else is routed as usual
default_if_no_answer: the legal member holds it only where they are also the submitter, and anything filed for somebody else is routed as usual
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: not the recommended option — the legal member who raised it holds it, whoever the submitter is. pm:answers.md "the person who raised it gets it if they are from legal team"
```

```question
id: q.legal-intake-settings-re-route-and-a-hand-set-due
blocks: [legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored, legal-request.f.due-source]
ask: A lawyer can set a request's due date by hand, and the source then reads manual. Running the routing rules again on purpose (again = true) recomputes the due date from the rule and the date the person asked for, so it can replace the lawyer's date and relabel its source as requester or rule. This was already so for a rule with working days before LB-94. Which should win when a request is routed again?
options: [a due date set by hand stays, with its source, and routing again changes only the owner and the handling; routing again recomputes the due date as today, and a person sets it by hand again afterwards if they want; routing again keeps the later of the hand-set date and the recomputed one, and the source names whichever won]
recommended: a due date set by hand stays, with its source, and routing again changes only the owner and the handling
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-intake-settings-notice-deadline-on-a-day-off
blocks: [legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored, legal-request.f.needed-by]
ask: When the date a person asks for lands on a weekend or a holiday, it now moves back to the working day before it (dec.2026-11-01.a-needed-by-on-a-day-off-moves-back, decided by the developer). The same column holds a termination's notice deadline, so a notice deadline on a Sunday is now kept as the Friday before. Is that right for every kind of request, or should a legal deadline be kept as stated?
options: [every needed-by date, notice deadlines included, moves back to the working day before; a notice deadline is kept exactly as stated and only other needed-by dates move back; no date moves: every needed-by date is kept as stated, weekend or not]
recommended: every needed-by date, notice deadlines included, moves back to the working day before
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-intake-settings-self-serve-nda-sends-itself
blocks: [legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send, legal-request.f.resolved-by, legal-request.f.handling]
ask: On the one kind of ask nobody in legal needs to see — a mutual NDA on our own paper, the other side already on the register, nothing of theirs attached, and a matched rule that lets Clavia finish — how far should the submitting run go? The 2026-10-30 Intake spec has it drafted and put out for signature in the same breath. Sending a contract to somebody outside the company cannot be taken back afterwards.
options: [the run drafts it and stops, and a person presses Send, so every contract that leaves the company has been seen by somebody; the run drafts it and sends it in the same run, marking the request resolved by Clavia, as the spec describes; the run drafts it and sends it only where an admin has switched self-serve sending on for that kind of ask, so the choice is a workspace's rather than the product's]
recommended: the run drafts it and stops, and a person presses Send, so every contract that leaves the company has been seen by somebody
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option, and the recommended one — pm:answers.md "Clavia does everything up to the send and a person presses Send", on the ground pm:answers.md "No contract leaves the company unseen". Everything the spec's section 5.3 describes up to that point stands: the template is filled in, the draft goes on the request, and how far Clavia took it is recorded. Only the send moves to a person. Two consequences are written beside the rule. The draft stops waiting on the signing connector, because pm:answers.md "drafting is finished whether or not a signing service is connected, and the connection is only needed at the moment a person sends" — so dec.2026-10-30.docusign-is-the-default-signing-service and dec.2026-10-30.part-1-ships-with-the-rules-switched-off reach the send and no longer reach the drafting. And the deployed path disagrees with the spec and with this answer at once, sending nothing while saying it has sent, which is f.submit-with-ai-reports-a-success-it-did-not-have. This is Apoorva Ankit's answer alone: the senior lead was not asked about the self-serve send, so the departure from the spec rests on her and on nobody above her, and whether the spec's immediate send is ever reinstated is unsettled
```

```question
id: q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name
blocks: [legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person, legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
ask: Since 30 November a request made from the browser is filed as the signed-in person, whatever name it sends (dec.2026-11-30.a-browser-files-as-the-signed-in-person, LB-1140). That stops anyone filing in another person's name, but it also stops a legal admin filing for a business person, which your answer on who holds such a request starts from, and its test now fails. May a legal admin, or anyone, file from the browser in another person's name, and if so, who counts as allowed?
options: [nobody files in another person's name from the browser; a request is always the signed-in person's, and a legal admin who acts for somebody names them in the request; a legal admin may name another person as the submitter, and everybody else is filed as themselves; anyone on the legal team may name another person as the submitter, and everybody else is filed as themselves]
recommended: a legal admin may name another person as the submitter, and everybody else is filed as themselves
default_if_no_answer: nobody files in another person's name from the browser; a request is always the signed-in person's, and a legal admin who acts for somebody names them in the request
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line
blocks: [legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing]
ask: Since 30 November the gated submit keeps Clavia's opening line on every new request (dec.2026-11-30.clavia-opens-every-thread). On a request somebody on the legal team raises, that line now reads "gave this to Grace, who raised it" and says no routing rule was run. Your rule says routing leaves such a request entirely alone and no routing line is written to its thread, and its test wants the submitted line only. Should a request legal raises carry that one Clavia line?
options: [yes: keep the one Clavia line naming the raiser, since it runs no rule and only says who holds it, and change the rule's words and its test to allow it; no: a request legal raises gets the submitted line only, and the gated submit writes no Clavia line for it; yes, but with other words that do not sound like routing]
recommended: yes: keep the one Clavia line naming the raiser, since it runs no rule and only says who holds it, and change the rule's words and its test to allow it
default_if_no_answer: no: a request legal raises gets the submitted line only, and the gated submit writes no Clavia line for it
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-intake-settings-create-document-count-is-a-promise
blocks: [legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call, legal-request.f.document-count]
ask: Documents are made two different ways. The agent's draft path sends its templates and files to this automation, which makes a document for each and stores a count that matches. The form sends neither: it submits the request, which stores a count of nought, and then calls the document automation itself once per template and once per file. So a request made from the form says it has no documents while having several. Which way is the one to keep, and what is the count for?
options: [the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count; the form keeps making its own documents and this automation stops storing a count at all, with the number of documents counted from the document rows whenever it is shown; both ways stay and the count is written by the document automation each time it makes one, so whoever made it the number is right]
recommended: the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count
default_if_no_answer: the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

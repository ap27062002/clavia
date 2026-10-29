---
id: legal-intake-settings.legal-intake-create-request
kind: action
thing: legal-intake-settings
verb: domain
title: Submit a request to legal
who_may: [actor.requester, actor.lawyer, actor.legal-admin, actor.clavia]
started_from: [screen.request-form.submit]
started_by: []
touches: [legal-activity.l.request, legal-request.l.templates]
writes_fields: [legal-intake-settings.f.next-number, legal-request.f.number, legal-request.f.title, legal-request.f.type, legal-request.f.pipe, legal-request.f.stage, legal-request.f.status, legal-request.f.urgent, legal-request.f.due, legal-request.f.received, legal-request.f.source, legal-request.f.where, legal-request.f.thread, legal-request.f.submitter, legal-request.f.handling, legal-request.f.followers, legal-request.f.linked-to, legal-request.f.detail, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.document-count, legal-request.f.last-activity-at, legal-request.f.open-comments, legal-request.f.signed-count, legal-request.f.portal-token, legal-request.f.assignee-name, legal-request.f.rule-name, legal-request.f.delegated-to, legal-request.f.submitted-at, legal-request.f.missing, legal-request.f.ready, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.rule, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.submit, kind.legal-activity-ev.clavia]
edits_kinds: []
status: draft
old_ids: []
---

# Submit a request to legal

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-legal-intake-create-request.md](../../answers/legal-intake-settings-legal-intake-create-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Intake | Create Request` makes a request from the New request form, or sends the assistant's chat draft to legal. It reads the type and the path, takes the next number from the settings row's counter, and writes the first two lines of the thread. Since LB-113 the app calls it through `Legal Intake | Create Request (gated)`, which then runs `Legal Intake | Route Request` on the new row, so the routing rules are run on the server and a route the screen sends is ignored; since LB-93 that wrapper also takes back a run that breaks part way. The assistant's own submit tool still calls `Legal Intake | Create Request` directly, so a chat draft submitted there is not routed this way. Its page sits under legal-intake-settings because it writes that row's counter. It took over from the retired create and route pages (chg.2026-10-29.intake-moves-to-legal-objects); the rules the PM decided on those follow below with new ids.

## 2. Rules

#### legal-intake-settings.legal-intake-create-request.r.claims-the-next-number · Each request takes the next number from the counter
**When** a request is submitted, **the system shall** take the settings row's next number by compare-and-set, trying up to three times, move the counter on by one, and name the request RQ- and that number.

```rule
id: legal-intake-settings.legal-intake-create-request.r.claims-the-next-number
ears: event
uses: [legal-intake-settings.f.next-number, legal-request.f.number]
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.two-at-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1515 "claimed: n, attempts"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1129 "INCREMENT"
```

#### legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path · The type is given or read from the words, and the type picks the path
**When** a request is submitted, **the system shall** keep the type it is given if it is one of the seven, or else read it from the words, and pick the path: advice for Advice, notice for Termination, sign for Signature, review for their paper, and draft otherwise; it starts New at the first rung.

```rule
id: legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path
ears: event
uses: [legal-request.f.type, legal-request.f.pipe, legal-request.f.paper, legal-request.f.status]
cases: [outside]
states: [legal-request.s.new]
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (!TYPES.contains(type)) {"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String pipe = type == 'Advice' ? 'advice'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "status: 'new'"
```

#### legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits · The first routing rule that fits decides the owner, the handling and the due date
**When** a request is submitted, **the system shall** take the first routing rule that is on and whose conditions all fit, or leave it unassigned for a lawyer under the name No routing rule fits when none fits, and store who has it, how Clavia handles it, the rule's name, and a due date that many working days on, at five in the afternoon in the settings time zone. The screen's own route is not used.

```rule
id: legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.handling, legal-request.f.rule-name, legal-request.f.due, legal-intake-settings.f.design]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:1966 "6ae3110f56c6807dc1e6dbdf"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:1564 "Routing at submission"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_0.json:1030 "String NO_FIT = 'No routing rule fits'"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_0.json:1030 "the first fit in rule order wins"
```

#### legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready · A chat draft goes to legal only when nothing blocks it
**If** the draft sent is not a draft any more, or still lacks something that blocks it, **then the system shall** refuse and say what blocks it; **when** it is sent, **it shall** clear its missing list and mark it ready.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready
ears: complex
uses: [legal-request.f.status, legal-request.f.missing, legal-request.f.ready]
cases: [outside]
states: [legal-request.s.draft]
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-review-with-no-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:963 "Before it can go to legal: "
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:963 "already submitted as "
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1704 "set.ready = true"
```

#### legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked · Anybody signed in may submit, and is recorded as the person who asked
**When** a request is submitted, **the system shall** record the signed-in person as the person who asked, unless the ask names somebody else, and **shall** run no role test.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "Map submitter = [userId: userId, name: str(p.submitterName) ?: userName"
```

#### legal-intake-settings.legal-intake-create-request.r.writes-two-lines · Submitting writes two lines: the ask and the routing
**When** a request is submitted, **the system shall** write two thread lines: the person who asked submitting it, and the routing line that names the rule. Create Request's own first routing line is taken out once Route Request has written the real one.

```rule
id: legal-intake-settings.legal-intake-create-request.r.writes-two-lines
ears: event
uses: [legal-activity.f.who, legal-activity.f.rule]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "acts << [who: submitter, ev: 'submit'"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_0.json:1030 "ev: 'assign'"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:2345 "clavia"
```

#### legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind · A run that cannot finish leaves nothing stored
**If** a submission breaks part way, after something is already stored, **then the system shall** take back all of it — the request, its documents, its lines and its number — and tell the person it failed. Today the gated wrapper does this: it deletes the documents and lines that run wrote and the request it made, puts a submitted draft back as it was, and gives the number back when no later submission has taken the next one; a number claimed by a run that stopped before its row was stored is not given back.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind
ears: unwanted
uses: [legal-request.f.number]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.a-failed-run]
proofs: []
sources:
  - pm:answers.md:18 "undo everything and tell the person the submission failed"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:3798 "The submission failed, so nothing was kept"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:3531 "properties_nextNumber"
```

#### legal-intake-settings.legal-intake-create-request.r.a-date-the-person-asked-for-must-be-captured · A date the person asked for is resolved to a working day and kept as theirs
**When** somebody asking gives a date, **the system shall** fix it to one working day at the moment of submitting, so next week becomes a date, and keep it as theirs. Today the draft keeps the date in `neededBy`, and the due date is the rule's working days alone.

```rule
id: legal-intake-settings.legal-intake-create-request.r.a-date-the-person-asked-for-must-be-captured
ears: event
uses: [legal-request.f.due, legal-request.f.due-source, legal-request.f.needed-by]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.next-week]
proofs: []
sources:
  - pm:answers.md:11 "a phrase like next week is resolved to a definite working day when the request is submitted"
```

#### legal-intake-settings.legal-intake-create-request.r.the-rules-days-are-a-floor · The rule's working days are a floor the person who asked may exceed and never undercut
**While** the person who asked has named a date, **the system shall** store the later of that date and the matched rule's working days, and record the person who asked as the due source even when the floor overrode their date; **when** nobody named one, it shall store the rule's days with the rule as the source. Today the run stores the rule's days and writes no due source at all.

```rule
id: legal-intake-settings.legal-intake-create-request.r.the-rules-days-are-a-floor
ears: complex
uses: [legal-request.f.due, legal-request.f.due-source, legal-request.f.needed-by]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-request-due-source-hides-the-real-origin]
examples: [legal-intake-settings.legal-intake-create-request.x.next-week]
proofs: []
sources:
  - pm:answers.md:11 "the matched routing rule's working days are a floor, so a requester may ask for more time than the rule gives and never for less"
  - pm:answers.md:25 "the source records the requester, because they did answer and their date was only overridden by the floor"
```

#### legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request · A request already routed is not routed again by accident
**If** routing is asked for again on a request it has already placed, **then the system shall** refuse and store nothing, unless a person asks for it again on purpose. Today Route Request sets `triaged` and refuses a second run without `again`; the gated wrapper runs it once per submission, without `again`, and Create Request never sets `triaged`, so the first run is never refused.

```rule
id: legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request
ears: unwanted
uses: [legal-request.f.triaged]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.two-at-once]
proofs: []
sources:
  - pm:answers.md:17 "a second run on a request that is already triaged refuses unless somebody asks for it again on purpose"
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_6.json:1971 "again"
```

#### legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported · A threshold that is not a number is caught at the builder and at the run
**When** somebody saves a routing rule whose value limit is not a number, **the system shall** refuse the save, and **when** a submission meets such a limit saved earlier, **it shall** name the rule and the value in its message. Today a value that is not a number fits nothing, silently.

```rule
id: legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported
ears: complex
uses: [legal-request.f.rule-name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.fifty-thousand-in-words]
proofs: []
sources:
  - pm:answers.md:23 "at both, because a rule saved before the builder was tightened would still run"
```

#### legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status · Routing gives a request an owner and a handling and leaves its status New
**When** a rule gives a request an owner and a handling, **the system shall** leave its status New, and Clavia or the assignee moves it on: see legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work and legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand.

```rule
id: legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status
ears: event
uses: [legal-request.f.status, legal-request.f.handling]
cases: []
states: [legal-request.s.new]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper]
proofs: []
sources:
  - pm:answers.md:13 "routing leaves the status alone and Clavia moves it itself when it starts work"
```

## 3. Examples

```example
id: legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper
rules: [legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path, legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits, legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked, legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.routing-sets-an-owner-and-not-the-status]
case: outside
states: [legal-request.s.new]
given:
  - Roger is signed in and fills the form for a mutual NDA on our paper
  - the first rule that fits is NDAs on our paper, which gives it to Clavia end to end in two working days
when: Roger presses Submit Request
then:
  - the request is an NDA on the draft path, New, at the first rung
  - Roger is the person who asked, and nobody checked his role
  - Clavia handles it, the rule's name is stored, and it is due two working days on at five in the afternoon
  - the thread has two lines: Roger's submission, and Clavia's routing line
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.two-at-once
rules: [legal-intake-settings.legal-intake-create-request.r.claims-the-next-number, legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request]
case: same-time
states: []
given:
  - the counter reads 1060, and Roger and Mia submit at the same moment
when: both runs take a number
then:
  - one request is RQ-1060 and the other RQ-1061, because the second compare-and-set sees the counter moved and tries again
  - neither is routed twice
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-review-with-no-document
rules: [legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready]
case: outside
states: [legal-request.s.draft]
given:
  - Roger's chat draft is a contract review on their paper, with no document attached
when: the assistant sends it to legal
then:
  - the run refuses with Before it can go to legal and names their document
  - the draft stays a draft
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.a-failed-run
rules: [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind]
case: part-done
states: []
given:
  - RQ-1060 has been stored and its number taken
when: the thread lines fail to write
then:
  - the request is undone and no number is used up
  - Roger is told the submission failed, and submits again
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.next-week
rules: [legal-intake-settings.legal-intake-create-request.r.a-date-the-person-asked-for-must-be-captured, legal-intake-settings.legal-intake-create-request.r.the-rules-days-are-a-floor]
case: time
states: []
given:
  - on Wednesday the 28th Ana asks for it next week, and the rule that fits counts two working days
when: the request is submitted
then:
  - next week is resolved there and then to a definite working day, Thursday the 5th
  - the due date is the 5th, the later of the two, and its source is the person who asked
  - had Ana asked for tomorrow, the due date would be the rule's, and its source would still say she asked
proof: none
```

```example
id: legal-intake-settings.legal-intake-create-request.x.fifty-thousand-in-words
rules: [legal-intake-settings.legal-intake-create-request.r.an-unreadable-threshold-is-reported]
case: outside
states: []
given:
  - a rule saved earlier has a yearly value threshold written as fifty thousand in words
when: a request is submitted with a deal value
then:
  - the run names that rule and the value it could not read
  - nobody is left with a rule that reads as on and fits nothing
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | legal-activity.l.request | keep | the new request gets its first two thread lines | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | today | see legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | legal-request.l.templates | keep | the templates picked are named on the request and are not changed | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path | today | see legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path |

## 5. People part way through
None: a new request holds nobody part way through anything, and a sent draft leaves the Draft state.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.legal-intake-create-request.k.same-time | same-time | legal-intake-settings.legal-intake-create-request.r.claims-the-next-number |
| legal-intake-settings.legal-intake-create-request.k.copy | copy | n/a: a second ask is a second request; nothing is copied |
| legal-intake-settings.legal-intake-create-request.k.outside | outside | legal-intake-settings.legal-intake-create-request.x.an-nda-on-our-paper |
| legal-intake-settings.legal-intake-create-request.k.who-may | who-may | legal-intake-settings.legal-intake-create-request.r.the-caller-is-the-person-who-asked |
| legal-intake-settings.legal-intake-create-request.k.time | time | legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits |
| legal-intake-settings.legal-intake-create-request.k.part-done | part-done | legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind |
| legal-intake-settings.legal-intake-create-request.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.t.submit | screen.request-form.submit | Submit Request | the request is made, numbered, routed and given its first two lines | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | yes |

## 8. Open questions
None: the open questions this action reaches are named in its rows and live on the pages that own them.

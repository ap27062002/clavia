---
id: obj-lb-request.lb-intake-route-request
kind: action
thing: obj-lb-request
verb: domain
title: Run the routing rules over a request
who_may: [actor.lawyer, actor.legal-admin, actor.clavia]
started_from: [6ae1a4eee88be842a1321ac6, screen.intake-list.assignee-reroute, screen.request-page.more-reroute]
started_by: [obj-lb-request.lb-intake-create-request]
touches: [obj-lb-request.l.assignee, obj-lb-request.l.rule, obj-lb-request.l.deal]
writes_fields: [obj-lb-request.f.rule, obj-lb-request.f.assignee, obj-lb-request.f.handling, obj-lb-request.f.due, obj-lb-request.f.due-source, obj-lb-request.f.triaged, obj-lb-request.f.updated-at]
writes_history: [kind.obj-lb-request-activity-kind.assign]
edits_kinds: []
status: removed
old_ids: []
---

# Run the routing rules over a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-lb-intake-route-request.md](../../answers/obj-lb-request-lb-intake-route-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**The routing run still exists; what no longer exists is anything that calls it.** Open
`be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:25 "workflowVersion"` and it reads
1, matching the saved version in the file name, so `LB | intake.route_request` is in the repo exactly
as this page quotes it and not a node of it moved. The two controls that started it by hand — the reroute items on the assignee menu and the request
menu — are not in the rewritten frontend, and the automation that started it on submit is retired
alongside it (`fe:data/automationTypes.ts:33 "The five retired intake automations"`). Intake's writes
go to the Legal set now (`fe:data/intakeActions.ts:3 "LB-72: Intake writes go to the agent team"`).

So `status: removed` here means **nothing routes a request this way now**, not that the rules engine
was deleted. Both the automation and the `OBJ_lb_routing_rule` rows it reads are still where this
page says they are. Because no screen can start it, this page is also where INV1 cannot be satisfied
honestly: there is no control left in the code to name as its start, which is recorded as a known
blocking count in chg.2026-10-29.intake-moves-to-legal-objects §3.3.

Routing itself still happens: it runs inside
legal-intake-settings.legal-intake-create-request on submit, and the four rules the PM decided here
are carried onto that page under new ids.

Every rule that is switched on is read in its own order, and the first whose conditions all fit takes the request. That one rule settles the owner, the amount Clavia may do unwatched and the number of working days allowed. The run stores those on the request, marks it triaged, and adds one entry to the activity thread naming the rule. The create automation calls it once; a lawyer calls it again from the assignee menu or the request menu.

## 2. Rules

#### obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins · The first rule in order whose every condition fits decides
**When** the routing rules are run over a request, **the system shall** read the rules that are switched on in their own order, take the first one whose every condition fits, and store that rule, its owner and its handling on the request.

```rule
id: obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins
ears: event
uses: [obj-lb-request.f.rule, obj-lb-request.f.assignee, obj-lb-request.f.handling, obj-lb-request.l.rule]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.ndas-on-our-paper]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:665 "properties_on"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:679 "properties_rule_order"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "hit = r; break"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1071 "properties.handling"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:699 "Read the rules that are switched on, in rule order"
```

#### obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone · A request whose owner was picked by hand is left entirely alone
**If** a request's owner was picked by hand rather than by a rule, **then the system shall** change nothing on it when the rules are run again — not the owner, not the handling and not the due date — unless the caller asks for the hand-picked owner to be overwritten.

```rule
id: obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone
ears: unwanted
uses: [obj-lb-request.f.assignee, obj-lb-request.f.handling, obj-lb-request.f.due, obj-lb-request.f.due-source]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.a-hand-assigned-request-is-untouched]
proofs: []
sources:
  - pm:answers.md:50 "running the rules again leaves the request alone entirely, unless somebody asks for it to be overwritten"
```

#### obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request · A request already triaged is not routed again by accident
**If** the routing rules are run over a request that is already marked triaged, **then the system shall** refuse and write nothing, unless the caller asks for it again on purpose, so two runs at the same moment cannot both add an entry under one activity key.

```rule
id: obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request
ears: unwanted
uses: [obj-lb-request.f.triaged]
cases: [same-time]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.a-second-run-is-refused]
proofs: []
sources:
  - pm:answers.md:17 "a second run on a request that is already triaged refuses unless somebody asks for it again on purpose"
```

#### obj-lb-request.lb-intake-route-request.r.an-unreadable-threshold-is-reported · A threshold that is not a number is caught at the builder and at the run
**When** a routing rule is saved with a deal-value threshold that is not a number, **the system shall** refuse to save it, and **while** a rule saved before that check exists, **when** the run meets a threshold it cannot read **it shall** name that rule and its unreadable value in its message rather than passing over it in silence.

```rule
id: obj-lb-request.lb-intake-route-request.r.an-unreadable-threshold-is-reported
ears: complex
uses: [obj-lb-request.f.rule]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.an-unreadable-threshold-is-named]
proofs: []
sources:
  - pm:answers.md:23 "at both, because a rule saved before the builder was tightened would still run"
```

#### obj-lb-request.lb-intake-route-request.r.reads-every-rule-that-is-on · Every rule that is switched on is read, however many there are
**When** the routing rules are run, **the system shall** page through every rule that is switched on, in rule order, so no rule is ever out of reach of a request it would have fitted.

```rule
id: obj-lb-request.lb-intake-route-request.r.reads-every-rule-that-is-on
ears: event
uses: [obj-lb-request.f.rule]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.every-rule-is-read]
proofs: []
sources:
  - pm:answers.md:42 "a read cap to remove: page through every rule that is switched on, so no rule is ever unreachable"
```

#### obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules · Today only the first two hundred rules that are switched on are read
**While** more than two hundred routing rules are switched on, **the system shall** read only the first two hundred in rule order, so a rule below that never fits a request and a request only it would have caught is treated as fitting no rule at all; obj-lb-request.lb-intake-route-request.r.reads-every-rule-that-is-on is what must replace this.

```rule
id: obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules
ears: state
uses: [obj-lb-request.f.rule]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:686 "200,"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:679 "properties_rule_order"
```

#### obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer · With no rule fitting, the request waits unassigned for a lawyer
**If** no rule's conditions fit, **then the system shall** set the handling to a lawyer, leave the owner empty, clear any rule it was carrying, mark it triaged, and say on the activity thread that no rule fitted and it waits for a lawyer to pick it up.

```rule
id: obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer
ears: unwanted
uses: [obj-lb-request.f.handling, obj-lb-request.f.assignee, obj-lb-request.f.triaged]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.nothing-fits]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "No routing rule fitted this request"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1441 "Mark it triaged but unassigned, for a lawyer to pick up"
```

#### obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept · The rule's working days are a floor the requester may exceed and never undercut
**While** the person who asked has named a date, **the system shall** store the later of that date and the matched rule's working days counted from today to five in the afternoon London time, so the rule's days are a floor: a requester may ask for more time than the rule gives and never for less, and **shall** record the requester as the due source either way, including when the floor overrode the sooner date they asked for, and **shall** keep the date they actually named in obj-lb-request.f.due-asked-for beside the stored one, so the record shows both; the floor does not re-apply to a request whose owner was picked by hand, which obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone leaves untouched; **when** nobody named a date, it shall store the rule's days with the source set to the rule; and **if** the rule names no days, **then it shall** leave both the date and the source alone.

```rule
id: obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept
ears: complex
uses: [obj-lb-request.f.due, obj-lb-request.f.due-source, obj-lb-request.f.due-asked-for]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.requester-date-kept, obj-lb-request.lb-intake-route-request.x.rule-with-no-due-days, obj-lb-request.lb-intake-route-request.x.a-date-sooner-than-the-floor]
proofs: []
sources:
  - pm:answers.md:11 "the matched routing rule's working days are a floor, so a requester may ask for more time than the rule gives and never for less"
  - pm:answers.md:25 "the source records the requester, because they did answer and their date was only overridden by the floor"
  - pm:answers.md:35 "keep the date the requester actually asked for, always, in a field of its own beside the stored one"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "boolean hasDue = matched && dueDays > 0 && !requesterSetDue"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "def dueSource = hasDue ? 'rule' : existingSource"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "due date unchanged because the rule sets no due_days."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "keeping the date the requester asked for"
```

#### obj-lb-request.lb-intake-route-request.r.a-condition-it-cannot-read-is-no-match · A condition on a field it does not know never fits
**If** a rule carries a condition on something other than the type, the team it came from, the paper, the channel, the channel or mailbox, the words in the ask or the deal value, **then the system shall** treat that condition as not fitting, carry on down the list, and name the field it could not read in its message.

```rule
id: obj-lb-request.lb-intake-route-request.r.a-condition-it-cannot-read-is-no-match
ears: unwanted
uses: [obj-lb-request.f.type, obj-lb-request.f.team, obj-lb-request.f.paper, obj-lb-request.f.source, obj-lb-request.f.source-where]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.condition-it-cannot-read]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "not understood and treated as no match"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "unknown << (f == '' ? '(blank)' : f)"
```

#### obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal · A value condition needs a deal with an amount on it
**If** a rule's condition tests the deal value and the request names no deal, or the deal it names carries no amount, or the condition names no threshold, or either the amount or the threshold cannot be read as a number, **then the system shall** treat that condition as not fitting; the last two are silent, because the message names only a condition field it did not recognise and never a value it could not read, so a rule written with a threshold such as fifty thousand spelled in words looks switched on and never fits anything.

```rule
id: obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal
ears: unwanted
uses: [obj-lb-request.f.deal, obj-lb-request.l.deal]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-route-value-threshold-unreadable]
examples: [obj-lb-request.lb-intake-route-request.x.no-deal-no-value, obj-lb-request.lb-intake-route-request.x.threshold-that-is-not-a-number]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "if (dealValue == null || text(dealValue) == '') { return false }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "if (vals.isEmpty()) { return false }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "try { dv = new BigDecimal(text(dealValue)) } catch (Exception e) { return false }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "try { th = new BigDecimal(vals[0]) } catch (Exception e) { return false }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "dv.compareTo(th) >= 0"
```

#### obj-lb-request.lb-intake-route-request.r.status-is-left-alone · Routing gives a request an owner and leaves its status where it was
**When** a rule gives a request an owner and a handling, **the system shall** leave its status and its stage exactly as they were, and the contradiction a reader sees — a header reading New while the work has been taken on — **shall** be closed on the change-status page instead: by obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work where Clavia handles the request, and by obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand where a lawyer does.

```rule
id: obj-lb-request.lb-intake-route-request.r.status-is-left-alone
ears: event
uses: [obj-lb-request.f.status, obj-lb-request.f.stage]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-route-request.x.status-contradicts-the-thread]
proofs: []
sources:
  - pm:answers.md:13 "routing leaves the status alone and Clavia moves it itself when it starts work"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1071 "properties.handling"
```

## 3. Examples

```example
id: obj-lb-request.lb-intake-route-request.x.ndas-on-our-paper
rules: [obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins]
case: outside
states: []
given:
  - rule 2, "NDAs on our paper", is switched on and asks for type NDA and paper ours
  - rule 5 also fits RQ-1052, and sits lower in the order
when: the routing rules are run over RQ-1052, an NDA on our paper
then:
  - RQ-1052 carries rule 2, its owner and its handling, and rule 5 is never looked at
  - RQ-1052 is marked triaged
  - its activity thread says it was routed by rule 2 and names the handling in words
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.nothing-fits
rules: [obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer]
case: outside
states: []
given:
  - RQ-1080 is a privacy ask from Marketing, and no rule that is switched on fits it
when: a lawyer chooses Run the routing rules again on RQ-1080
then:
  - RQ-1080 has no owner, its handling is a lawyer, and it carries no rule
  - RQ-1080 is marked triaged, so the list no longer treats it as untouched
  - the screen says no routing rule fits it and that it is unchanged, rather than saying it was routed
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.requester-date-kept
rules: [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept]
case: time
states: []
given:
  - Ana asked for RQ-1052 next week, resolved at submission to Thursday the 5th, so its due source is the requester
  - the rule that fits counts two working days, which lands on the 30th
when: the routing rules are run over RQ-1052
then:
  - RQ-1052 keeps Thursday the 5th, because it is the later of the two and so gives legal more time than the floor
  - its due source stays the requester
  - the activity thread says the rule fitted and that the date Ana asked for was kept
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.a-hand-assigned-request-is-untouched
rules: [obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone]
case: time
states: []
given:
  - RQ-1052 was given to Priya by hand, and carries the due date and handling it had at the time
  - the rule that would fit it names a different owner, a different handling and two working days
when: a lawyer runs the routing rules again on RQ-1052, without asking for an overwrite
then:
  - Priya still owns it, the handling is unchanged, and the due date is unchanged
  - the floor in obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept does not re-apply, so a date sooner than the rule's days is left standing on a hand-assigned request
  - asking for the overwrite on purpose does route it, and then the rule's owner, handling and days all apply
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.a-second-run-is-refused
rules: [obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request]
case: same-time
states: []
given:
  - RQ-1052 has been routed once and is marked triaged
when: the create automation's routing step and a lawyer's Run the routing rules again arrive together
then:
  - the first run writes the owner, the handling and one thread entry
  - the second refuses, writes nothing, and adds no entry, so no two entries contend for one activity key
  - a lawyer who means to re-route says so on purpose, and that run is accepted
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.an-unreadable-threshold-is-named
rules: [obj-lb-request.lb-intake-route-request.r.an-unreadable-threshold-is-reported]
case: outside
states: []
given:
  - somebody tries to save a rule whose deal-value threshold reads fifty thousand in words
  - an older rule already saved carries the same kind of threshold
when: the new rule is saved, and then the routing rules are run over RQ-1052
then:
  - the new rule is refused at the builder, with the value named
  - the older rule is passed over at the run, and the message names that rule and the value it could not read
  - nobody is left with a rule that reads as switched on and fits nothing
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.a-date-sooner-than-the-floor
rules: [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept]
case: time
states: []
given:
  - Ana asked for RQ-1052 tomorrow, resolved at submission to the 29th
  - the rule that fits counts two working days, which lands on the 30th
when: the routing rules are run over RQ-1052
then:
  - RQ-1052 is due on the 30th, not the 29th: the rule's two working days are a floor Ana cannot undercut
  - the due source records the requester, because Ana did answer, so the detail check stops asking for a date
  - the date Ana named is kept in its own field beside the stored one, so the record shows both what she asked for and what the floor set
  - so the due source says who answered rather than where the stored number came from, and the field beside it is what makes the difference readable
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.rule-with-no-due-days
rules: [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept]
case: time
states: []
given:
  - RQ-1052 carries the provisional date the create automation worked out, so its due source is the default
  - the rule that fits names an owner and a handling and counts no working days
when: the routing rules are run over RQ-1052
then:
  - RQ-1052 keeps its provisional date, and its due source is still the default
  - the message says the due date is unchanged because the rule sets no working days
  - the detail check still reports a date as missing, because the due source is not the requester
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.every-rule-is-read
rules: [obj-lb-request.lb-intake-route-request.r.reads-every-rule-that-is-on]
case: outside
states: []
given:
  - two hundred and one routing rules are switched on, and only the last one fits RQ-1090
when: the routing rules are run over RQ-1090
then:
  - the run pages past the two hundredth rule and reads the last one
  - RQ-1090 is routed by it, with the owner, handling and due date that rule names
  - no rule is ever unreachable merely for sitting low in the order
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule
rules: [obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules]
case: outside
states: []
given:
  - two hundred and one routing rules are switched on, and only the last one fits RQ-1090
when: the routing rules are run over RQ-1090
then:
  - the last rule is never read
  - RQ-1090 is left unassigned with its handling set to a lawyer, as though no rule existed for it
  - nothing on screen says a rule was skipped
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.condition-it-cannot-read
rules: [obj-lb-request.lb-intake-route-request.r.a-condition-it-cannot-read-is-no-match]
case: outside
states: []
given:
  - rule 3 carries a condition on a field the run has no test for
when: the routing rules are run over RQ-1052
then:
  - rule 3 is treated as not fitting, whatever the request holds
  - the run carries on to rule 4
  - the message names the field it could not read, so somebody can fix the rule
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.no-deal-no-value
rules: [obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal]
case: outside
states: []
given:
  - rule 1 asks for a deal value of fifty thousand or more
  - RQ-1052 came in from Slack and names no deal
when: the routing rules are run over RQ-1052
then:
  - rule 1 does not fit, and the run moves on
  - RQ-1052 is not routed by a value rule merely because its value is blank
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.threshold-that-is-not-a-number
rules: [obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal]
case: outside
states: []
given:
  - rule 1 tests the deal value against a threshold written as fifty thousand in words
  - RQ-1052 names a deal worth ninety thousand
when: the routing rules are run over RQ-1052
then:
  - rule 1 does not fit, although the deal is well over the threshold somebody meant
  - the message says nothing about it, because only an unrecognised condition field is reported and never an unreadable value
  - on the Routing rules page rule 1 still reads as switched on
proof: none
```

```example
id: obj-lb-request.lb-intake-route-request.x.status-contradicts-the-thread
rules: [obj-lb-request.lb-intake-route-request.r.status-is-left-alone]
case: outside
states: []
given:
  - RQ-1052 is New with nobody on it
when: the routing rules give it to Clavia end to end
then:
  - RQ-1052 carries the owner and the handling the rule chose
  - RQ-1052 still reads New, and the list still shows it as not started
  - its activity thread already says Clavia has taken it on, so until Clavia moves the status itself the header and the thread say different things
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee | obj-lb-request.l.assignee | new-for-all | the request is pointed at the member the rule names, or at nobody when no rule fits; the member row is read for their name and never written. An owner picked by hand is not overwritten at all, under obj-lb-request.lb-intake-route-request.r.leaves-a-hand-assigned-request-alone | obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins | today | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1249 "properties.assignee" |
| obj-lb-request.lb-intake-route-request~obj-lb-request.l.rule | obj-lb-request.l.rule | new-for-all | the request is pointed at the rule that fitted, and the pointer is cleared when none fits; the rule row itself is only read | obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer | today | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1066 "properties.rule" |
| obj-lb-request.lb-intake-route-request~obj-lb-request.l.deal | obj-lb-request.l.deal | keep | the deal is read for its amount when a rule tests the value, and is never written | obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal | today | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_2.json:1047 "dealRows.isEmpty() ? null" |

## 5. People part way through
None: routing writes who owns a request and when it is due, and never writes which side the work is waiting on. The two waits on the thing page are written by obj-lb-request.lb-intake-change-status alone.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.lb-intake-route-request.k.same-time | same-time | obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request |
| obj-lb-request.lb-intake-route-request.k.copy | copy | n/a: a request is never copied, so a routing result is never copied either |
| obj-lb-request.lb-intake-route-request.k.outside | outside | obj-lb-request.lb-intake-route-request.x.ndas-on-our-paper |
| obj-lb-request.lb-intake-route-request.k.who-may | who-may | obj-lb-request.r.who-may |
| obj-lb-request.lb-intake-route-request.k.time | time | obj-lb-request.lb-intake-route-request.x.requester-date-kept |
| obj-lb-request.lb-intake-route-request.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.lb-intake-route-request.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.lb-intake-route-request.t.reroute | screen.intake-list.assignee-reroute | Run the routing rules again | it may also move the due date and the handling, not only who has it, and the item says only that the rules will run | obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept | no |
| obj-lb-request.lb-intake-route-request.t.no-match | screen.request-page.more-reroute | Run the routing rules again | with no rule fitting, the request is still written: its handling becomes a lawyer, its owner is emptied and it is marked triaged, while the screen says it is unchanged | obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer | no |
| obj-lb-request.lb-intake-route-request.t.unassigned | screen.intake-list.assignee-button | Unassigned, and above the menu, Nobody has it yet | true both before routing and after a run where no rule fitted, and the two mean different things to whoever is picking work up | obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer | no |

## 8. Open questions

```question
id: q.obj-lb-request-due-source-when-the-floor-wins
blocks: [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept, obj-lb-request.lb-intake-route-request.x.a-date-sooner-than-the-floor]
ask: When the person asking names a date sooner than the matched rule's working days allow, the rule's date is stored. The answer does not say what the due source then records, and the detail check counts a date detail as given only when the source is the requester, so the choice decides whether that request still reads as missing a date.
options: [the rule, because the rule's date is what was stored; the requester, because they did name a date and the detail check should not go on asking for one; both, by recording the rule as the source and keeping the date they asked for beside it, so a reader can see the request was brought forward]
recommended: both, by recording the rule as the source and keeping the date they asked for beside it, so a reader can see the request was brought forward
default_if_no_answer: the rule, because the rule's date is what was stored
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the source records the requester, because they did answer and their date was only overridden by the floor, so the missing-details check stops asking for a date they have already given (pm:answers.md:25 "the source records the requester, because they did answer")
```

```question
id: q.obj-lb-request-due-source-hides-the-real-origin
blocks: [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept, obj-lb-request.f.due-source, kind.obj-lb-request-due-source.requester]
ask: The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded?
options: [a fourth value on the due source, for a date the requester asked for that the floor moved, so the one field still says where the number came from; a second field holding the date the person actually asked for, beside the stored one, leaving the source to say who answered; nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail]
recommended: a second field holding the date the person actually asked for, beside the stored one, leaving the source to say who answered
default_if_no_answer: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: keep the date the requester actually asked for, always, in a field of its own beside the stored one, so the record shows both what was asked for and what was set (pm:answers.md:35 "in a field of its own beside the stored one")
```

```question
id: q.obj-lb-request-route-value-threshold-unreadable
blocks: [obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal, obj-lb-request.lb-intake-route-request.x.threshold-that-is-not-a-number]
ask: A deal-value condition whose threshold cannot be read as a number never fits, and nothing says so: the run reports a condition field it did not recognise but never a value it could not read. Where should that be caught?
options: [at the rule builder, by refusing a threshold that is not a number when the rule is saved; at the run, by reporting an unreadable value in the same message that reports an unrecognised field; at both, because a rule saved before the builder was tightened would still run]
recommended: at both, because a rule saved before the builder was tightened would still run
default_if_no_answer: at the run, by reporting an unreadable value in the same message that reports an unrecognised field
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: at both, because a rule saved before the builder was tightened would still run (pm:answers.md:23 "at both, because a rule saved before the builder was tightened would still run")
```

```question
id: q.obj-lb-request-route-rule-read-cap
blocks: [obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules, obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule]
ask: The run reads at most two hundred routing rules that are switched on. Past that a rule can never fit, and the request reads as though no rule existed for it. Is two hundred a product limit or a read cap to be removed?
options: [a read cap to remove: page through every rule that is switched on; a product limit to state and enforce, refusing a two hundred and first rule from being switched on; leave the cap and warn on the Routing rules page when more than two hundred are switched on]
recommended: a read cap to remove: page through every rule that is switched on
default_if_no_answer: a read cap to remove: page through every rule that is switched on
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a read cap to remove: page through every rule that is switched on, so no rule is ever unreachable (pm:answers.md:42 "page through every rule that is switched on")
```

```question
id: q.obj-lb-request-routed-status
blocks: [obj-lb-request.lb-intake-route-request.r.status-is-left-alone, obj-lb-request.lb-intake-route-request.x.status-contradicts-the-thread]
ask: Routing gives a request an owner and a handling and leaves the status at New, so the header reads New and unassigned while the thread already says Clavia has taken it on. Should routing move the status, and if so to what?
options: [routing moves the status to In progress when it gives the request an owner or hands it to Clavia; routing leaves the status alone, as it does today, and the screens stop reading New as nobody has started; routing leaves the status alone and Clavia moves it itself when it starts work]
recommended: routing moves the status to In progress when it gives the request an owner or hands it to Clavia
default_if_no_answer: routing leaves the status alone, as it does today, and the screens stop reading New as nobody has started
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: routing leaves the status alone; Clavia moves it itself when it starts work, and on a request a lawyer handles the assignee moves it by hand with the status control (pm:answers.md:13 "the assignee moves it by hand with the status control")
```

```question
id: q.obj-lb-request-route-same-time
blocks: [obj-lb-request.lb-intake-route-request.k.same-time, obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins]
ask: A lawyer presses Run the routing rules again while the create automation is still routing the same request, or two lawyers press it at once. Nothing holds the row, so the later write wins on the request itself. The thread cannot take both entries: this run builds the activity row's primary key from the request number and the next sequence alone, with no clock in it, so two runs that read the same last sequence build the same key and only one row can exist under it.
options: [the later write wins on the request, and one of the two thread entries is lost to the shared key, which is what the code would do today; a second run on a request that is already triaged refuses unless somebody asks for it again on purpose, so the second entry never arises; the row is held for the length of the run, so the second caller waits and then reads the real last sequence; put a clock in the key, as the posting and status automations do, so both entries can exist and the later write still wins on the request]
recommended: a second run on a request that is already triaged refuses unless somebody asks for it again on purpose, so the second entry never arises
default_if_no_answer: the later write wins on the request, and one of the two thread entries is lost to the shared key, which is what the code would do today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a second run on a request that is already triaged refuses unless somebody asks for it again on purpose, so the second entry never arises (pm:answers.md:17 "unless somebody asks for it again on purpose")
```

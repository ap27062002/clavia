---
id: book.answer-obj-lb-request-lb-intake-route-request
kind: generated
title: What happens when someone does this: Run the routing rules over a request
status: generated
---

# What happens when: Run the routing rules over a request

Action `obj-lb-request.lb-intake-route-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/lb-intake-route-request.md](../part-4-requests/obj-lb-request/lb-intake-route-request.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Clavia (`actor.clavia`).
- **Started from:** "Run the routing rules again" on Intake list (**gone from the code: a control of the superseded layer**, kept under the rule set out above the tables. LB-72 took the re-route item out of the assignee menu, which now holds the legal person list instead, and that list is screen.intake-list.assignee-option. No screen reaches `intake.route_request` any more); "Run the routing rules again" on Request page (**gone from the code: a control of the superseded layer**. The request menu holds two items today, screen.request-page.more-requester-view and screen.request-page.more-copy-link, and neither re-routes); the Assignment kind on Request activity kinds; the Set by a routing rule kind on Where a due date came from; Clavia (agent); the action Submit a request.
- **Where the code starts it:** `6ae1a4eee88be842a1321ac6`, `screen.intake-list.assignee-reroute`, `screen.request-page.more-reroute`.
- **Its own rules:** 9 (4 decided, 5 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request.l.assignee → new-for-all; obj-lb-request.l.deal → keep; obj-lb-request.l.rule → new-for-all. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Every rule that is switched on is read in its own order, and the first whose conditions all fit takes the request. That one rule settles the owner, the amount Clavia may do unwatched and the number of working days allowed. The run stores those on the request, marks it triaged, and adds one entry to the activity thread naming the rule. The create automation calls it once; a lawyer calls it again from the assignee menu or the request menu.

(from [part-4-requests/obj-lb-request/lb-intake-route-request.md](../part-4-requests/obj-lb-request/lb-intake-route-request.md))

## 2. Rules it follows

#### obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins · The first rule in order whose every condition fits decides
**When** the routing rules are run over a request, **the system shall** read the rules that are switched on in their own order, take the first one whose every condition fits, and store that rule, its owner and its handling on the request.
- Status: today; open: q.obj-lb-request-assign-beats-the-rules.
- Example obj-lb-request.lb-intake-route-request.x.ndas-on-our-paper: Given rule 2, "NDAs on our paper", is switched on and asks for type NDA and paper ours; rule 5 also fits RQ-1052, and sits lower in the order. When the routing rules are run over RQ-1052, an NDA on our paper. Then RQ-1052 carries rule 2, its owner and its handling, and rule 5 is never looked at; RQ-1052 is marked triaged; its activity thread says it was routed by rule 2 and names the handling in words.

#### obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request · A request already triaged is not routed again by accident
**If** the routing rules are run over a request that is already marked triaged, **then the system shall** refuse and write nothing, unless the caller asks for it again on purpose, so two runs at the same moment cannot both add an entry under one activity key.
- Status: decided.
- Example obj-lb-request.lb-intake-route-request.x.a-second-run-is-refused: Given RQ-1052 has been routed once and is marked triaged. When the create automation's routing step and a lawyer's Run the routing rules again arrive together. Then the first run writes the owner, the handling and one thread entry; the second refuses, writes nothing, and adds no entry, so no two entries contend for one activity key; a lawyer who means to re-route says so on purpose, and that run is accepted.

#### obj-lb-request.lb-intake-route-request.r.an-unreadable-threshold-is-reported · A threshold that is not a number is caught at the builder and at the run
**When** a routing rule is saved with a deal-value threshold that is not a number, **the system shall** refuse to save it, and **while** a rule saved before that check exists, **when** the run meets a threshold it cannot read **it shall** name that rule and its unreadable value in its message rather than passing over it in silence.
- Status: decided.
- Example obj-lb-request.lb-intake-route-request.x.an-unreadable-threshold-is-named: Given somebody tries to save a rule whose deal-value threshold reads fifty thousand in words; an older rule already saved carries the same kind of threshold. When the new rule is saved, and then the routing rules are run over RQ-1052. Then the new rule is refused at the builder, with the value named; the older rule is passed over at the run, and the message names that rule and the value it could not read; nobody is left with a rule that reads as switched on and fits nothing.

#### obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules · Only the first two hundred rules that are switched on are ever read
**While** more than two hundred routing rules are switched on, **the system shall** read only the first two hundred in rule order, so a rule below that never fits a request and a request only it would have caught is treated as fitting no rule at all.
- Status: today; open: q.obj-lb-request-route-rule-read-cap.
- Example obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule: Given two hundred and one routing rules are switched on, and only the last one fits RQ-1090. When the routing rules are run over RQ-1090. Then the last rule is never read; RQ-1090 is left unassigned with its handling set to a lawyer, as though no rule existed for it; nothing on screen says a rule was skipped.

#### obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer · With no rule fitting, the request waits unassigned for a lawyer
**If** no rule's conditions fit, **then the system shall** set the handling to a lawyer, leave the owner empty, clear any rule it was carrying, mark it triaged, and say on the activity thread that no rule fitted and it waits for a lawyer to pick it up.
- Status: today.
- Example obj-lb-request.lb-intake-route-request.x.nothing-fits: Given RQ-1080 is a privacy ask from Marketing, and no rule that is switched on fits it. When a lawyer chooses Run the routing rules again on RQ-1080. Then RQ-1080 has no owner, its handling is a lawyer, and it carries no rule; RQ-1080 is marked triaged, so the list no longer treats it as untouched; the screen says no routing rule fits it and that it is unchanged, rather than saying it was routed.

#### obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept · The rule's working days are a floor the requester may exceed and never undercut
**While** the person who asked has named a date, **the system shall** store the later of that date and the matched rule's working days counted from today to five in the afternoon London time, so the rule's days are a floor: a requester may ask for more time than the rule gives and never for less, and **shall** record the requester as the due source either way, including when the floor overrode the sooner date they asked for; **when** nobody named a date, it shall store the rule's days with the source set to the rule; and **if** the rule names no days, **then it shall** leave both the date and the source alone.
- Status: decided; open: q.obj-lb-request-due-source-hides-the-real-origin.
- Example obj-lb-request.lb-intake-route-request.x.requester-date-kept: Given Ana asked for RQ-1052 next week, resolved at submission to Thursday the 5th, so its due source is the requester; the rule that fits counts two working days, which lands on the 30th. When the routing rules are run over RQ-1052. Then RQ-1052 keeps Thursday the 5th, because it is the later of the two and so gives legal more time than the floor; its due source stays the requester; the activity thread says the rule fitted and that the date Ana asked for was kept.
- Example obj-lb-request.lb-intake-route-request.x.rule-with-no-due-days: Given RQ-1052 carries the provisional date the create automation worked out, so its due source is the default; the rule that fits names an owner and a handling and counts no working days. When the routing rules are run over RQ-1052. Then RQ-1052 keeps its provisional date, and its due source is still the default; the message says the due date is unchanged because the rule sets no working days; the detail check still reports a date as missing, because the due source is not the requester.
- Example obj-lb-request.lb-intake-route-request.x.a-date-sooner-than-the-floor: Given Ana asked for RQ-1052 tomorrow, resolved at submission to the 29th; the rule that fits counts two working days, which lands on the 30th. When the routing rules are run over RQ-1052. Then RQ-1052 is due on the 30th, not the 29th: the rule's two working days are a floor Ana cannot undercut; the due source records the requester, because Ana did answer, so the detail check stops asking for a date; so RQ-1052 now carries the rule's date under a source that says the requester: the field says who answered, not where the stored number came from.

#### obj-lb-request.lb-intake-route-request.r.a-condition-it-cannot-read-is-no-match · A condition on a field it does not know never fits
**If** a rule carries a condition on something other than the type, the team it came from, the paper, the channel, the channel or mailbox, the words in the ask or the deal value, **then the system shall** treat that condition as not fitting, carry on down the list, and name the field it could not read in its message.
- Status: today.
- Example obj-lb-request.lb-intake-route-request.x.condition-it-cannot-read: Given rule 3 carries a condition on a field the run has no test for. When the routing rules are run over RQ-1052. Then rule 3 is treated as not fitting, whatever the request holds; the run carries on to rule 4; the message names the field it could not read, so somebody can fix the rule.

#### obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal · A value condition needs a deal with an amount on it
**If** a rule's condition tests the deal value and the request names no deal, or the deal it names carries no amount, or the condition names no threshold, or either the amount or the threshold cannot be read as a number, **then the system shall** treat that condition as not fitting; the last two are silent, because the message names only a condition field it did not recognise and never a value it could not read, so a rule written with a threshold such as fifty thousand spelled in words looks switched on and never fits anything.
- Status: today; open: q.obj-lb-request-route-value-threshold-unreadable.
- Example obj-lb-request.lb-intake-route-request.x.no-deal-no-value: Given rule 1 asks for a deal value of fifty thousand or more; RQ-1052 came in from Slack and names no deal. When the routing rules are run over RQ-1052. Then rule 1 does not fit, and the run moves on; RQ-1052 is not routed by a value rule merely because its value is blank.
- Example obj-lb-request.lb-intake-route-request.x.threshold-that-is-not-a-number: Given rule 1 tests the deal value against a threshold written as fifty thousand in words; RQ-1052 names a deal worth ninety thousand. When the routing rules are run over RQ-1052. Then rule 1 does not fit, although the deal is well over the threshold somebody meant; the message says nothing about it, because only an unrecognised condition field is reported and never an unreadable value; on the Routing rules page rule 1 still reads as switched on.

#### obj-lb-request.lb-intake-route-request.r.status-is-left-alone · Routing gives a request an owner and leaves its status where it was
**When** a rule gives a request an owner and a handling, **the system shall** leave its status and its stage exactly as they were, and the contradiction a reader sees — a header reading New while the work has been taken on — **shall** be closed on the change-status page instead: by obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work where Clavia handles the request, and by obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand where a lawyer does.
- Status: decided.
- Example obj-lb-request.lb-intake-route-request.x.status-contradicts-the-thread: Given RQ-1052 is New with nobody on it. When the routing rules give it to Clavia end to end. Then RQ-1052 carries the owner and the handling the rule chose; RQ-1052 still reads New, and the list still shows it as not started; its activity thread already says Clavia has taken it on, so until Clavia moves the status itself the header and the thread say different things.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request.l.assignee** (obj-lb-request → n/a: a member of the team, stored in `OBJ_lb_member`, whose thing page is not written this run): **new-for-all**. The request is pointed at the member the rule names, or at nobody when no rule fits; the member row is read for their name and never written. An owner picked by hand is overwritten the same way, which q.obj-lb-request-assign-beats-the-rules asks about and would overturn.
  - Rule [obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins](../part-4-requests/obj-lb-request/lb-intake-route-request.md) · The first rule in order whose every condition fits decides (its words are above).
  - Not decided: [q.obj-lb-request-assign-beats-the-rules](../part-4-requests/obj-lb-request/assign.md). Open question: The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one.
- **obj-lb-request.l.deal** (obj-lb-request → n/a: the sales deal, stored in `OBJ_lb_deal`, whose thing page is not written this run): **keep**. The deal is read for its amount when a rule tests the value, and is never written.
  - Rule [obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal](../part-4-requests/obj-lb-request/lb-intake-route-request.md) · A value condition needs a deal with an amount on it (its words are above).
- **obj-lb-request.l.rule** (obj-lb-request → n/a: one routing rule, stored in `OBJ_lb_routing_rule`, whose thing page is not written this run): **new-for-all**. The request is pointed at the rule that fitted, and the pointer is cleared when none fits; the rule row itself is only read.
  - Rule [obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer](../part-4-requests/obj-lb-request/lb-intake-route-request.md) · With no rule fitting, the request waits unassigned for a lawyer (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Assignment (kind.obj-lb-request-activity-kind.assign): the Assignment kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.assign](../part-4-requests/kinds-request-activity-kind.md).
- Set by a routing rule (kind.obj-lb-request-due-source.rule): the Set by a routing rule kind on Where a due date came from. Home: [kind.obj-lb-request-due-source.rule](../part-4-requests/kinds-request-due-source.md).

History types it writes, and the triggers that listen to them:

- Assignment (kind.obj-lb-request-activity-kind.assign). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- obj-lb-request.l.deal: Salesforce (kind.obj-lb-request-source.salesforce).
- obj-lb-request.l.rule: Set by a routing rule (kind.obj-lb-request-due-source.rule).

## 6. History rows it writes

- [obj-lb-request.history.routed](../part-4-requests/obj-lb-request/00-about.md): one activity row of kind.obj-lb-request-activity-kind.assign, with the rule that fitted and, when the rule named an owner, that owner's full name in the rule text. Copies: obj-lb-request.f.request-key · obj-lb-request-activity.f.rule-text. Name readable after the target is deleted: yes, for ever: the row keeps the rule text it copied, with the owner's name composed into the middle of it, where no field marks it and no masking can find it; dec.2026-10-29.kept-for-ever-and-only-free-text-masked settles that it stays there for ever, because a member's name is not free text, and settles nothing about composing it in the first place. Kept for: for ever.
- [obj-lb-request-activity.history.timeline](../part-4-requests/obj-lb-request-activity/00-about.md): the activity row itself: this thing **is** the request's history, of a kind from kind.obj-lb-request-activity-kind. Copies: obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.rule-text. Name readable after the target is deleted: yes: the row keeps the full name it copied, the first name a reply was addressed to, and the owner's full name inside the rule sentence, so all three read back after the member row is gone. dec.2026-10-29.kept-for-ever-and-only-free-text-masked is why they are there, and why they stay: a member's name is never erased, and the masking reaches the message body only (obj-lb-request-activity.r.names-stay-and-free-text-is-masked). dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a period, is superseded. Kept for: for ever: nothing sweeps a row away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Assignment (kind.obj-lb-request-activity-kind.assign); see [kind.obj-lb-request-activity-kind.assign](../part-4-requests/kinds-request-activity-kind.md).

## 7. Other cases

- **copy**: n/a, a request is never copied, so a routing result is never copied either.
- **outside**: [obj-lb-request.lb-intake-route-request.x.ndas-on-our-paper](../part-4-requests/obj-lb-request/lb-intake-route-request.md). Given rule 2, "NDAs on our paper", is switched on and asks for type NDA and paper ours; rule 5 also fits RQ-1052, and sits lower in the order. When the routing rules are run over RQ-1052, an NDA on our paper. Then RQ-1052 carries rule 2, its owner and its handling, and rule 5 is never looked at; RQ-1052 is marked triaged; its activity thread says it was routed by rule 2 and names the handling in words.
- **same-time**: [obj-lb-request.lb-intake-route-request.r.refuses-a-second-run-on-a-triaged-request](../part-4-requests/obj-lb-request/lb-intake-route-request.md) · A request already triaged is not routed again by accident (decided).
- **time**: [obj-lb-request.lb-intake-route-request.x.requester-date-kept](../part-4-requests/obj-lb-request/lb-intake-route-request.md). Given Ana asked for RQ-1052 next week, resolved at submission to Thursday the 5th, so its due source is the requester; the rule that fits counts two working days, which lands on the 30th. When the routing rules are run over RQ-1052. Then RQ-1052 keeps Thursday the 5th, because it is the later of the two and so gives legal more time than the floor; its due source stays the requester; the activity thread says the rule fitted and that the date Ana asked for was kept.
- **who-may**: [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (today).

## 8. Where the screen says something else

- screen.intake-list.assignee-reroute shows: Run the routing rules again. What really happens: it may also move the due date and the handling, not only who has it, and the item says only that the rules will run (rule [obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept](../part-4-requests/obj-lb-request/lb-intake-route-request.md)).
- screen.request-page.more-reroute shows: Run the routing rules again. What really happens: with no rule fitting, the request is still written: its handling becomes a lawyer, its owner is emptied and it is marked triaged, while the screen says it is unchanged (rule [obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer](../part-4-requests/obj-lb-request/lb-intake-route-request.md)).
- screen.intake-list.assignee-button shows: Unassigned, and above the menu, Nobody has it yet. What really happens: true both before routing and after a run where no rule fitted, and the two mean different things to whoever is picking work up (rule [obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer](../part-4-requests/obj-lb-request/lb-intake-route-request.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-request-activity.r.names-stay-and-free-text-is-masked](../part-4-requests/obj-lb-request-activity/00-about.md) · A member's name stays for ever; the free text is masked once the request is done (decided; open: q.obj-lb-request-member-name-erasure, q.obj-lb-request-what-else-is-masked-at-completion).
- [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (today).

## 10. Open questions on the way

- [q.obj-lb-request-assign-beats-the-rules](../part-4-requests/obj-lb-request/assign.md) (two-way door, open): The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one. If no answer: a hand-picked owner is kept and the rules may still change the handling and the due date.
- [q.obj-lb-request-due-source-hides-the-real-origin](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, open): The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded? If no answer: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail.
- [q.obj-lb-request-due-source-when-the-floor-wins](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, answered): When the person asking names a date sooner than the matched rule's working days allow, the rule's date is stored. The answer does not say what the due source then records, and the detail check counts a date detail as given only when the source is the requester, so the choice decides whether that request still reads as missing a date. If no answer: the rule, because the rule's date is what was stored.
- [q.obj-lb-request-member-name-erasure](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A member's name is kept for ever and nothing erases it. The name a status row holds sits in a field of its own, and the name composed into the routing sentence sits inside free words where no field marks it, so a former employee's name is in every request they ever touched and no operation in the book or the code takes it out. Staff have erasure rights of their own, and the only erasure that exists is a legal admin deleting the whole request. How does a member's name leave the record when that member must be erased? This got harder on 2026-10-29, and the recommended option below no longer answers it. People are now copied into the rows rather than pointed at: the request carries the submitter as a map of platform user id, name, email address and team, and every activity row carries who acted as a map of id and name. Building a name at read time from the member record reaches none of that — there is no reference left to build from, the copies are the record, and an email address on every request row is a second kind of personal value the option was never framed against. q.obj-lb-request-embedded-people-kept-for-ever settled that all of it is kept and that the exposure is accepted; it left this question open, and an option that erases anything at all now has to reach a map on a request row, a map on every thread entry and a name inside a sentence. If no answer: an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence.
- [q.obj-lb-request-route-rule-read-cap](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, open): The run reads at most two hundred routing rules that are switched on. Past that a rule can never fit, and the request reads as though no rule existed for it. Is two hundred a product limit or a read cap to be removed? If no answer: a read cap to remove: page through every rule that is switched on.
- [q.obj-lb-request-route-same-time](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, answered): A lawyer presses Run the routing rules again while the create automation is still routing the same request, or two lawyers press it at once. Nothing holds the row, so the later write wins on the request itself. The thread cannot take both entries: this run builds the activity row's primary key from the request number and the next sequence alone, with no clock in it, so two runs that read the same last sequence build the same key and only one row can exist under it. If no answer: the later write wins on the request, and one of the two thread entries is lost to the shared key, which is what the code would do today.
- [q.obj-lb-request-route-value-threshold-unreadable](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, answered): A deal-value condition whose threshold cannot be read as a number never fits, and nothing says so: the run reports a condition field it did not recognise but never a value it could not read. Where should that be caught? If no answer: at the run, by reporting an unreadable value in the same message that reports an unrecognised field.
- [q.obj-lb-request-routed-status](../part-4-requests/obj-lb-request/lb-intake-route-request.md) (two-way door, answered): Routing gives a request an owner and a handling and leaves the status at New, so the header reads New and unassigned while the thread already says Clavia has taken it on. Should routing move the status, and if so to what? If no answer: routing leaves the status alone, as it does today, and the screens stop reading New as nobody has started.
- [q.obj-lb-request-what-else-is-masked-at-completion](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): The masking is the free text only, named as the words a requester typed and the bodies of messages. The request carries four more personal values the answer does not reach: the address typed over the counterparty's own, the AI summary and its bullets, which name the people the request is about in Clavia's words rather than the requester's, the people copied on a signature request, and the seeded source state, which holds a whole request's people and activity verbatim. Which of those does the masking reach? If no answer: only the two named, and the other four stay for ever like a member's name.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

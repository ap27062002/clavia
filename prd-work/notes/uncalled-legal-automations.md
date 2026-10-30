# Automations that are built, deployed, and that nothing calls

Not part of the book. Two finished action pages are held here whole, so that each can be put back
into `prd/` word for word on the day a caller lands.

## Why they are not book pages

`write-prd`'s action-page-writer card is plain about it: if an action's inventory row has no
`started_from`, stop, write it in your notes, and do not write the page. Check `K13` enforces the
same thing from the other end — an action page has to be started by a screen control, a kind, an
actor or another action. Neither of these two is started by any of the four.

Verified on 2026-10-30, three ways, and the three agree:

1. `app/src/data/callables.ts` declares nineteen callables. Four of them are `LEGAL_*`:
   `LEGAL_CREATE_REQUEST` (`6adca356a9322f77ca4a336b`), `LEGAL_UPDATE_FIELD`
   (`6adca4097922217b4163b717`), `LEGAL_ADD_NOTE` (`6add009a4c0e205463f23018`) and
   `LEGAL_DOCUMENT_ADD` (`6add049cf14ba609d4f92000`). `app/src/data/intakeActions.ts:49-55` imports
   exactly those four. Neither `6add009bf14ba609d4f885d9` nor `6add009cf14ba609d4f88640` is declared
   anywhere in `app/src`, and neither id appears in `prototype/` either.
2. `backend/.nebula/wiring.json` holds 261 edges. `Change Deal Team` appears in three and
   `Change Comment` in six, and in all nine it is the `from` end. Of the twenty-one `call node`
   edges in the file, not one names either id as its `to`. (Read the graph for what it is: every
   `from` is an automation, so it proves no automation calls them; it has no frontend or agent nodes
   at all, and so cannot speak for those.)
3. Both automations' first node is `"type": "CALLABLE"`. Neither has an object-change trigger, a
   schedule or a webhook. An explicit call is the only way either can run, and nothing makes one.

That is a different state from the seven `legal-document` rows on `part-0-front/features.md`, which
are out of scope by `dec.2026-10-28.intake-documents-out` — a decision about what this run covers.
These two are in scope, and have no behaviour a person can reach.

## What each page below is worth

Both are accurate readings of real deployed automations, taken from the version on disk, which is
the version the platform runs (`entity.version` equals `entity.deploymentState.workflowVersion` in
both files). Nothing in them was guessed. When a caller lands, the page needs three changes and no
more: a `started_from` naming the new control, the control itself on
`prd/screens/part-4-requests.md`, and the matching row back in its thing's Actions table on
`00-about.md`. The rules, examples, ripple rows, part-way rows, other cases and screen-text rows
below stand as written.

Two things each page already carries that must not be lost on the way back in:

- **`legal-activity.legal-intake-change-deal-team`** records that the deal team is an embedded array
  on `legal_request` and not the person row `dec.2026-10-28.stakeholder-is-a-person-row` chose, and
  sends that clash to a question instead of re-deciding a closed door.
- **`legal-comment.legal-intake-change-comment`** is the only reading of the whole sixteen-column
  `legal_comment` store there is: its status ladder, its replies, its mentions, its assignee and its
  four authority refusals. `f.the-whole-comment-store-has-no-caller` in `findings.md` is the
  finding; this is the specification the finding is measured against.

Both ids now have a not-written row on `prd/part-0-front/features.md`, so `INV2` still accounts for
them.

---

# Held page 1 of 2: prd/part-4-requests/legal-activity/legal-intake-change-deal-team.md

Removed from the book on 2026-10-30. Word for word below.

---
id: legal-activity.legal-intake-change-deal-team
kind: action
thing: legal-activity
verb: create
title: Put somebody on a request's deal team, or take them off it
who_may: [actor.lawyer, actor.legal-admin]
started_from: []
started_by: []
touches: [legal-activity.l.request, legal-activity.l.who, legal-request.l.deal-team-member, legal-request.l.assignee]
writes_fields: [legal-activity.f.request, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-request.f.deal-team, legal-request.f.assignee]
writes_history: [kind.legal-activity-ev.team]
edits_kinds: []
status: draft
old_ids: []
---

# Put somebody on a request's deal team, or take them off it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-change-deal-team.md](../../answers/legal-activity-legal-intake-change-deal-team.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Somebody names a platform user and says add or remove. On an add, an entry for that person goes onto
the request's deal team carrying the part they play, which side of the deal they are on, who put
them there and when. On a remove, the entry comes off, and if the person being taken off was the one
the request was assigned to, the request is left with nobody holding it. Either way one line is
added to the request's story saying what was done.

The automation is `Legal Intake | Change Deal Team`
(`be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:101 "Legal Intake | Change Deal Team"`),
at saved version 0, which is what the platform is running
(`be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:24 "workflowVersion"`). It loads
the request, asks the platform for the named user, decides in code what to change, and then writes
the request and the story line in that order.

### Nothing starts it
**This action has no caller.** The automation is built and deployed, and no screen, no other
automation and no agent reaches it. The front end declares a callable for four of the Legal Intake
set and this is not one of them (`fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE,"` names the four it
imports, and `fe:data/automationTypes.ts:36 "entries below are what the app calls now"` says the
same of the typed inputs beside them). The Deal Team tab reads the list back and offers no control
of any kind to change it: `screen.request-page.add-stakeholder` is a row the book keeps as a target
and not a control a person can find. So `started_from` on this page is empty on purpose, and
legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it says so as a
rule.

**That is a third state, and the book has no shape for it yet.** It is neither a control that does
nothing — [conv.not-built-yet](../../conventions/not-built-yet.md) covers the four shapes of that —
nor an action the code does not have, which is what `ours: no-code-yet` says and would be false
here. This page therefore writes every rule below `today`, with a code quote each, because each one
is what the deployed run does; and it says separately, in the rule named above, that no person can
make any of them happen. A rule written `today` on this page is a statement about the automation, not
a promise about the product. The flag was not used, because it would have made the page claim the
code does not exist, and report R33 exists to catch exactly that disagreement. The consequence is
that three checks report this page — INV1 and K13 because nothing starts it, and K12 because the
Activity record gives one verb to three actions and tells them apart by where each one is started,
which an action nothing starts cannot answer. All three are recorded in
`prd-work/notes/action-writer-legal-intake.md`, and the shape they are missing is a finding.

**Where the Deal Team tab gets what it draws.** It reads the stored list beside the assignee and the
person who asked (`fe:clavia/intake/RequestPage.tsx:568 "...(r.deal_team ?? [])"`), so the list this
action writes is already on screen. Only the writing is out of reach.

## 2. Rules

#### legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it · The write is built and deployed, and nothing a person can press reaches it
**While** no screen control, no other automation and no agent calls this automation, **the system shall** leave every rule below reachable by nobody: a deal team can be read on the request page and changed by no one, so each refusal, each stored value and each story line on this page describes a run that nothing in the product can begin.

```rule
id: legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it
ears: state
uses: [legal-request.f.deal-team]
cases: []
states: []
status: today
decision: none
questions: [q.legal-activity-change-deal-team-has-no-caller]
examples: [legal-activity.legal-intake-change-deal-team.x.the-write-exists-and-nothing-starts-it]
proofs: []
sources:
  - fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE,"
  - fe:data/automationTypes.ts:36 "entries below are what the app calls now"
  - fe:clavia/intake/RequestPage.tsx:568 "...(r.deal_team ?? [])"
```

The same is true of `Legal Intake | Change Comment` and of the whole `legal_comment` store
(legal-comment.conflict.no-screen-reaches-it), so this is not a one-off: two of the Legal Intake
automations write stores nothing in the app can write.

#### legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side · Adding somebody keeps who they are, what they do here, and who added them
**When** somebody is added, **the system shall** put one entry on the request's deal team holding that person's platform key, the name the platform answers with, the part they play on this deal as the caller worded it, which side they are on, the name of whoever added them and the moment it happened, and **shall** write one story line saying that person was added to the deal team.

```rule
id: legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side
ears: event
uses: [legal-request.f.deal-team, legal-activity.f.ev, legal-activity.f.what]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.an-added-person-is-kept-with-their-part-and-their-side]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "Map person = [userId: uid, name: name, title: str(p.title), side: side, by: str(me.name), at: now]"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "ev: 'team'"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:380 "legal_activity"
```

The name is the platform's own answer for that user and not a value the caller may set
(`:287 "String name = str(u.name) ?: str(u.username)"`), so the entry cannot be made to say somebody
else. The part they play is free text with no list behind it, and the automation's own input calls
it their title on this deal
(`be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:148 "add: their title on this deal, e.g. Account Executive"`).
The whole list is written back each time rather than appended to, so two runs landing together can
lose one another's entry; that is the `same-time` case below.

#### legal-activity.legal-intake-change-deal-team.r.a-side-is-legal-only-when-it-is-asked-for-by-name · A side is legal only when the word is exactly legal, and business otherwise
**When** a side is given, **the system shall** store it as legal only when the word is exactly legal, **shall** store business for every other word and for none at all, and **shall not** refuse a word it does not know.

```rule
id: legal-activity.legal-intake-change-deal-team.r.a-side-is-legal-only-when-it-is-asked-for-by-name
ears: event
uses: [legal-request.f.deal-team]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.a-side-is-legal-only-when-it-is-asked-for-by-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "String side = str(p.side) == 'legal' ? 'legal' : 'business'"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:142 "add: business (default) | legal"
```

The two words are not a declared list anywhere: the object keeps the deal team as free JSON, so
these two are the only values the one writer produces and nothing stops another writer producing a
third. The remove branch never reads a side at all, so an entry's side can never be changed once it
is written — only taken off and put back.

#### legal-activity.legal-intake-change-deal-team.r.the-deal-team-is-platform-users-and-nobody-else · Only somebody the platform knows can be put on a deal team
**If** no user key is given, or the platform has no user with that key, **then the system shall** refuse and write nothing, naming the key it could not find, so nobody can be put on a deal team as a name alone.

```rule
id: legal-activity.legal-intake-change-deal-team.r.the-deal-team-is-platform-users-and-nobody-else
ears: unwanted
uses: [legal-request.l.deal-team-member]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.the-deal-team-is-platform-users-and-nobody-else]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "userId: the deal team is made of UnifyApps users"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "no UnifyApps user "
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:202 "standard_entities_fetch_user"
```

**This is stricter than the assignee beside it, and the difference is worth seeing.** A request may
be held by somebody on the legal team the tenant has no platform user for, by name alone
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:154 "someone on the legal team known by name only"`),
and a deal team entry may not. The fetch of the user is allowed to fail without stopping the run
(`:207 "CONTINUE"`), which is what lets the code turn an empty answer into this refusal rather than
an error.

#### legal-activity.legal-intake-change-deal-team.r.refuses-somebody-already-on-the-deal-team · Nobody is on a deal team twice
**If** the person named already has an entry on the request's deal team, **then the system shall** refuse the add and change nothing, saying by name that they are already on it.

```rule
id: legal-activity.legal-intake-change-deal-team.r.refuses-somebody-already-on-the-deal-team
ears: unwanted
uses: [legal-request.f.deal-team]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.refuses-somebody-already-on-the-deal-team]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "is already on the deal team"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "Map was = team.find { str(it.userId) == uid }"
```

The test is on the platform key alone, so the same person cannot be added twice under two different
parts — the second add is refused rather than changing the part they play. There is no operation that
changes an entry: a part played wrong has to be removed and added again.

#### legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it · Taking the owner off the deal team leaves the request with nobody
**When** the person being taken off the deal team is the one the request is assigned to, **the system shall** take their entry off and clear who the request is assigned to in the same write, so a request is never assigned to somebody no longer on its deal team.

```rule
id: legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it
ears: event
uses: [legal-request.f.deal-team, legal-request.f.assignee]
cases: []
states: []
status: today
decision: none
questions: [q.legal-activity-change-deal-team-unassign-leaves-the-name]
examples: [legal-activity.legal-intake-change-deal-team.x.removing-the-person-holding-the-request-leaves-nobody-holding-it]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "removing the assignee also unassigns the request (the prototype's rule)"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "if (uid == str(r.assignee)) ups << [actionType: 'UNSET', fieldName: 'properties.assignee']"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:353 "n_plan.outputs.result.updates"
```

**It clears the key and leaves the name.** The run unsets the key only; the owner's name beside it
is a field of its own (legal-request.f.assignee-name) and no part of this run touches it. So a
request can come out of this with nobody's key and somebody's name still on it, which the list and
the header both read. The one other place a request is unassigned clears both together
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act('unassigned this', 'assign')"`),
so the two paths disagree. That is
q.legal-activity-change-deal-team-unassign-leaves-the-name, and it is also
`f.unassigning-through-the-deal-team-leaves-the-name` for the developers.

**And the story line does not mention it.** The line this run writes says only that a person was
removed from the deal team; nothing on the thread records that the request stopped being assigned to
anybody, where the other path writes a line of its own for exactly that.

#### legal-activity.legal-intake-change-deal-team.r.refuses-taking-off-somebody-who-is-not-on-it · Taking off somebody who is not there changes nothing
**If** the person named has no entry on the request's deal team, **then the system shall** refuse the remove and change nothing, saying that the person is not on the deal team.

```rule
id: legal-activity.legal-intake-change-deal-team.r.refuses-taking-off-somebody-who-is-not-on-it
ears: unwanted
uses: [legal-request.f.deal-team]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.refuses-taking-off-somebody-who-is-not-on-it]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "that person is not on the deal team"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "if (op == 'remove') {"
```

This refusal does not ask the platform whether the user exists, so taking off a person the tenant no
longer has a user for still works: the test is against the stored list and nothing else.

#### legal-activity.legal-intake-change-deal-team.r.refuses-an-instruction-that-is-neither-add-nor-remove · There are two instructions and no third
**If** the instruction is neither add nor remove, **then the system shall** refuse and write nothing, saying which two it takes.

```rule
id: legal-activity.legal-intake-change-deal-team.r.refuses-an-instruction-that-is-neither-add-nor-remove
ears: unwanted
uses: [legal-request.f.deal-team]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.refuses-an-instruction-that-is-neither-add-nor-remove]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "op must be add or remove"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:137 "add | remove"
```

#### legal-activity.legal-intake-change-deal-team.r.refuses-when-the-request-is-not-there · No request, nothing written
**If** no request stands behind the key given, **then the system shall** refuse and leave both stores untouched.

```rule
id: legal-activity.legal-intake-change-deal-team.r.refuses-when-the-request-is-not-there
ears: unwanted
uses: [legal-activity.l.request]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.refuses-when-the-request-is-not-there]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "no such request"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:195 "The request"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:331 "Allowed?"
```

Unlike legal-activity.legal-intake-add-note, this run does fetch the request before it writes, so it
holds the row a caller could have been measured against — and it measures nobody. Who may change a
deal team is tested nowhere: anybody the platform says is signed in may add or remove anybody.

#### legal-activity.legal-intake-change-deal-team.r.the-line-is-recorded-as-the-signed-in-person · The story line is recorded as whoever is signed in
**The system shall** record the story line as the person the platform says is signed in, copying their name and email address onto it, and **shall** copy that person's name into the entry as whoever added it, with no value a caller sends able to change either.

```rule
id: legal-activity.legal-intake-change-deal-team.r.the-line-is-recorded-as-the-signed-in-person
ears: ubiquitous
uses: [legal-activity.f.who, legal-activity.l.who, legal-request.f.deal-team]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.the-line-is-recorded-as-the-signed-in-person]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "Map me = [userId: meId, name: meName, email: meEmail]"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:287 "by: str(me.name)"
  - fe:data/intakeActions.ts:34 "WHO ACTS is the signed-in user"
```

This run has no agent form: unlike add-note and the comment automation, its input declares no chat
id, so there is no path by which a line here is recorded as Clavia. Every line it writes is a named
person's.

#### legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-is-an-entry-on-the-request-carrying-their-part · A deal-team member is an entry on the request itself, and it carries the part they play
**The system shall** keep a person on a deal team as an entry on the request itself rather than as a row of a record of its own, and **shall** keep on that entry the part the person plays, so that a reader can see why each person is there — and a delete of the request takes every one of those entries with it, because they are part of it.

```rule
id: legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-is-an-entry-on-the-request-carrying-their-part
ears: ubiquitous
uses: [legal-request.f.deal-team, legal-request.l.deal-team-member]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.a-deal-team-member-is-an-entry-on-the-request-carrying-their-part]
proofs: []
sources:
  - pm:answers.md:28 "a follower and a deal-team member are held as lists on the request itself"
  - pm:answers.md:28 "a hard delete then takes both lists with the request, because they are fields of it"
  - pm:answers.md:9 "carrying the part they play"
```

**This rule carries two rulings at once, and one of them was reversed by the other.** On 2026-10-28
the PM chose a record of its own, one row per person per request, with the part they play in a
column (`pm:answers.md:9`), and that choice is
[dec.2026-10-28.stakeholder-is-a-person-row](../../decisions/dec.2026-10-28.stakeholder-is-a-person-row.md).
On 2026-10-29, shown the code that had landed, the same person accepted the list on the request and
replaced that decision and its twin. What survived the reversal is the half about the part a person
plays, which the entry keeps in two values rather than one: the part itself and the side of the deal
they are on. Both rulings are therefore in the sources above, because the rule says what each of
them still settles.

The predecessor rules are obj-lb-request.add-stakeholder.r.records-the-person-and-their-part and
obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, which stay where they are: a decided rule
may not be moved to another action's file keeping its id, so this is a new rule on the same two
answer rows. The replacing decision page that
[dec.2026-10-28.stakeholder-is-a-person-row](../../decisions/dec.2026-10-28.stakeholder-is-a-person-row.md)
says is owed should name this rule in its `changes`; writing it belongs to the owner of the page the
answered question sits on, and this page is a request to them rather than that decision.

#### legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-takes-part-and-never-owns-the-work · Being on a deal team is taking part, never owning the work
**If** somebody is on a request's deal team and nothing else, **then the system shall** let them read and post on the lines marked for the requester's side as freely as the person who asked, **shall not** show them a comment or a note kept inside legal, and **shall not** treat them as the person the work is assigned to — so putting somebody on a deal team never moves the work, never changes who answers for it, and never widens what leaves legal.

```rule
id: legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-takes-part-and-never-owns-the-work
ears: unwanted
uses: [legal-request.f.deal-team, legal-request.f.assignee, legal-activity.c.requester-may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.a-deal-team-member-takes-part-and-never-owns-the-work]
proofs: []
sources:
  - pm:answers.md:21 "read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note"
  - pm:answers.md:30 "the person who asked, the person it is assigned to, the deal team, and legal"
```

A successor to obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own, on the
same answer row, which stays on the retired page. The code half-keeps it. **Adding** does leave the
assignee alone, so the first half holds by construction. **Removing** does not: taking the owner off
the deal team clears who the request is assigned to, which is
legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it
— the two are not in conflict, because that rule is about taking a person off and this one is about
what being on means. What is not built at all is the reading half: nothing on either side of the
thread asks who is reading (legal-activity.r.a-thread-row-is-kept-whole-and-for-ever), so a person
put on a deal team today gains nothing they did not already have and is kept from nothing.

## 3. Examples

```example
id: legal-activity.legal-intake-change-deal-team.x.the-write-exists-and-nothing-starts-it
rules: [legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it]
case: "n/a: whether anything starts the action, not one of the six cases"
states: []
given:
  - RQ-1052 has Dev and Priya on its deal team, put there by the seed
  - Ana is a lawyer with RQ-1052 open on its Deal Team tab
when: Ana looks for a way to add the sales owner, and then for a way to take Priya off
then:
  - the tab lists Dev and Priya beside the owner and the person who asked, read from the request
  - there is no control on the tab for either change, so Ana presses nothing and is told nothing
  - every rule on this page is true of the automation and reachable by nobody
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.an-added-person-is-kept-with-their-part-and-their-side
rules: [legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side]
case: time
states: []
given:
  - RQ-1052 has nobody on its deal team
  - Dev is a platform user and Ana is signed in
when: a caller asks to add Dev as Account Executive on the business side
then:
  - one entry is on RQ-1052's deal team, holding Dev's key, the name the platform gives for Dev, Account Executive, the business side, Ana's name as who added it, and the moment
  - one story line on RQ-1052 reads that Dev was added to the deal team
  - the moment on the entry and the moment on the line are the same number
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.a-side-is-legal-only-when-it-is-asked-for-by-name
rules: [legal-activity.legal-intake-change-deal-team.r.a-side-is-legal-only-when-it-is-asked-for-by-name]
case: "n/a: the shape of one stored value, not one of the six cases"
states: []
given:
  - RQ-1052 has nobody on its deal team
when: a caller adds Dev with the side given as Legal, and then adds Priya with the side left out
then:
  - Dev's entry reads the business side, because the word was not exactly legal
  - Priya's entry reads the business side too
  - neither call was refused and nothing said the side had been changed
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.the-deal-team-is-platform-users-and-nobody-else
rules: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-is-platform-users-and-nobody-else]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - RQ-1052 exists and the tenant has no platform user for Marcus
when: a caller asks to add Marcus by a key the tenant does not know, and then asks to add somebody with no key at all
then:
  - both are refused and RQ-1052's deal team is unchanged
  - the first answer names the key it could not find
  - the second says a deal team is made of platform users
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.refuses-somebody-already-on-the-deal-team
rules: [legal-activity.legal-intake-change-deal-team.r.refuses-somebody-already-on-the-deal-team]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - RQ-1052 has Dev on its deal team as Account Executive
when: a caller asks to add Dev again, this time as Deal Desk
then:
  - the add is refused and Dev's entry still reads Account Executive
  - the answer names Dev and says he is already on the deal team
  - the only way to change what Dev does here is to take him off and add him again
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.removing-the-person-holding-the-request-leaves-nobody-holding-it
rules: [legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it]
case: "n/a: a consequence of one write, not one of the six cases"
states: []
given:
  - RQ-1052 is assigned to Ana, whose name is kept beside her key, and Ana is on its deal team
when: a caller takes Ana off the deal team
then:
  - Ana's entry comes off and RQ-1052 is left with nobody's key against it
  - Ana's name is still on RQ-1052, because nothing in this run clears it, so the header reads as though she still has it
  - the one story line written says Ana was removed from the deal team and says nothing about the request being unassigned
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.refuses-taking-off-somebody-who-is-not-on-it
rules: [legal-activity.legal-intake-change-deal-team.r.refuses-taking-off-somebody-who-is-not-on-it]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - RQ-1052 has Dev on its deal team and nobody else
when: a caller asks to take Priya off RQ-1052's deal team
then:
  - the remove is refused and nothing is written
  - the answer says Priya is not on the deal team
  - no story line is written, so the thread does not record the attempt
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.refuses-an-instruction-that-is-neither-add-nor-remove
rules: [legal-activity.legal-intake-change-deal-team.r.refuses-an-instruction-that-is-neither-add-nor-remove]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - RQ-1052 has Dev on its deal team as Account Executive
when: a caller asks to change Dev's part by sending the instruction as update
then:
  - nothing is written and Dev's entry is untouched
  - the answer says the instruction must be add or remove
  - there is no way to change an entry, only to take it off and put it back
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.refuses-when-the-request-is-not-there
rules: [legal-activity.legal-intake-change-deal-team.r.refuses-when-the-request-is-not-there]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - no request stands behind the key a caller sends
when: the caller asks to add Dev to it
then:
  - nothing is written to either store
  - the answer says there is no such request
  - had the request existed, the run would have had the row in hand and would still not have asked who was calling
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.the-line-is-recorded-as-the-signed-in-person
rules: [legal-activity.legal-intake-change-deal-team.r.the-line-is-recorded-as-the-signed-in-person]
case: who-may
states: []
given:
  - Ana is signed in and a caller asks for the change to be recorded as Ben
when: Ana adds Dev to RQ-1052's deal team
then:
  - the story line is recorded as Ana, with her own name and email address on it
  - Dev's entry says Ana added him
  - Ben appears nowhere, and there is no way to make this line read as Clavia either
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.a-deal-team-member-is-an-entry-on-the-request-carrying-their-part
rules: [legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-is-an-entry-on-the-request-carrying-their-part]
case: "n/a: where a person is stored, not one of the six cases"
states: []
given:
  - RQ-1052 has Dev on its deal team as Account Executive on the business side
when: a reader opens RQ-1052, and a legal admin later deletes the request outright
then:
  - Dev's entry is read off the request itself, and there is no record of its own anywhere holding it
  - the reader can see what Dev is there for, because the part he plays is on the entry
  - the delete takes Dev's entry with the request, because the entry is part of the request and not a row that could outlive it
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.a-deal-team-member-takes-part-and-never-owns-the-work
rules: [legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-takes-part-and-never-owns-the-work]
case: who-may
states: []
given:
  - RQ-1052 was asked for by Roger and is assigned to Ana
  - Dev is put on its deal team as Account Executive
when: Dev opens the request's requester-side view and posts a reply, and a lawyer then posts a note
then:
  - Dev's reply is written and is as welcome as one of Roger's
  - Dev is not shown the lawyer's note
  - RQ-1052 is still assigned to Ana, and nothing about putting Dev on the team moved the work
  - today only the last of those three holds: no code asks who is reading or who is posting
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | legal-activity.l.request | keep | the request keeps every line already on it and gains one more; two of its own fields may be written in the same run, and nothing else about it is touched | legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side | today | see legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side |
| legal-activity.legal-intake-change-deal-team~legal-activity.l.who | legal-activity.l.who | copy | whatever record stands behind the signed-in person is not touched; the new line stores their key and takes its own copy of their name and their email address, and the entry on the request takes a second copy of the name as whoever added it | legal-activity.legal-intake-change-deal-team.r.the-line-is-recorded-as-the-signed-in-person | today | see legal-activity.legal-intake-change-deal-team.r.the-line-is-recorded-as-the-signed-in-person |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | legal-request.l.deal-team-member | copy | the platform user is not touched; the request gains an entry holding their key beside a copy of the name the platform answered with, which then stands on its own for ever, or loses that entry whole | legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side | today | see legal-activity.legal-intake-change-deal-team.r.an-added-person-is-kept-with-their-part-and-their-side |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | legal-request.l.assignee | clear | the platform user is not touched; the request's own key for whoever holds it is unset, and only when the person being taken off the deal team is that person. The name kept beside the key is left exactly as it was | legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it | today | see legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it |

## 5. People part way through
None: no reach row on legal-activity names a part-way state, and neither a story line nor a deal-team
entry is a place somebody sits. The three states a request parks a person in are the request's own
and are answered on the pages that write them.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.same-time | same-time | q.legal-activity-change-deal-team-two-runs-at-once |
| legal-activity.legal-intake-change-deal-team.k.copy | copy | n/a: neither a story line nor a deal-team entry is ever copied, and a request is never copied either, so there is nothing for this action to be asked about |
| legal-activity.legal-intake-change-deal-team.k.outside | outside | n/a: the run writes two stores and reaches nothing beyond them. It asks the platform for a user, which is a read, and nobody added or removed is told anything |
| legal-activity.legal-intake-change-deal-team.k.who-may | who-may | legal-activity.legal-intake-change-deal-team.r.a-deal-team-member-takes-part-and-never-owns-the-work |
| legal-activity.legal-intake-change-deal-team.k.time | time | legal-activity.legal-intake-change-deal-team.x.an-added-person-is-kept-with-their-part-and-their-side |
| legal-activity.legal-intake-change-deal-team.k.part-done | part-done | q.legal-activity-change-deal-team-half-written |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.t.no-wording-is-settled | screen.request-page.add-stakeholder | nothing: the Deal Team tab draws no control for this, so there is no wording on any screen to compare | the write is built and deployed and no screen reaches it, so whatever is written one day must say what it does: that the person is kept on the request itself with the part they play, and that taking the owner off leaves the request with nobody holding it | legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it | no |

## 8. Open questions

```question
id: q.legal-activity-change-deal-team-has-no-caller
blocks: [legal-activity.legal-intake-change-deal-team.r.the-write-exists-and-nothing-starts-it, legal-activity.legal-intake-change-deal-team.t.no-wording-is-settled]
ask: The automation that changes a request's deal team is built and deployed, and nothing reaches it: no screen control, no other automation and no agent. The Deal Team tab already reads the list it writes, so what is missing is one control and one callable. The PM settled on 2026-10-29 that a deal-team member is held on the request itself, which is what this automation does, so the store is no longer the open part. Is a deal team something a person changes in this product, and if so from where?
options: [build the control on the Deal Team tab and the callable behind it, so the write a person already sees the result of becomes reachable (recommended); leave the write unreachable and record it as built and unreached, as the comment store is, so nobody takes its existence for a feature; take the automation out, because a deal team belongs in the CRM the deal came from and is read into the request rather than edited here]
recommended: build the control on the Deal Team tab and the callable behind it, so the write a person already sees the result of becomes reachable
default_if_no_answer: leave the write unreachable and record it as built and unreached, as the comment store is, so nobody takes its existence for a feature
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

Why that recommendation. The gap here is the smallest of the three unreached writes: the tab that
would hold the control is already built and already reads the list, the store was settled by the PM
on 2026-10-29, and the automation's refusals are the ones a person would want. Against that, leaving
it is what the product does today, which is why it is the default: nothing breaks by waiting.

```question
id: q.legal-activity-change-deal-team-unassign-leaves-the-name
blocks: [legal-activity.legal-intake-change-deal-team.r.removing-the-person-holding-the-request-leaves-nobody-holding-it]
ask: Taking the person a request is assigned to off its deal team clears the key the request keeps for them and leaves the name kept beside that key exactly as it was, so the request reads as unassigned in one field and as theirs in the other. The other place a request is unassigned clears both together and writes a line saying so. Which is right?
options: [clear both, and write the same line the other path writes, so a request is unassigned one way whichever door it came through (recommended); clear the key only and keep the name, as the record of who last held it, with the screens reading the key and never the name; refuse the remove while the person holds the request, so somebody has to hand the work on first]
recommended: clear both, and write the same line the other path writes, so a request is unassigned one way whichever door it came through
default_if_no_answer: clear both, and write the same line the other path writes, so a request is unassigned one way whichever door it came through
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-activity-change-deal-team-two-runs-at-once
blocks: [legal-activity.legal-intake-change-deal-team.k.same-time]
ask: The run reads the whole deal team, works out the new list in code and writes the whole list back. Two runs that read before either writes will each write a list that does not hold the other's change, so the second one silently undoes the first. Nothing guards it. What should happen when two changes land together?
options: [the write names the entry it is adding or removing rather than replacing the list, so two changes to different people never collide (recommended); the run reads the request again just before it writes and refuses when the deal team has changed under it, which is the guard the PM asked for on a status move; nothing changes: a deal team is changed rarely enough that the last writer winning is acceptable]
recommended: the write names the entry it is adding or removing rather than replacing the list, so two changes to different people never collide
default_if_no_answer: the write names the entry it is adding or removing rather than replacing the list, so two changes to different people never collide
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the automations
status: open
answer: none
```

```question
id: q.legal-activity-change-deal-team-half-written
blocks: [legal-activity.legal-intake-change-deal-team.k.part-done]
ask: The run writes the request first and the story line second, and every node stops on failure with no retry. A run that stops between the two leaves the deal team changed with nothing on the thread saying who changed it or when. The same shape on the posting automation was answered the other way round, because there the line is written first and the stamp second. What should a half-finished run leave here?
options: [the change stands and the line is written on a retry, because a deal team a person can see is the thing that matters and the thread catching up is cheap (recommended); the two writes go together, so a failed line takes the change back out and the deal team is never changed without a record of it; the line is written first and the change second, which makes this run the same shape as the posting one and makes the failure a line with nothing behind it]
recommended: the change stands and the line is written on a retry, because a deal team a person can see is the thing that matters and the thread catching up is cheap
default_if_no_answer: the change stands and the line is written on a retry, because a deal team a person can see is the thing that matters and the thread catching up is cheap
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the automations
status: open
answer: none
```

Why that recommendation, and what it costs. A story line is the request's whole history
(legal-activity.history.thread), so losing one is losing the only record that a person was put on or
taken off a deal. The recommendation accepts that cost because the alternative is worse: taking a
change back out means a second write that can fail in turn, and the PM has already ruled once, on
the posting run, that nothing a person did is undone because a second write failed
(`pm:answers.md:45 "nothing a person wrote is taken back out because a timestamp failed"`). The third
option is named because it would make the two runs one shape, which is worth something on its own.

---

# Held page 2 of 2: prd/part-4-requests/legal-comment/legal-intake-change-comment.md

Removed from the book on 2026-10-30. Word for word below.

---
id: legal-comment.legal-intake-change-comment
kind: action
thing: legal-comment
verb: update
title: Start a comment thread on words in a document, or reply to, resolve, reopen, edit or delete one
who_may: [actor.lawyer, actor.legal-admin, actor.clavia]
started_from: []
started_by: []
touches: [legal-comment.l.request, legal-comment.l.document, legal-comment.l.author, legal-comment.l.mentions, legal-comment.l.reply-author, legal-comment.l.assignee, legal-activity.l.request, legal-activity.l.who, legal-activity.l.document]
writes_fields: [legal-comment.f.request, legal-comment.f.document, legal-comment.f.version, legal-comment.f.quote, legal-comment.f.block, legal-comment.f.clause, legal-comment.f.author, legal-comment.f.text, legal-comment.f.mentions, legal-comment.f.assignee, legal-comment.f.assignee-name, legal-comment.f.status, legal-comment.f.replies, legal-comment.f.at, legal-comment.f.edited-at, legal-comment.f.removed, legal-activity.f.request, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.ref, legal-activity.f.mentions, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.event]
edits_kinds: []
status: draft
old_ids: []
---

# Start a comment thread on words in a document, or reply to, resolve, reopen, edit or delete one

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-comment-legal-intake-change-comment.md](../../answers/legal-comment-legal-intake-change-comment.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
One automation does everything that happens to a comment thread. It is told an instruction, and
`add` is the one that starts a thread: it is given a document, some words of that document to hang
the thread on, and something to say. The other instructions work on a thread that already exists —
answer it, settle it, open it again, set where it stands, change its words, take it away, and change
or take away one answer inside it.

The automation is `Legal Intake | Change Comment`
(`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:179 "Legal Intake | Change Comment"`),
and the definition on disk is version 0, the live one
(`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:24 "workflowVersion"`). It splits
in two at the top on whether the instruction is `add`
(`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:324 "A new thread?"`): one side
reads a document and creates a thread, the other reads a thread and updates it. Both sides may write
a line on the request's story, and one side of one branch decides whether to.

### Nothing starts it
**This run has no caller of any kind.** The front end names the comment store
once, in its table of object names, and never reads or writes it; this automation is not one of the
four the app declares a callable for. The thing page records that as
legal-comment.conflict.no-screen-reaches-it and asks whether a comment is in the product at all
(q.legal-comment-has-no-caller), and this page does not repeat the evidence. What it adds is the
reach of it: **every rule on this page is a rule about a run that nothing can begin**, including nine
refusals and the one authority test the store has.

**It is the same third state as legal-activity.legal-intake-change-deal-team**, and for the same
reason this page carries no `ours: no-code-yet`: the code exists, so every rule below is `today` with
a quote from the deployed definition, and what is missing is a caller rather than an automation.
Of the pair, this is by far the larger hole: over there the list is at any rate drawn on a tab a
lawyer opens, and here nothing of the store appears anywhere in the product.

Documents are out of this book's scope under
[dec.2026-10-28.intake-documents-out](../../decisions/dec.2026-10-28.intake-documents-out.md) and a
comment rides on a document, so this page exists because the change note asked for it and because
what is built here is a good deal more than the decision was weighed against.

## 2. Rules

#### legal-comment.legal-intake-change-comment.r.the-nine-instructions-exist-and-nothing-reaches-them · Nine instructions are built and nothing in the product sends any of them
**While** the app neither reads a comment nor writes one, **the system shall** leave all nine instructions of this run out of everybody's reach, so the thread store, its status ladder, its single authority test and its refusals are finished work that has never once been used.

```rule
id: legal-comment.legal-intake-change-comment.r.the-nine-instructions-exist-and-nothing-reaches-them
ears: state
uses: [legal-comment.f.status, legal-comment.f.text]
cases: []
states: []
status: today
decision: none
questions: [q.legal-comment-has-no-caller]
examples: [legal-comment.legal-intake-change-comment.x.the-nine-instructions-exist-and-nothing-reaches-them]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:258 "add | reply | resolve | reopen | status | edit | delete | editReply | deleteReply"
  - fe:data/bindings.ts:37 "legalComment: 'legal_comment',"
  - fe:data/intakeActions.ts:51 "LEGAL_ADD_NOTE,"
```

#### legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document · A new thread is pinned to the words it is about, on one version of one document
**When** a thread is started, **the system shall** read the document it is on, take the request from that document rather than from the caller, keep the quoted words cut to their first 400 characters, keep the paragraph and the clause the caller named without checking either, open the thread at Open with no answers in it, and stamp it with the server's own clock.

```rule
id: legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document
ears: event
uses: [legal-comment.f.request, legal-comment.f.document, legal-comment.f.quote, legal-comment.f.block, legal-comment.f.clause, legal-comment.f.status, legal-comment.f.at]
cases: [time]
states: [legal-comment.s.open]
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.a-new-thread-is-fixed-to-one-version-of-one-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "Map c = [requestId: str(doc.requestId), documentId: doc.id"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "quote: str(p.quote).take(400)"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:483 "legal_comment"
```

Taking the request from the document and not from the caller is what makes a thread impossible to
file against the wrong request, and it is the only one of this run's values that cannot be got wrong
by a caller. The cut at 400 characters is a store decision and not a product one: a longer passage
is kept short without anybody being told.

#### legal-comment.legal-intake-change-comment.r.the-version-is-the-one-asked-for-then-the-documents-own-then-one · The version is the caller's, then the document's own, then one
**When** a thread is started, **the system shall** hang it on the version the caller named, or on the document's current version when the caller named none, or on version one when the document has no current version — and **shall** never move it afterwards, so a thread stays against the version it was written about however many versions follow.

```rule
id: legal-comment.legal-intake-change-comment.r.the-version-is-the-one-asked-for-then-the-documents-own-then-one
ears: event
uses: [legal-comment.f.version]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.the-version-is-the-one-asked-for-then-the-documents-own-then-one]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "int v = (p.version instanceof Number) ? (p.version as int) : ((doc.currentVersion instanceof Number) ? doc.currentVersion as int : 1)"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:280 "op add: the version (default the latest)"
```

Nothing checks the number against the document's versions, so a thread can be hung on a version that
does not exist, and the fallback to one does the same thing on a document with no versions at all.

#### legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen · Whoever is named first is given the thread, unless the caller says who
**When** a thread is started, **the system shall** give it to the person the caller chose, and failing that to the first person the comment names, keeping that person's key and a copy of their name; and **shall** leave the thread with nobody holding it when the caller chose nobody and named nobody.

```rule
id: legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen
ears: event
uses: [legal-comment.f.assignee, legal-comment.f.assignee-name, legal-comment.f.mentions]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "if (str(asg.userId)) { c.assignee = str(asg.userId); c.assigneeName = str(asg.name) }"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "else if (mentions && str(mentions[0].userId)) { c.assignee = str(mentions[0].userId); c.assigneeName = str(mentions[0].name) }"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:249 "op add: the first one gets the thread unless assignTo says otherwise"
```

An answer may hand the thread on to somebody else, which is legal-comment.r.a-reply-moves-the-thread-to-replied.
Neither key is checked against anything: the platform is not asked whether either person exists, which
is where this run differs from the deal-team one, where a key the tenant does not know is refused
(legal-activity.legal-intake-change-deal-team.r.the-deal-team-is-platform-users-and-nobody-else).

#### legal-comment.legal-intake-change-comment.r.a-thread-needs-a-document-and-some-words · No document or no words, no thread
**If** no document stands behind the key given, or the comment has no words in it, **then the system shall** refuse and write nothing to either store.

```rule
id: legal-comment.legal-intake-change-comment.r.a-thread-needs-a-document-and-some-words
ears: unwanted
uses: [legal-comment.f.document, legal-comment.f.text]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.a-thread-needs-a-document-and-some-words]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "if (!doc.id) return [ok: false, error: 'no such document']"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "if (!text) return [ok: false, error: 'an empty comment']"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:462 "Allowed?"
```

An answer with no words and an edit to no words are refused the same way
(`:665 "an empty reply"` and `:665 "an empty comment"`), so no instruction on this run can leave an
empty comment or an empty answer anywhere.

#### legal-comment.legal-intake-change-comment.r.a-status-is-open-replied-or-resolved-and-nothing-else · The one instruction that sets a status checks the word it is given
**If** the instruction sets the status and the word given is not open, replied or resolved, **then the system shall** refuse and change nothing, naming the three it takes.

```rule
id: legal-comment.legal-intake-change-comment.r.a-status-is-open-replied-or-resolved-and-nothing-else
ears: unwanted
uses: [legal-comment.f.status]
cases: []
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.a-status-is-open-replied-or-resolved-and-nothing-else]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "status must be open, replied or resolved"
  - be:entities/ENTITY_TYPE/legal_comment_0.json:193 "oneOf"
```

This is the only value anywhere in the run that is checked against the list the store declares, and
the list it checks against is written into the automation rather than read from the object. The three
words are the three states in section 3 of the thing page, and the instruction may move a thread to
any of them from any of them: there is no table of allowed moves.

#### legal-comment.legal-intake-change-comment.r.refuses-an-instruction-outside-the-nine · An instruction the run does not know is refused by name
**If** the instruction is none of the nine, **then the system shall** refuse and write nothing, listing the eight it takes on a thread that already exists.

```rule
id: legal-comment.legal-intake-change-comment.r.refuses-an-instruction-outside-the-nine
ears: unwanted
uses: [legal-comment.f.status]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.refuses-an-instruction-outside-the-nine]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "op must be reply, resolve, reopen, status, edit, delete, editReply or deleteReply"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "String op = str(p.op) ?: 'reply'"
```

**An instruction left out altogether becomes an answer.** The run takes `reply` as its default, so a
call that names no instruction and carries words adds an answer to the thread rather than being
refused — which is the same shape of silent default as the posting run's, where anything that is not
a reply becomes a note
(legal-activity.legal-intake-add-note.r.anything-that-is-not-a-reply-lands-as-a-note). Here the
default is the one instruction that changes a person's words, so it fails less safely.

#### legal-comment.legal-intake-change-comment.r.an-answer-is-given-an-id-the-store-did-not-issue · An answer's id is the clock, so two answers in one millisecond share one
**When** an answer is added, **the system shall** build its id from the server's clock alone, so two answers written in the same millisecond carry the same id, and an instruction that names an answer by id then reaches whichever of them the list holds first.

```rule
id: legal-comment.legal-intake-change-comment.r.an-answer-is-given-an-id-the-store-did-not-issue
ears: event
uses: [legal-comment.f.replies]
cases: [same-time]
states: []
status: today
decision: none
questions: [q.legal-comment-change-comment-reply-ids-collide]
examples: [legal-comment.legal-intake-change-comment.x.an-answer-is-given-an-id-the-store-did-not-issue]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "Map rep = [id: 'r' + now, author: by, text: str(p.text), at: now, edited: false]"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "Map hit = replies.find { str(it.id) == str(p.replyId) }"
```

An answer is not a row of its own, so the store issued none of these ids and nothing can be unique
about them (legal-comment.f.replies). The whole list is read, changed in code and written back, so
two answers landing together also lose one another outright — the second write holds a list that
never had the first answer in it. Both halves are q.legal-comment-change-comment-reply-ids-collide.

#### legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request · Four instructions change a thread and leave no trace on the request
**When** the instruction sets a status, changes the words of a comment, or changes or takes away one answer, **the system shall** write the change to the thread and **shall not** put any line on the request's story, so four of the nine instructions change what was said about a contract with nothing anywhere recording that they ran.

```rule
id: legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request
ears: event
uses: [legal-comment.f.text, legal-comment.f.replies, legal-comment.f.status, legal-activity.f.what]
cases: []
states: []
status: today
decision: none
questions: [q.legal-comment-change-comment-silent-instructions]
examples: [legal-comment.legal-intake-change-comment.x.four-of-the-nine-instructions-leave-nothing-on-the-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "writeActivity: what != ''"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:767 "Worth an Activity line?"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "set('text', str(p.text)); set('editedAt', now)"
```

The run decides it by whether the sentence it composed is empty, and those four compose none. The
five that do are starting a thread, answering one, settling one, opening one again and taking one
away. Since a request's whole past is these lines and nothing else
(legal-activity.history.thread), an edit to a comment is a change to the record of a negotiation that
the record of that negotiation does not mention.

#### legal-comment.legal-intake-change-comment.r.an-edit-keeps-no-trace-of-what-the-words-were · An edit overwrites the words and keeps only the moment
**When** the words of a comment are changed, **the system shall** write the new words over the old ones and keep the moment of the change, and **shall not** keep what the comment said before — so a comment about a contract can be rewritten with nothing anywhere holding the earlier wording.

```rule
id: legal-comment.legal-intake-change-comment.r.an-edit-keeps-no-trace-of-what-the-words-were
ears: event
uses: [legal-comment.f.text, legal-comment.f.edited-at, legal-comment.f.replies]
cases: []
states: []
status: today
decision: none
questions: [q.legal-comment-change-comment-silent-instructions]
examples: [legal-comment.legal-intake-change-comment.x.an-edit-keeps-no-trace-of-what-the-words-were]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "set('text', str(p.text)); set('editedAt', now)"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "hit.text = str(p.text); hit.edited = true"
  - be:entities/ENTITY_TYPE/legal_comment_0.json:258 "editedAt"
```

An answer is treated the same way and keeps even less: it is marked as edited and carries no moment
of its own for when. Taking an answer away keeps nothing at all — the entry is dropped out of the
list and the list is written back short
(`:665 "else replies.remove(hit)"`), where taking the whole thread away keeps every word
(legal-comment.r.a-deleted-thread-is-kept-and-hidden). So the store's own two deletes work opposite
ways, and the one that keeps nothing is the one no line on the request records.

#### legal-comment.legal-intake-change-comment.r.a-line-carries-the-comment-and-the-name-in-front-of-it · The line on the request repeats the first words of the comment and the name of whoever was named first
**When** a line is put on the request, **the system shall** build its words from the document's title, the version, the name of the first person the comment names, and the comment's own first 140 characters — and **shall** keep the people the comment names on the line beside those words.

```rule
id: legal-comment.legal-intake-change-comment.r.a-line-carries-the-comment-and-the-name-in-front-of-it
ears: event
uses: [legal-activity.f.what, legal-activity.f.mentions, legal-activity.f.ref, legal-activity.f.ev]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.a-line-carries-the-comment-and-the-name-in-front-of-it]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "what: 'commented on v' + v + ' of ' + str(doc.title) + ': ' + to + text.take(140)"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "ev: 'event'"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "ref: [docId: doc.id, v: v]"
```

The kind it writes is `event` and not a comment kind of its own: there is no comment value in
kind.legal-activity-ev, so a comment reads on the thread as the same plain line as a deleted request
or a restored one. The line also leaves its internal mark unset, so it is held inside legal by
default — which is the right answer by accident, since nothing on the thread says a comment is for
legal only (legal-comment.conflict.nothing-marks-a-comment-internal).

#### legal-comment.legal-intake-change-comment.r.nobody-is-asked-whether-they-may-touch-the-request · Nothing asks whether the caller has any part in the request
**While** the run has the thread in hand and never reads the request behind it, **the system shall** test a caller only for having written the thing they are changing, and **shall not** ask whether they have any part in the request at all — so anybody signed in who holds a thread's key may answer on it, settle it, open it again and set its status.

```rule
id: legal-comment.legal-intake-change-comment.r.nobody-is-asked-whether-they-may-touch-the-request
ears: state
uses: [legal-comment.c.mine, legal-comment.f.author, legal-comment.l.request]
cases: [who-may]
states: []
status: today
decision: none
questions: [q.legal-comment-change-comment-who-may]
examples: [legal-comment.legal-intake-change-comment.x.nobody-is-asked-whether-they-may-touch-the-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "def isMine = { Object author -> Map a = asMap(author); meId"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:585 "legal_comment"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "Map c = row(binding.hasVariable('comment') ? comment : null)"
```

Which four of the nine the authorship test covers is legal-comment.r.only-its-author-may-edit-or-delete-it,
and this rule is the other half of it: what nothing covers. The run reads the thread and the
document, never the request, so the test the PM asked for on the posting run
(legal-activity.legal-intake-add-note.r.a-post-is-refused-from-anybody-not-on-the-request) has no
answer here and no question of its own yet. Starting a thread is tested against nobody at all: a
document key is enough.

#### legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf · The author is whoever is signed in, and the agent signs its own name over theirs
**The system shall** record a comment and every answer as the person the platform says is signed in, copying their name and email address into it, and **shall**, when the call arrives from a chat, record it as Clavia with that person kept underneath — and the same test decides whose words a caller is allowed to change.

```rule
id: legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf
ears: ubiquitous
uses: [legal-comment.f.author, legal-comment.f.replies, legal-comment.c.mine, legal-activity.f.who]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-comment.legal-intake-change-comment.x.the-author-is-the-signed-in-person-or-clavia-on-their-behalf]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "Map me = [userId: meId, name: meName, email: meEmail]"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "[name: 'Clavia', agent: true, onBehalfOf: me]"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "meId && (str(a.userId) == meId || str(asMap(a.onBehalfOf).userId) == meId)"
```

**The agent form and the authorship test fit together in a way worth seeing.** A thread the agent
wrote on somebody's behalf keeps that person underneath it, and the test counts a thread as theirs
when either the author or the person underneath is them. So a person may edit a comment Clavia wrote
for them, and Clavia acting for them may edit their comment — but nobody is told which of the two
typed it, because the line on the request and the thread both read as Clavia.

## 3. Examples

```example
id: legal-comment.legal-intake-change-comment.x.the-nine-instructions-exist-and-nothing-reaches-them
rules: [legal-comment.legal-intake-change-comment.r.the-nine-instructions-exist-and-nothing-reaches-them]
case: "n/a: whether anything starts the action, not one of the six cases"
states: []
given:
  - RQ-1052 has the Northwind NDA on it, at version two
  - Ana is a lawyer with RQ-1052 open
when: Ana looks for a way to comment on a clause of version two
then:
  - there is no such control on any screen, and no screen anywhere shows a comment
  - the store, the nine instructions and every refusal below are built and have never run
  - nothing Ana does can start any of them
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.a-new-thread-is-fixed-to-one-version-of-one-document
rules: [legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document]
case: time
states: [legal-comment.s.open]
given:
  - the Northwind NDA is a document on RQ-1052, at version two
  - a caller sends a passage of 600 characters from clause 7 as the words the comment is about
when: the caller starts a thread saying "this indemnity is uncapped"
then:
  - one thread is stored, holding RQ-1052, the Northwind NDA, version two and the first 400 characters of the passage
  - it is Open with no answers in it, and carries the server's own clock
  - RQ-1052 came off the document and not off the caller, so the thread cannot be filed against another request
  - nothing checked that clause 7 is a clause of that version
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.the-version-is-the-one-asked-for-then-the-documents-own-then-one
rules: [legal-comment.legal-intake-change-comment.r.the-version-is-the-one-asked-for-then-the-documents-own-then-one]
case: "n/a: the shape of one stored value, not one of the six cases"
states: []
given:
  - the Northwind NDA is at version two
when: a caller starts a thread naming no version, then another naming version nine, and a third on a document with no current version
then:
  - the first hangs on version two
  - the second hangs on version nine, which does not exist, and is not refused
  - the third hangs on version one
  - a third version of the NDA is saved later and all three threads stay where they are
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen
rules: [legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen]
case: "n/a: the shape of one stored value, not one of the six cases"
states: [legal-comment.s.open]
given:
  - the Northwind NDA is on RQ-1052
when: a caller starts a thread naming Ana and then Ben, with nobody chosen; then starts a second naming Ana and Ben and choosing Priya; then a third naming nobody
then:
  - the first thread is Ana's to answer, by key and by name
  - the second is Priya's, because the caller chose her
  - the third is nobody's
  - no key was checked against the platform in any of the three
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.a-thread-needs-a-document-and-some-words
rules: [legal-comment.legal-intake-change-comment.r.a-thread-needs-a-document-and-some-words]
case: "n/a: an input refusal, not one of the six cases"
states: []
given:
  - no document stands behind the key a caller holds
when: the caller starts a thread on it, and then starts one on a real document with only spaces for words
then:
  - both are refused, and nothing is written to either store
  - the first answer says there is no such document and the second says the comment was empty
  - no line is put on any request either way
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.a-status-is-open-replied-or-resolved-and-nothing-else
rules: [legal-comment.legal-intake-change-comment.r.a-status-is-open-replied-or-resolved-and-nothing-else]
case: "n/a: an input refusal, not one of the six cases"
states: [legal-comment.s.resolved]
given:
  - a thread on version two of the Northwind NDA is Resolved
when: a caller sets its status to closed, and then sets it to open
then:
  - the first is refused and the thread is still Resolved
  - the answer names open, replied and resolved
  - the second is accepted and the thread is Open, with nothing on RQ-1052 saying so
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.refuses-an-instruction-outside-the-nine
rules: [legal-comment.legal-intake-change-comment.r.refuses-an-instruction-outside-the-nine]
case: "n/a: an input refusal, not one of the six cases"
states: [legal-comment.s.open]
given:
  - a thread on version two of the Northwind NDA is Open, written by Ana
when: a caller sends the instruction as close with some words, and then sends no instruction at all with some words
then:
  - the first is refused and the answer lists the eight it takes on an existing thread
  - the second is not refused: an answer is added to Ana's thread and it moves to Replied
  - nothing warned the caller that leaving the instruction out would write words into somebody's thread
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.an-answer-is-given-an-id-the-store-did-not-issue
rules: [legal-comment.legal-intake-change-comment.r.an-answer-is-given-an-id-the-store-did-not-issue]
case: same-time
states: [legal-comment.s.replied]
given:
  - a thread on version two of the Northwind NDA has one answer from Ana
when: Ben and Priya each add an answer in the same millisecond, and Ben then asks to change his
then:
  - only one of the two answers is in the thread, because each write held a list that did not have the other's
  - whichever survived carries an id built from the clock, which the other would have carried too
  - Ben's change reaches the first answer in the list with that id, which may be Priya's words
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.four-of-the-nine-instructions-leave-nothing-on-the-request
rules: [legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request]
case: "n/a: what is recorded, not one of the six cases"
states: [legal-comment.s.open]
given:
  - a thread on version two of the Northwind NDA was started by Ana and reads "this indemnity is uncapped"
when: Ana changes the words to "the indemnity is fine", and a caller then sets the status to resolved
then:
  - the thread reads the new words and is Resolved
  - RQ-1052's story holds the line saying Ana commented and nothing else
  - nothing anywhere says the comment was changed or that it was settled without being answered
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.an-edit-keeps-no-trace-of-what-the-words-were
rules: [legal-comment.legal-intake-change-comment.r.an-edit-keeps-no-trace-of-what-the-words-were]
case: "n/a: what is recorded, not one of the six cases"
states: [legal-comment.s.replied]
given:
  - Ana's thread on version two of the Northwind NDA reads "this indemnity is uncapped" and has one answer from Ben
when: Ana changes her words, Ben changes his answer, and Ben then takes his answer away
then:
  - Ana's thread holds the new words and the moment she changed them, and the old words are nowhere
  - Ben's answer holds his new words and is marked as changed, with no moment saying when
  - Ben's answer then leaves the list entirely and nothing of it is kept, unlike a deleted thread, which keeps every word
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.a-line-carries-the-comment-and-the-name-in-front-of-it
rules: [legal-comment.legal-intake-change-comment.r.a-line-carries-the-comment-and-the-name-in-front-of-it]
case: "n/a: what is recorded, not one of the six cases"
states: [legal-comment.s.open]
given:
  - the Northwind NDA is on RQ-1052 at version two
  - Ben is named first in the comment
when: Ana starts a thread saying "this indemnity is uncapped"
then:
  - RQ-1052 gains one line reading that somebody commented on v2 of the Northwind NDA, with Ben's name and then the comment's first words
  - the line points at the document and the version, and keeps Ben as a person it names
  - the line is of the plain event kind, so nothing on the thread marks it out as a comment
  - the line is held inside legal, because its internal mark is left unset
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.nobody-is-asked-whether-they-may-touch-the-request
rules: [legal-comment.legal-intake-change-comment.r.nobody-is-asked-whether-they-may-touch-the-request]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana started a thread on version two of the Northwind NDA, which hangs on RQ-1052
  - Mia is in sales, has no part in RQ-1052, and holds the thread's key
when: Mia answers on the thread, settles it, opens it again, and then tries to change Ana's words
then:
  - the first three are accepted and nothing asked whether Mia has any part in RQ-1052
  - only the fourth is refused, because Mia did not write those words
  - Mia could also have started a thread of her own on the same document, which is tested against nobody
proof: none
```

```example
id: legal-comment.legal-intake-change-comment.x.the-author-is-the-signed-in-person-or-clavia-on-their-behalf
rules: [legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana is signed in and a caller asks for the thread to be recorded as Ben
when: Clavia starts a thread in a chat on Ana's behalf, and Ana later changes its words
then:
  - the thread is recorded as Clavia, with Ana kept underneath it
  - the line on RQ-1052 is recorded as Clavia too
  - Ana's change is accepted, because the test counts the thread as hers through the person kept underneath
  - Ben appears nowhere, and nothing says whether Ana or Clavia typed the words
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-comment.legal-intake-change-comment~legal-comment.l.request | legal-comment.l.request | keep | the request is not written by this run at all; the new thread takes a copy of the request's key off the document and the request itself is untouched | legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document | today | see legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document |
| legal-comment.legal-intake-change-comment~legal-comment.l.document | legal-comment.l.document | keep | the document is read and never written; its key, its current version and its title are taken off it and the document is left exactly as it was | legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document | today | see legal-comment.legal-intake-change-comment.r.a-new-thread-is-fixed-to-one-version-of-one-document |
| legal-comment.legal-intake-change-comment~legal-comment.l.author | legal-comment.l.author | copy | whatever record stands behind the signed-in person is not touched; the thread stores their key and takes its own copy of their name and their email address, which then stands alone for ever | legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | today | see legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-comment.legal-intake-change-comment~legal-comment.l.mentions | legal-comment.l.mentions | copy | nobody named is touched or told; the thread keeps each of their keys beside a copy of their name, and drops an entry that carries neither | legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen | today | see legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen |
| legal-comment.legal-intake-change-comment~legal-comment.l.reply-author | legal-comment.l.reply-author | copy | whatever record stands behind the person answering is not touched; each answer inside the thread keeps its own copy of their key, their name and their email address | legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | today | see legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-comment.legal-intake-change-comment~legal-comment.l.assignee | legal-comment.l.assignee | copy | the platform user is not touched and nothing checks that they exist; the thread keeps their key beside a copy of their name, and an answer may replace both with somebody else's | legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen | today | see legal-comment.legal-intake-change-comment.r.the-first-person-named-is-given-the-thread-unless-somebody-else-is-chosen |
| legal-comment.legal-intake-change-comment~legal-activity.l.request | legal-activity.l.request | keep | the request keeps every line already on it and gains one more, for five of the nine instructions and for none of the other four; no field of the request is written | legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request | today | see legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request |
| legal-comment.legal-intake-change-comment~legal-activity.l.who | legal-activity.l.who | copy | whatever record stands behind the signed-in person is not touched; the new line stores their key and takes a second copy of their name and their email address, beside the copy the thread already holds | legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf | today | see legal-comment.legal-intake-change-comment.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-comment.legal-intake-change-comment~legal-activity.l.document | legal-activity.l.document | keep | the document is not touched; the new line keeps its key and the version number the thread hangs on, which is the one place in the app that key is ever written | legal-comment.legal-intake-change-comment.r.a-line-carries-the-comment-and-the-name-in-front-of-it | today | see legal-comment.legal-intake-change-comment.r.a-line-carries-the-comment-and-the-name-in-front-of-it |

## 5. People part way through
None: neither legal-comment nor legal-activity has a reach row naming a part-way state. A thread
waits for a person to answer it, which is a status of the thread and a state in section 3 of its own
page, not a place a person sits inside.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-comment.legal-intake-change-comment.k.same-time | same-time | legal-comment.legal-intake-change-comment.r.an-answer-is-given-an-id-the-store-did-not-issue |
| legal-comment.legal-intake-change-comment.k.copy | copy | n/a: a comment thread is never copied, and neither is the document or the request it hangs on; every start of a thread builds a fresh row from the document and the caller's words |
| legal-comment.legal-intake-change-comment.k.outside | outside | n/a: the run writes two stores and reaches nothing beyond them. Nobody named in a comment is told, nobody given a thread is told, and no message leaves the app for any of the nine instructions |
| legal-comment.legal-intake-change-comment.k.who-may | who-may | legal-comment.legal-intake-change-comment.r.nobody-is-asked-whether-they-may-touch-the-request |
| legal-comment.legal-intake-change-comment.k.time | time | legal-comment.legal-intake-change-comment.x.a-new-thread-is-fixed-to-one-version-of-one-document |
| legal-comment.legal-intake-change-comment.k.part-done | part-done | q.legal-comment-change-comment-half-written |

## 7. Screen text that must match
None: no screen says anything about a comment. The app never reads the store and draws no comment
anywhere, so there is no wording to compare — which is itself the finding, carried by
legal-comment.legal-intake-change-comment.r.the-nine-instructions-exist-and-nothing-reaches-them and
asked as q.legal-comment-has-no-caller on the thing page. A screen-text row here would have to invent
a control to measure.

## 8. Open questions

```question
id: q.legal-comment-change-comment-who-may
blocks: [legal-comment.legal-intake-change-comment.r.nobody-is-asked-whether-they-may-touch-the-request, legal-comment.legal-intake-change-comment.k.who-may]
ask: The run tests a caller for having written the words they are changing, and for nothing else. It never reads the request a thread hangs on, so five of the nine instructions — starting a thread, answering one, settling one, opening one again and setting its status — are open to anybody signed in who holds a document key or a thread key. The PM settled the same question for posting on a request on 2026-10-29: only the people on a request may post to it. Does that answer reach a comment, and does it reach the instructions that only settle or reopen rather than write words?
options: [yes, the same rule and the same four groups: only the people on the request may start, answer, settle or reopen a thread on its documents, and the authorship test stays on top of it for changing words (recommended); the authorship test is the whole of it, and anybody who can reach a document may comment on it, because a comment is a note on a contract rather than a message to anybody; comments are legal's own, so only legal may reach any of the nine, and the person who asked and the deal team never see one at all]
recommended: yes, the same rule and the same four groups: only the people on the request may start, answer, settle or reopen a thread on its documents, and the authorship test stays on top of it for changing words
default_if_no_answer: yes, the same rule and the same four groups: only the people on the request may start, answer, settle or reopen a thread on its documents, and the authorship test stays on top of it for changing words
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

Why that recommendation, and why it is asked here rather than taken as read. The posting answer
(`pm:answers.md:30 "only the people on a request may post to it"`) was given about a request's own
thread, and a comment hangs on a document rather than on the request, so reading it across would be
the book deciding rather than the PM. The third option is named because
q.legal-comment-internal-mark on the thing page may be answered in a way that makes it the only
consistent one: if a comment is never for the requester by its kind, then the groups this question
lists are not the right groups.

```question
id: q.legal-comment-change-comment-silent-instructions
blocks: [legal-comment.legal-intake-change-comment.r.four-of-the-nine-instructions-leave-nothing-on-the-request, legal-comment.legal-intake-change-comment.r.an-edit-keeps-no-trace-of-what-the-words-were]
ask: Four of the nine instructions put no line on the request: setting a status, changing the words of a comment, and changing or taking away one answer. A request's whole past is those lines, so a comment about a contract can be rewritten, or quietly settled, with nothing recording it; and the words it said before are not kept either. Should those four be recorded, and should the earlier wording be kept?
options: [all nine write a line, and an edit keeps what the words said before, so a negotiation can be read back as it happened (recommended); all nine write a line and nothing keeps the earlier wording, which records that a change happened without doubling every comment; the four stay silent and an edit keeps the earlier wording on the thread, so the record is on the thread rather than on the request; nothing changes: a comment is working talk and only the five that move a thread along are worth a line]
recommended: all nine write a line, and an edit keeps what the words said before, so a negotiation can be read back as it happened
default_if_no_answer: all nine write a line and nothing keeps the earlier wording, which records that a change happened without doubling every comment
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

Why that recommendation. A comment thread is where the two sides of a contract disagree in writing,
and the PM has already settled that a request and its thread are kept for ever with nothing masked
and nothing erased (`pm:answers.md:26 "kept for ever and nothing sweeps them away"`) — a record kept
for ever that can be rewritten without trace is a weaker thing than it looks. The default is the
cheaper half of the recommendation rather than the whole of it, because keeping every earlier wording
is a change to the stored shape and the other half is not.

```question
id: q.legal-comment-change-comment-reply-ids-collide
blocks: [legal-comment.legal-intake-change-comment.r.an-answer-is-given-an-id-the-store-did-not-issue, legal-comment.legal-intake-change-comment.k.same-time]
ask: An answer inside a thread is not a row of its own: it lives in a list on the thread, and its id is built from the server's clock. Two answers written in the same millisecond carry the same id, and the whole list is read, changed and written back, so two answers landing together also lose one another outright. An instruction that names an answer by id then reaches whichever one is first in the list. What should an answer be?
options: [a row of its own, with the store issuing its key, so two answers can never share one and two writes can never lose one another (recommended); kept in the list, with the write naming the entry it adds or changes rather than replacing the list, and the id made from the clock and a random part; nothing changes: a thread is answered rarely enough that the last writer winning is acceptable]
recommended: a row of its own, with the store issuing its key, so two answers can never share one and two writes can never lose one another
default_if_no_answer: kept in the list, with the write naming the entry it adds or changes rather than replacing the list, and the id made from the clock and a random part
door: one-way
who: the PM, Apoorva Ankit, with whoever owns the stored objects
status: open
answer: none
```

Why the recommendation and the default differ. Making an answer a row of its own is the right end
state and is a change to the stored shape, which is a one-way door; the default is the smaller fix
that closes the losing half without moving any data, so a workspace with threads already in it is not
waiting on a migration. The PM settled the same shape of question for a request's own thread on
2026-10-29 by having the store hand out the number
(`pm:answers.md:47 "the number is taken from a counter the store keeps"`), which is the recommendation
here in another form.

```question
id: q.legal-comment-change-comment-half-written
blocks: [legal-comment.legal-intake-change-comment.k.part-done]
ask: Every instruction writes the thread first and the line on the request second, and every node stops on failure with no retry. A run that stops between the two leaves the thread changed and the request's story with nothing in it — for starting a thread, that means a comment exists that the request has no record of. What should a half-finished run leave?
options: [the thread stands and the line is written on a retry, which is the answer already given for the posting run and keeps a person's words whatever happens (recommended); the two writes go together, so a failed line takes the thread change back out and no comment ever exists without a record of it; the line is written first and the thread second, so a failure leaves a line about a comment that is not there]
recommended: the thread stands and the line is written on a retry, which is the answer already given for the posting run and keeps a person's words whatever happens
default_if_no_answer: the thread stands and the line is written on a retry, which is the answer already given for the posting run and keeps a person's words whatever happens
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the automations
status: open
answer: none
```

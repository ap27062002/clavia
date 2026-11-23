---
id: legal-activity.legal-intake-change-deal-team
kind: action
thing: legal-activity
verb: domain
title: Add a person to a request's deal team, or take them off
feature: feat.intake-work.scope.prototype-controls
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.add-stakeholder, screen.request-page.remove-stakeholder]
started_by: []
touches: [legal-activity.l.request, legal-request.l.deal-team-member, legal-request.l.assignee]
writes_fields: [legal-request.f.deal-team, legal-request.f.assignee, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.team]
edits_kinds: []
status: draft
old_ids: []
---

# Add a person to a request's deal team, or take them off

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-change-deal-team.md](../../answers/legal-activity-legal-intake-change-deal-team.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Intake | Change Deal Team` adds a platform user to a request's deal team, with the part they play and their side, or takes one off, and writes one thread line. It is what the Deal Team tab reaches: Add a stakeholder opens a searchable list, and picking a person adds them at once with no title and no side sent (`fe:clavia/intake/RequestPage.tsx "No title or side is sent: nothing of the app's"`), so the automation's default side, business, stands and the screen does not ask what they do on this deal. The member row the title and side used to be copied from is no longer read (dec.2026-11-02.no-member-records); Remove sits behind the ⋯ on a deal-team row. It replaced the retired add-stakeholder page under chg.2026-10-29.intake-moves-to-legal-objects.

## 2. Rules

#### legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once · Only a known user is added, and only once
**When** a person is added, **the system shall** add them only if the tenant has a user with that id and they are not on the deal team already, storing their name, the title and side the caller gives (the request page gives neither, so the title is empty and the side is business), who added them and when; **if** either test fails, **then it shall** refuse and write nothing.

```rule
id: legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once
ears: complex
uses: [legal-request.f.deal-team]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "no UnifyApps user "
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "' is already on the deal team'"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "String side = str(p.side) == 'legal' ? 'legal' : 'business'"
  - fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}"
```

#### legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns · Taking the assignee off the deal team unassigns the request
**When** a person is taken off the deal team, **the system shall** remove their entry, and **if** they are the person the request is assigned to, **then it shall** clear the assignee too; taking off somebody not on the team is refused.

```rule
id: legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns
ears: complex
uses: [legal-request.f.deal-team, legal-request.f.assignee]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.priya-is-taken-off]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "removing the assignee also unassigns the request"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "that person is not on the deal team"
```

#### legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side · A deal-team member is an entry on the request with the part they play
**When** somebody adds a person to a request's deal team, **the system shall** add an entry to the request's own deal-team list naming that person, with the part they play and their side, and show them on the Deal Team tab. The PM's answer to q.legal-activity-change-deal-team-title-from-the-member-row was that the job title on their member row, copied in, is enough. Since dec.2026-11-02.no-member-records no member row is read and the app keeps no title of its own for a platform user, so today no title is sent, the side defaults to business, and nobody is asked; `f.2026-11-02-deal-team-title-has-no-source` in `prd-work/findings.md` records it.

```rule
id: legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side
ears: event
uses: [legal-request.f.deal-team]
cases: []
states: []
status: decided
decision: dec.2026-10-29.people-are-lists-on-the-request
questions: [q.legal-activity-change-deal-team-title-from-the-member-row]
examples: [legal-activity.legal-intake-change-deal-team.x.raj-is-added]
proofs: []
sources:
  - pm:answers.md "a follower and a deal-team member are held as lists on the request itself"
  - pm:answers.md "carrying the part they play"
```

#### legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own · A deal-team member takes part on the requester's side and owns nothing
**If** a person's only part in a request is its deal team, **then the system shall** give them the requester's side of the thread to read and post on, keep every internal note from them, and never make them the owner.

```rule
id: legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own
ears: unwanted
uses: [legal-request.f.deal-team, legal-request.f.assignee, legal-activity.f.internal]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.raj-reads-but-does-not-own]
proofs: []
sources:
  - pm:answers.md "read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note"
```

#### legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it · Legal and the person the request is assigned to change the deal team; nobody else does
**When** a change to the deal team is called, **the system shall** carry it out only for somebody on the legal side or the person the request is assigned to, and **shall** refuse it for anybody else, writing nothing — a member of the deal team who is neither of those may not add or remove anybody, on their own row or another's.

```rule
id: legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it
ears: event
uses: [legal-request.f.deal-team, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.a-stakeholder-may-not-change-the-team]
proofs: []
sources:
  - pm:answers.md "legal, and the person the request is assigned to, and nobody else"
```

**Written, and not yet built.** The PM settled this on q.legal-activity-change-deal-team-who-may and the run still checks nothing about who is calling, so anybody who can reach it can add or remove anybody on any request. That gap is f.change-deal-team-has-no-caller-test on the findings list; the rule above is what the run should do, not what it does.

## 3. Examples

```example
id: legal-activity.legal-intake-change-deal-team.x.a-stakeholder-may-not-change-the-team
rules: [legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it]
case: who-may
states: []
given:
  - RQ-1052 is assigned to Priya in legal, and Raj in sales is on its deal team and is neither legal nor the assignee
when: Raj calls the change to take Meera off the deal team
then:
  - the call is refused and nothing is written
  - the deal team still holds Meera
  - Priya, who the request is assigned to, and any legal member may make the same change
```

```example
id: legal-activity.legal-intake-change-deal-team.x.raj-is-added
rules: [legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side]
case: outside
states: []
given:
  - RQ-1052 is assigned to Priya, and Raj in sales has a user in the tenant
when: Priya picks Raj from the Add a stakeholder list, and his title is Account Executive on the business side
then:
  - one entry names Raj, Account Executive, business, added by Priya, now
  - one line says Priya added Raj to the deal team
  - adding Raj again is refused, and so is adding an id the tenant has no user for
  - read back: the reopened RQ-1052 shows Raj on its Deal Team tab as Account Executive, business
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title
rules: [legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once]
case: outside
states: []
given:
  - RQ-1052 is assigned to Priya, and Raj in sales is a user of the app
when: Priya picks Raj from the Add a stakeholder list on the request page
then:
  - one entry names Raj, with no title, on the business side, added by Priya, now
  - one line says Priya added Raj to the deal team
  - adding Raj again is refused, and so is adding an id the tenant has no user for
  - read back: the reopened RQ-1052 shows Raj on its Deal Team tab, on the business side
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.priya-is-taken-off
rules: [legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns]
case: outside
states: []
given:
  - RQ-1052 is assigned to Priya, who is also on its deal team
when: Tom takes Priya off the deal team
then:
  - Priya's entry is gone, and RQ-1052 is assigned to nobody
  - one line says Tom removed Priya from the deal team
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.raj-reads-but-does-not-own
rules: [legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own]
case: who-may
states: []
given:
  - Raj is on RQ-1052's deal team and did not ask for it
when: Raj opens RQ-1052
then:
  - Raj reads and posts on the requester's side as freely as Roger, who asked
  - Raj is shown no internal note
  - Priya still owns RQ-1052
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | today | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | legal-request.l.deal-team-member | keep | the user is not changed; only the request's entry for them is added or taken away | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | today | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | legal-request.l.assignee | clear | taking the assignee off the deal team clears the request's assignee | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | today | see legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |

## 5. People part way through
None: the deal team changes nobody's wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.same-time | same-time | q.legal-activity-change-deal-team-same-time |
| legal-activity.legal-intake-change-deal-team.k.copy | copy | n/a: no automation copies a request or its deal team |
| legal-activity.legal-intake-change-deal-team.k.outside | outside | legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title |
| legal-activity.legal-intake-change-deal-team.k.who-may | who-may | legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it |
| legal-activity.legal-intake-change-deal-team.k.time | time | n/a: the change is written at once |
| legal-activity.legal-intake-change-deal-team.k.part-done | part-done | q.legal-activity-update-field-half-done |
| legal-activity.legal-intake-change-deal-team.k.call-fails | call-fails | q.legal-activity-update-field-half-done |
| legal-activity.legal-intake-change-deal-team.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| legal-activity.legal-intake-change-deal-team.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.t.remove | screen.request-page.remove-stakeholder | Remove, inside the ⋯ (More for <name>) | on a deal-team row the person's entry is taken off, and if they had the request it is unassigned too, which the item does not say. On the row of the person who has the request the same item unassigns them through legal-activity.legal-intake-update-field instead, for a legal admin only; anyone else sees it greyed with the tooltip Only a legal admin can assign a request. On the row of the person who asked it is shown and cannot be picked | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | no |

## 8. Open questions

```question
id: q.legal-activity-change-deal-team-who-may
blocks: [legal-activity.legal-intake-change-deal-team.k.who-may]
ask: `Legal Intake | Change Deal Team` checks nothing about who is calling: it has no role test (Update Field has one for status, due date and assignee, and Add Note has none since its version 5), so anybody who can call it can add or remove anybody on any request. Who may change a request's deal team?
options: [legal, and the person the request is assigned to, and nobody else (recommended); legal and the person who asked; anybody who may post on the request]
recommended: legal, and the person the request is assigned to, and nobody else
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "legal, and the person the request is assigned to, and nobody else". No code performs this test today; `Legal Intake | Change Deal Team` still checks nothing about who is calling
```

```question
id: q.legal-activity-change-deal-team-same-time
blocks: [legal-activity.legal-intake-change-deal-team.k.same-time]
ask: The run reads the deal team, adds or takes off one entry, and writes the whole list back. Two people changing one deal team at the same moment can each write a list that leaves out the other's change. What should happen?
options: [the second run reads the list again just before it writes and adds or removes its one entry there (recommended); the second run is refused and told the deal team changed; nothing: the last write wins]
recommended: the second run reads the list again just before it writes and adds or removes its one entry there
default_if_no_answer: the second run reads the list again just before it writes and adds or removes its one entry there
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: answered
answer: the PM defers this to the owning team — pm:answers.md "developers' call". Neither of the other two options is taken; the recommended option stands as what the team builds against, not as something the book asserts is already true
```

```question
id: q.legal-activity-change-deal-team-title-from-the-member-row
blocks: [legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side]
ask: The PM chose that a deal-team entry carries the part the person plays (pm:answers.md "carrying the part they play"). Since PR #48 the Deal Team tab adds a person in one click and copies the title and side from their own member row, so the part recorded is their job title, which is not always the part they play on this deal. Is the member's title enough?
options: [copy the member's title and side, and let the adder change them on the row afterwards (recommended); the member's title is enough, as the screen does today; ask for the part on this deal before adding, as the screen did before]
recommended: copy the member's title and side, and let the adder change them on the row afterwards
default_if_no_answer: copy the member's title and side, and let the adder change them on the row afterwards
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommended one — pm:answers.md "the member's title is enough, as the screen does today". What PR #48 built is confirmed as the target rather than a gap to close
```

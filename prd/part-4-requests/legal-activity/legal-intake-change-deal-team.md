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
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "no UnifyApps user "
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "' is already on the deal team'"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "String side = str(p.side) == 'legal' ? 'legal' : 'business'"
  - fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}"
```

#### legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns · Taking the assignee off the deal team unassigns the request
**When** a person is taken off the deal team, **the system shall** remove their entry, and **if** they are the person the request is assigned to, **then it shall** clear the assignee too, both the stored key and the stored name, so the request shows no owner and leaves that person's list of work; taking off somebody not on the team is refused.

```rule
id: legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns
ears: complex
uses: [legal-request.f.deal-team, legal-request.f.assignee]
cases: [outside]
states: []
status: today
decision: dec.2026-11-30.removing-the-assignee-clears-the-stored-name
questions: []
examples: [legal-activity.legal-intake-change-deal-team.x.priya-is-taken-off]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "removing the assignee also unassigns the request"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "that person is not on the deal team"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "fieldName: 'properties.assigneeName'"
```

**The stored name goes too, since 2026-11-30 (LB-1161).** Until version 43 the run cleared only the key (`properties.assignee`) and left `properties.assigneeName` behind, so an unassigned request still showed the old owner's name. Engineering decided on 2026-11-30 (Harshal Kotti, Atlas LB-1161) that the same removal clears the name as well: dec.2026-11-30.removing-the-assignee-clears-the-stored-name. Built and deployed on QA in version 44.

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
  - be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "askerRequestId: (submitter || dealTeam) ? wanted : 'none'"
```

**The read half is built on the server since 2026-11-30 (LB-1291).** `Legal Intake | List Activity (gated)` already let a deal-team member in, but asked for the rows marked for the requester only when the caller was the person who asked, so a deal-team member got back only the notes that named them and never legal's reply. Engineering decided on 2026-11-30 (Harshal Kotti, Atlas LB-1291) to ask for the requester's rows for a deal-team member too: dec.2026-11-30.a-deal-team-member-reads-the-requesters-rows. Built and deployed on QA in version 32: a deal-team member now gets the rows marked for the requester and still no internal note. The rule stays `decided` because this note does not check the posting half.

#### legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes · The deal team and the assignee add; only the assignee, or a requester who is on the legal side, removes
**When** somebody is **added** to the deal team, **the system shall** carry the change out for the person the request is assigned to or for anybody already on its deal team, and **shall** refuse it for anybody else, writing nothing. **When** somebody is **removed**, **the system shall** carry it out only for the person the request is assigned to, or for the person who raised the request when that person is on the legal side, and **shall** refuse every other caller, a legal admin who is neither of those included; and **shall** refuse, for every caller, a removal of the person who raised the request. **If** the caller may not make the change, **then the system shall** write nothing at all.

```rule
id: legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes
ears: complex
uses: [legal-request.f.deal-team, legal-request.f.assignee, legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away
questions: [q.legal-activity-change-deal-team-who-may-add-and-who-may-remove, q.legal-request-who-the-owner-of-a-request-is, q.legal-request-who-the-owner-is-when-no-legal-person-raised-it]
examples: [legal-activity.legal-intake-change-deal-team.x.a-stakeholder-adds-but-may-not-remove]
proofs: []
sources:
  - pm:answers.md "requester who is a legal team member"
  - pm:answers.md "no owner the requester"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "if (!(isAssignee || (callerLegal && isRequester)))"
  - be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "Only the person this request is assigned to, or a legal requester, can remove people, so nothing was changed."
```

**The removing half is built on the server since 2026-11-30 (LB-1326, LB-1337); the rest is not.** Engineering decided on 2026-11-30 (Harshal Kotti, Atlas LB-1326) to build the removal test now: dec.2026-11-30.only-the-assignee-or-a-legal-requester-removes. From version 44 of `Legal Intake | Change Deal Team` a removal goes through only for the assignee, or for the requester (matched by user id or email) when they hold a legal-side role; every other caller, a legal admin who is neither included, is refused before anything is written, with no thread line. Two halves of this rule are still not built, so it stays `decided`: an **add** still runs the older test, legal side only, so a deal-team member who is not legal is refused an add this rule allows; and nothing refuses a removal of the person who raised the request (f.change-deal-team-has-no-caller-test).

**Adding is wider than it was, and removing is narrower.** On 2026-10-27 the PM said `pm:answers.md "legal, and the person the request is assigned to, and nobody else"`, and that was carried into this page on 2026-11-23 as one test for both halves. Rows R-16 and R-30 of the role test sheet of 21 November split them the same day, and the 2026-10-27 answer is withdrawn by dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away. The two ends moved in opposite directions: a deal-team member who is not legal may now **add** somebody, which the old answer refused in as many words, and a legal admin who is neither the assignee nor the requester may no longer **remove** anybody.

**"The owner" is the requester, and only when they are legal.** The sheet's "assignee/owner" used a word this book does not hold on a request. Asked what it meant, the PM said `pm:answers.md "requester who is a legal team member"`, and asked about the ordinary request raised by a non-legal stakeholder, `pm:answers.md "no owner the requester"` — so on those there is no owner, removing falls to the assignee alone, and the requester is the person nobody may remove. Both halves read legal-request.f.submitter and the person's side role; no new stored field is wanted.

#### legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away · Taking somebody off the deal team takes the request away from them
**When** somebody is removed from a request's deal team, **the system shall** leave them unable to read that request, unless they are still on it some other way — they raised it, it is assigned to them, or their level reaches it (legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read) — so the request leaves their list, and its page and any direct call refuse them, telling them nothing, not even whether it exists. What happens to the assignment when the person removed held it is the separate legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, which is built already and which this rule does not restate.

```rule
id: legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away
ears: event
uses: [legal-request.f.deal-team, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away
questions: [q.legal-request-what-a-deal-team-removal-takes-away]
examples: [legal-activity.legal-intake-change-deal-team.x.removing-the-assignee-leaves-it-unassigned]
proofs: []
sources:
  - pm:answers.md "no owner the requester"
```

**Written on 2026-11-23, and this is the half of R-30 that was missing.** The row was marked Fail on the role test sheet of 21 November, and only one of the two things it expects was in the book: the unassign has been built since the run's seventh version (legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns), and the requester being unremovable is on the screen-control row below. What nothing said was that the person removed loses the request. It falls out of legal-request.r.who-may-read-a-request now that the base is the requests a person is on, so no new store is wanted — but the read is not built to it either, so a removed person keeps the request today. That is f.2026-11-23-a-deal-team-removal-leaves-the-request-readable. Since version 44 (2026-11-30, LB-1326) the removal half of the caller test is built — only the assignee or a legal requester removes — but the add half and the guard on the requester are not (f.change-deal-team-has-no-caller-test).

## 3. Examples

```example
id: legal-activity.legal-intake-change-deal-team.x.a-stakeholder-adds-but-may-not-remove
rules: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes]
case: who-may
states: []
given:
  - RQ-1052 was raised by Dan in sales and is assigned to Priya in legal; Raj in sales is on its deal team, and so is Meera
  - Amit is a Legal Admin who is neither the assignee nor the requester
when: Raj calls the change to add Nina, then to take Meera off; and Amit calls the change to take Meera off; and Priya calls the change to take Dan off
then:
  - Raj's add goes through, and the deal team holds Nina
  - Raj's removal is refused and nothing is written, because he is neither the assignee nor a requester on the legal side
  - Amit's removal is refused too, for the same reason: being a legal admin is not one of the two tests
  - Priya's removal of Dan is refused for every caller, because Dan raised the request
  - Priya may take Meera or Nina off, and nobody else may
proof: none
```

```example
id: legal-activity.legal-intake-change-deal-team.x.removing-the-assignee-leaves-it-unassigned
rules: [legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away]
case: who-may
states: []
given:
  - RQ-1061 is assigned to Tom, a Legal Senior who is on its deal team and did not raise it, and Tom has no reportee on it
when: Tom is taken off the deal team by the person who raised it, who is on the legal side
then:
  - RQ-1061 leaves Tom's list, and its page and a direct call for it refuse him, telling him nothing — his Senior level reaches only the requests he is on and his reportees'
  - RQ-1061 is left unassigned and shows under Unassigned, by legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns rather than by this rule
  - had Tom been the one who raised it, he would still read it, and he could not have been removed at all
proof: none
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
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | legal-request.l.assignee | clear | taking the assignee off the deal team clears the request's assignee, its stored key and its stored name (dec.2026-11-30.removing-the-assignee-clears-the-stored-name) | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | today | see legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |

## 5. People part way through
None: the deal team changes nobody's wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.same-time | same-time | q.legal-activity-change-deal-team-same-time |
| legal-activity.legal-intake-change-deal-team.k.copy | copy | n/a: no automation copies a request or its deal team |
| legal-activity.legal-intake-change-deal-team.k.outside | outside | legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title |
| legal-activity.legal-intake-change-deal-team.k.who-may | who-may | legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes |
| legal-activity.legal-intake-change-deal-team.k.time | time | n/a: the change is written at once |
| legal-activity.legal-intake-change-deal-team.k.part-done | part-done | q.legal-activity-update-field-half-done |
| legal-activity.legal-intake-change-deal-team.k.call-fails | call-fails | q.legal-activity-update-field-half-done |
| legal-activity.legal-intake-change-deal-team.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| legal-activity.legal-intake-change-deal-team.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.t.remove | screen.request-page.remove-stakeholder | Remove, inside the ⋯ (More for <name>) | on a deal-team row the person's entry is taken off, and if they had the request it is unassigned too, its stored name cleared with it (dec.2026-11-30.removing-the-assignee-clears-the-stored-name), which the item does not say. On the row of the person who has the request the same item unassigns them through legal-activity.legal-intake-update-field instead, for a legal admin only, which since 2026-11-23 is the wrong gate at both ends; anyone else sees it greyed with the tooltip Only a legal admin can assign a request., which names the wrong action and, under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away, the wrong person — removing is the assignee's, or a legal requester's, and an admin who is neither does not remove. The words and the gate both have to be rewritten (f.2026-11-23-remove-tooltip-names-the-wrong-gate); On the row of the person who asked it is shown and cannot be picked | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | no |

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
answer: the recommended option — pm:answers.md "legal, and the person the request is assigned to, and nobody else". Withdrawn on 2026-11-23, the same day it was first written into this page: rows R-16 and R-30 of the role test sheet of 21 November split adding from removing, and q.legal-activity-change-deal-team-who-may-add-and-who-may-remove replaces this one under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away. Kept because this answer is still what the 2026-10-27 sitting said. No code performs any caller test today; `Legal Intake | Change Deal Team` still checks nothing about who is calling
```

```question
id: q.legal-activity-change-deal-team-who-may-add-and-who-may-remove
blocks: [legal-activity.legal-intake-change-deal-team.k.who-may]
ask: Who may add somebody to a request's deal team, and who may take somebody off? The 2026-10-27 answer gave one test for both — legal and the assignee, nobody else — and row R-16 of the role test sheet of 21 November splits them: adding open to the assignee and the deal team, removing to the assignee or the owner only.
options: [one test for both, legal and the assignee, as answered on 2026-10-27; adding open to the assignee and the deal team, removing to the assignee or a requester on the legal side, with the requester never removable; the person who raised it may change it whoever they are, legal or not]
recommended: adding open to the assignee and the deal team, removing to the assignee or a requester on the legal side, with the requester never removable
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option — pm:answers.md "requester who is a legal team member", read with pm:answers.md "no owner the requester". Apoorva Ankit on 2026-11-23. It moves the two ends in opposite directions: adding is wider than the 2026-10-27 answer, which refused a deal-team member in as many words, and removing is narrower, since a legal admin who is neither the assignee nor the requester no longer removes anybody. Carried by legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away
```

```question
id: q.legal-request-who-the-owner-of-a-request-is
blocks: [legal-activity.legal-intake-change-deal-team.k.who-may]
ask: The role test sheet of 21 November says removing is for the "assignee/owner" and that "the owner can't be removed". A request in this book has a requester (legal-request.f.submitter), a person it is assigned to, and a deal team, and the only owner written anywhere is the routing owner a Settings rule sets. Who is the owner the sheet means?
options: [the person who raised the request; the person the request is assigned to, said a second way; the routing owner a Settings rule sets when the request comes in]
recommended: the person who raised the request
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the person who raised it, and only when that person is on the legal side — pm:answers.md "requester who is a legal team member". Apoorva Ankit on 2026-11-23. Narrower than the recommended option, which put no condition on the requester. No new stored field is wanted: the rule reads legal-request.f.submitter and the person's side role
```

```question
id: q.legal-request-who-the-owner-is-when-no-legal-person-raised-it
blocks: [legal-activity.legal-intake-change-deal-team.k.who-may]
ask: Most requests are raised by a non-legal stakeholder, so on those there is no requester who is a legal team member. On a request like that, who is the owner — and so who removes deal team members, and who is the one person who cannot be removed?
options: [no owner at all: removing falls to the assignee alone, and the requester is the person who cannot be removed; the assignee becomes the owner, so the owner always exists; the person who raised it is the owner whoever they are, legal or not]
recommended: no owner at all: removing falls to the assignee alone, and the requester is the person who cannot be removed
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "no owner the requester". Apoorva Ankit on 2026-11-23. So an owner exists only on a request a legal person raised; on every other request removing is the assignee's alone, and the requester, legal or not, is the person nobody may remove. The second option was rejected because it collided with legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, where removing the assignee is exactly what is allowed to happen
```

```question
id: q.legal-request-what-a-deal-team-removal-takes-away
blocks: [legal-activity.legal-intake-change-deal-team.k.who-may]
ask: What does being taken off a request's deal team take away from the person removed? Row R-30 of the role test sheet of 21 November was marked Fail: it expects them to lose access, and the request to become unassigned if they held it. The unassign has been built since the run's seventh version, and nothing in the book said anything about the access.
options: [they lose the request, unless they are still on it some other way; they keep reading it, because being removed only ends the part they play; they keep reading it until the request is closed]
recommended: they lose the request, unless they are still on it some other way
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "no owner the requester", in the same sitting of 2026-11-23 where she took row R-30 as right. It needs no new store: it falls out of legal-request.r.who-may-read-a-request now that the base is the requests a person is on (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads). Carried by legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away; not built, f.2026-11-23-a-deal-team-removal-leaves-the-request-readable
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

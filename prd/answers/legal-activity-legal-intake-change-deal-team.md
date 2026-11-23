---
id: book.answer-legal-activity-legal-intake-change-deal-team
kind: generated
title: What happens when someone does this: Add a person to a request's deal team, or take them off
status: generated
---

# What happens when: Add a person to a request's deal team, or take them off

Action `legal-activity.legal-intake-change-deal-team`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/legal-intake-change-deal-team.md](../part-4-requests/legal-activity/legal-intake-change-deal-team.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add a stakeholder, over a searchable picker of people" on Request page (the foot of the Deal Team tab, screen.request-page.tab-deal-team. **This has code now and is no longer a target**: LB-92 built it, and picking a person calls `Legal Intake | Change Deal Team` at once, with no title and no side, so the entry gets no title and the automation's default side, business; nothing on the screen asks for them. The picker offers **every user of the app not on the deal team already**, by the platform user id the automation takes (dec.2026-10-31.intake-people-are-platform-users), and when everybody is on it already it says so in words instead of showing an empty picker. The tab also carries a Remove on each row the store kept an id for — screen.request-page.remove-stakeholder. The PM settled on 2026-10-29 that a deal-team member is a list on the request, not a person row); "Add to the deal team?, naming each person, with Add and post (a comment or a reply) or Add and assign (the thread's Assigned to menu), and Cancel" on Request page (a dialog over the comments pane, when a Legal writer's comment or reply tags, or hands the thread to, somebody who is not the person who asked, the assignee or a stakeholder; its words are the note box's own. Cancel sends nothing and gives the words back to the box. A Non-Legal writer who hands a thread to somebody off the deal team gets no dialog: a toast says … is not on the deal team, so they cannot be tagged here. On the yes each person is added, and then the comment, reply or hand-over is sent through `Legal Intake | Change Comment` (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them)); "Remove, inside a ⋯ menu (More for <name>)" on Request page (a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake | Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option, for a legal admin only; for anyone else it is shown but cannot be picked, and its tooltip says Only a legal admin can assign a request. (legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins). On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why).
- **Where the code starts it:** `screen.request-page.add-stakeholder`, `screen.request-page.remove-stakeholder`.
- **Its own rules:** 5 (3 decided, 2 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-request.l.assignee → clear; legal-request.l.deal-team-member → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Intake | Change Deal Team` adds a platform user to a request's deal team, with the part they play and their side, or takes one off, and writes one thread line. It is what the Deal Team tab reaches: Add a stakeholder opens a searchable list, and picking a person adds them at once with no title and no side sent (`fe:clavia/intake/RequestPage.tsx "No title or side is sent: nothing of the app's"`), so the automation's default side, business, stands and the screen does not ask what they do on this deal. The member row the title and side used to be copied from is no longer read (dec.2026-11-02.no-member-records); Remove sits behind the ⋯ on a deal-team row. It replaced the retired add-stakeholder page under chg.2026-10-29.intake-moves-to-legal-objects.

(from [part-4-requests/legal-activity/legal-intake-change-deal-team.md](../part-4-requests/legal-activity/legal-intake-change-deal-team.md))

## 2. Rules it follows

#### legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once · Only a known user is added, and only once
**When** a person is added, **the system shall** add them only if the tenant has a user with that id and they are not on the deal team already, storing their name, the title and side the caller gives (the request page gives neither, so the title is empty and the side is business), who added them and when; **if** either test fails, **then it shall** refuse and write nothing.
- Status: today.
- Example legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title: Given RQ-1052 is assigned to Priya, and Raj in sales is a user of the app. When Priya picks Raj from the Add a stakeholder list on the request page. Then one entry names Raj, with no title, on the business side, added by Priya, now; one line says Priya added Raj to the deal team; adding Raj again is refused, and so is adding an id the tenant has no user for; read back: the reopened RQ-1052 shows Raj on its Deal Team tab, on the business side.

#### legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns · Taking the assignee off the deal team unassigns the request
**When** a person is taken off the deal team, **the system shall** remove their entry, and **if** they are the person the request is assigned to, **then it shall** clear the assignee too; taking off somebody not on the team is refused.
- Status: today.
- Example legal-activity.legal-intake-change-deal-team.x.priya-is-taken-off: Given RQ-1052 is assigned to Priya, who is also on its deal team. When Tom takes Priya off the deal team. Then Priya's entry is gone, and RQ-1052 is assigned to nobody; one line says Tom removed Priya from the deal team.

#### legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side · A deal-team member is an entry on the request with the part they play
**When** somebody adds a person to a request's deal team, **the system shall** add an entry to the request's own deal-team list naming that person, with the part they play and their side, and show them on the Deal Team tab. The PM's answer to q.legal-activity-change-deal-team-title-from-the-member-row was that the job title on their member row, copied in, is enough. Since dec.2026-11-02.no-member-records no member row is read and the app keeps no title of its own for a platform user, so today no title is sent, the side defaults to business, and nobody is asked; `f.2026-11-02-deal-team-title-has-no-source` in `prd-work/findings.md` records it.
- Status: decided; answered: q.legal-activity-change-deal-team-title-from-the-member-row.
- Example legal-activity.legal-intake-change-deal-team.x.raj-is-added: Given RQ-1052 is assigned to Priya, and Raj in sales has a user in the tenant. When Priya picks Raj from the Add a stakeholder list, and his title is Account Executive on the business side. Then one entry names Raj, Account Executive, business, added by Priya, now; one line says Priya added Raj to the deal team; adding Raj again is refused, and so is adding an id the tenant has no user for; read back: the reopened RQ-1052 shows Raj on its Deal Team tab as Account Executive, business.

#### legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own · A deal-team member takes part on the requester's side and owns nothing
**If** a person's only part in a request is its deal team, **then the system shall** give them the requester's side of the thread to read and post on, keep every internal note from them, and never make them the owner.
- Status: decided.
- Example legal-activity.legal-intake-change-deal-team.x.raj-reads-but-does-not-own: Given Raj is on RQ-1052's deal team and did not ask for it. When Raj opens RQ-1052. Then Raj reads and posts on the requester's side as freely as Roger, who asked; Raj is shown no internal note; Priya still owns RQ-1052.

#### legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it · Legal and the person the request is assigned to change the deal team; nobody else does
**When** a change to the deal team is called, **the system shall** carry it out only for somebody on the legal side or the person the request is assigned to, and **shall** refuse it for anybody else, writing nothing — a member of the deal team who is neither of those may not add or remove anybody, on their own row or another's.
- Status: decided.
- Example legal-activity.legal-intake-change-deal-team.x.a-stakeholder-may-not-change-the-team: Given RQ-1052 is assigned to Priya in legal, and Raj in sales is on its deal team and is neither legal nor the assignee. When Raj calls the change to take Meera off the deal team. Then the call is refused and nothing is written; the deal team still holds Meera; Priya, who the request is assigned to, and any legal member may make the same change.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps its thread and gains one line.
  - Rule [legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) · Only a known user is added, and only once (its words are above).
- **legal-request.l.assignee** (legal-request → n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page): **clear**. Taking the assignee off the deal team clears the request's assignee.
  - Rule [legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) · Taking the assignee off the deal team unassigns the request (its words are above).
- **legal-request.l.deal-team-member** (legal-request → unknown): **keep**. The user is not changed; only the request's entry for them is added or taken away.
  - Rule [legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) · Only a known user is added, and only once (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Team (kind.legal-activity-ev.team). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.thread](../part-4-requests/legal-activity/00-about.md): the activity line itself: this thing **is** the request's history, of a kind from kind.legal-activity-ev. Copies: legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions. Name readable after the target is deleted: yes: a line keeps the copy of the person it was written for — their own name and email address — and keeps a name inside the routing sentence, so all of them read back after the member row behind them is gone. People are copied into the line, not pointed at, so no change to a member row reaches them. Kept for: for ever: nothing sweeps a line away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked, and nothing masks or erases anything in one, under dec.2026-10-29.nothing-is-masked-access-is-the-protection. See legal-activity.r.a-thread-row-is-kept-whole-and-for-ever.
- A person's history row of type Team (kind.legal-activity-ev.team); see [kind.legal-activity-ev.team](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [q.legal-activity-update-field-half-done](../part-4-requests/legal-activity/legal-intake-update-field.md). Answered question: `Legal Intake | Update Field` writes the request's columns and then the thread lines, as two writes. If the lines fail after the columns are written, the change stands with nothing on the thread saying who made it or when, and a thread line is written once so it cannot be put right afterwards. What should happen?
- **changed-while-open**: n/a, settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open.
- **copy**: n/a, no automation copies a request or its deal team.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs.
- **outside**: [legal-activity.legal-intake-change-deal-team.x.raj-is-added-with-no-title](../part-4-requests/legal-activity/legal-intake-change-deal-team.md). Given RQ-1052 is assigned to Priya, and Raj in sales is a user of the app. When Priya picks Raj from the Add a stakeholder list on the request page. Then one entry names Raj, with no title, on the business side, added by Priya, now; one line says Priya added Raj to the deal team; adding Raj again is refused, and so is adding an id the tenant has no user for; read back: the reopened RQ-1052 shows Raj on its Deal Team tab, on the business side.
- **part-done**: [q.legal-activity-update-field-half-done](../part-4-requests/legal-activity/legal-intake-update-field.md). Answered question: `Legal Intake | Update Field` writes the request's columns and then the thread lines, as two writes. If the lines fail after the columns are written, the change stands with nothing on the thread saying who made it or when, and a thread line is written once so it cannot be put right afterwards. What should happen?
- **same-time**: [q.legal-activity-change-deal-team-same-time](../part-4-requests/legal-activity/legal-intake-change-deal-team.md). Answered question: The run reads the deal team, adds or takes off one entry, and writes the whole list back. Two people changing one deal team at the same moment can each write a list that leaves out the other's change. What should happen?
- **time**: n/a, the change is written at once.
- **who-may**: [legal-activity.legal-intake-change-deal-team.r.only-legal-and-the-assignee-may-change-it](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) · Legal and the person the request is assigned to change the deal team; nobody else does (decided).

## 8. Where the screen says something else

- screen.request-page.remove-stakeholder shows: Remove, inside the ⋯ (More for <name>). What really happens: on a deal-team row the person's entry is taken off, and if they had the request it is unassigned too, which the item does not say. On the row of the person who has the request the same item unassigns them through legal-activity.legal-intake-update-field instead, for a legal admin only; anyone else sees it greyed with the tooltip Only a legal admin can assign a request. On the row of the person who asked it is shown and cannot be picked (rule [legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns](../part-4-requests/legal-activity/legal-intake-change-deal-team.md)).

## 9. Rules on other pages that decide part of this

- [legal-activity.r.a-thread-row-is-kept-whole-and-for-ever](../part-4-requests/legal-activity/00-about.md) · A thread line is kept whole and for ever: nothing is masked, swept or erased (decided).

## 10. Open questions on the way

- [q.legal-activity-change-deal-team-who-may](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) (one-way door, answered): `Legal Intake | Change Deal Team` checks nothing about who is calling: it has no role test (Update Field has one for status, due date and assignee, and Add Note has none since its version 5), so anybody who can call it can add or remove anybody on any request. Who may change a request's deal team? If no answer: wait.
- [q.legal-activity-change-deal-team-same-time](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) (two-way door, answered): The run reads the deal team, adds or takes off one entry, and writes the whole list back. Two people changing one deal team at the same moment can each write a list that leaves out the other's change. What should happen? If no answer: the second run reads the list again just before it writes and adds or removes its one entry there.
- [q.legal-activity-change-deal-team-title-from-the-member-row](../part-4-requests/legal-activity/legal-intake-change-deal-team.md) (two-way door, answered): The PM chose that a deal-team entry carries the part the person plays (pm:answers.md "carrying the part they play"). Since PR #48 the Deal Team tab adds a person in one click and copies the title and side from their own member row, so the part recorded is their job title, which is not always the part they play on this deal. Is the member's title enough? If no answer: copy the member's title and side, and let the adder change them on the row afterwards.
- [q.legal-activity-update-field-half-done](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, answered): `Legal Intake | Update Field` writes the request's columns and then the thread lines, as two writes. If the lines fail after the columns are written, the change stands with nothing on the thread saying who made it or when, and a thread line is written once so it cannot be put right afterwards. What should happen? If no answer: the field change stands and the line is written again until it lands, so the thread catches up.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaced the whole follower list rather than adding to it (the Follow button, since taken out by LB-90, sent the list it had read with one id toggled), so one person's follow silently unfollowed everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

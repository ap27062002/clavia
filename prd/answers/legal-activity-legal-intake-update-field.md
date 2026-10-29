---
id: book.answer-legal-activity-legal-intake-update-field
kind: generated
title: What happens when someone does this: Change one field of a request, and say so on its thread
status: generated
---

# What happens when: Change one field of a request, and say so on its thread

Action `legal-activity.legal-intake-update-field`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/legal-intake-update-field.md](../part-4-requests/legal-activity/legal-intake-update-field.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "one legal member's full name, or their member key when the row carries no name" on Intake list (the assignee menu, one item per member on the legal side, the one who has it already greyed out, and an Unassign item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in, where the menu used to offer re-routing and no person list, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. There is no (You) mark and no search box; the picker does not search, so the walkthrough's searching picker is still a target of its own on the action page); "Follow" on Intake list (target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today, Open and Mark as Completed, and neither follows. **What is built is on the request page, not here**: LB-90 put the button at screen.request-page.follow, so following can be turned on and off, but only with the request open. The PM settled on 2026-10-29 that a follower is a list held on the request and not a person row of its own, replacing dec.2026-10-28.follower-is-a-person-row); "Mark as Completed" on Intake list (the row menu, while the request is not done); "Reopen" on Intake list (**gone from the code, and gone on purpose.** The PM answered q.obj-lb-request-reopen-a-done-request on 2026-10-28 with Done is the end, and LB-100 took the item off the menu; a closed row's menu now offers Open and nothing else, and the code says so where the item used to sit. It came off a **cancelled** request too, not only a done one, because the one test the item hung on is false for both — so the control that was offering to reopen a cancelled request has gone with it. There is nothing to press and nothing is called; the action id stays in this row because the row is now the record of an item that was); "New, In progress, Waiting or Done" on Intake list (the status menu, which the list and the request page share); "one legal member's full name, or their member key when the row carries no name" on Request page (the same assignee menu, reached from screen.request-page.assignee-button. **This has code now and is no longer a target**, on the same LB-72 change as screen.intake-list.assignee-option, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. Picking a person calls `Legal Intake | Update Field` on the `assignee` field, which is the write the named action page describes being done by a retired automation); "Follow, and Following once it is on" on Request page (the header, beside screen.request-page.assignee-button, which is deliberate: the two answer neighbouring questions, who owns this and who is watching it. Pressing it adds the signed-in person to the request's list of followers, or takes them off it. **It is not rendered at all** for somebody whose member row carries no platform user id, because there would be nothing to write and nothing the Following view could match — a button that could only refuse is worse than none); "Mark as Completed" on Request page (target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds four items today and this is not one of them, so the only way to this move from the request page is the status menu. It is a shortcut to a move the app already makes, not a new one); "Remove, inside a ⋯ menu (More for <name>)" on Request page (a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake | Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option. On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why); "Cancelled" on Request page (target, no code yet, and a decided one: the PM answered on 2026-10-28 that the value is to be added. A fifth option inside screen.intake-list.status-option, the shared status menu, under dec.2026-10-28.prototype-is-the-target. The record declares four values only, so this needs a new stored value and not just a control. **The option is offered from New, In progress and Waiting only, and never on a request that is Done**, so the menu shows four options on a Done request and five on every other); the Comparison kind on Legal document kinds; the Document kind on Legal document kinds; the Clavia, end to end kind on Who handles a legal request; the Clavia first, then a lawyer kind on Who handles a legal request; the A lawyer kind on Who handles a legal request; the Ours kind on Whose paper a legal request is on; the Theirs kind on Whose paper a legal request is on; the Advice kind on Legal request paths; the Draft kind on Legal request paths; the Notice kind on Legal request paths; the Review kind on Legal request paths; the Sign kind on Legal request paths; the Chat kind on Where a legal request arrived from; the Form kind on Where a legal request arrived from; the Gmail kind on Where a legal request arrived from; the Jira kind on Where a legal request arrived from; the Manual kind on Where a legal request arrived from; the Outlook kind on Where a legal request arrived from; the Salesforce kind on Where a legal request arrived from; the ServiceNow kind on Where a legal request arrived from; the Slack kind on Where a legal request arrived from; the Teams kind on Where a legal request arrived from; the Advice kind on Legal request types; the Contract review kind on Legal request types; the Drafting kind on Legal request types; the NDA kind on Legal request types; the Privacy kind on Legal request types; the Signature kind on Legal request types; the Termination kind on Legal request types; the Counterparty kind on Who a legal request waits on; the Legal kind on Who a legal request waits on; the Requester kind on Who a legal request waits on; the Addendum kind on Legal template kinds; the Agreement kind on Legal template kinds; the Letter kind on Legal template kinds; the Order form kind on Legal template kinds.
- **Where the code starts it:** `screen.intake-list.status-option`, `screen.intake-list.row-mark-completed`, `screen.intake-list.assignee-option`, `screen.request-page.assignee-option`, `screen.request-page.follow`, `screen.request-page.remove-stakeholder`.
- **Its own rules:** 17 (10 decided, 7 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 3 rows.
- **At a glance:** legal-activity.l.request → keep; legal-request.l.assignee → keep; legal-request.l.followers → keep; people in legal-request.s.waiting-on-counterparty → unknown; people in legal-request.s.waiting-on-legal → unknown; people in legal-request.s.waiting-on-requester → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Intake | Update Field` changes one named field of a request and writes a line on its thread saying what changed. The Intake screens call it for the status menu, Mark as Completed, the assignee menu and Follow. It took over from the retired status-move, assign and follow pages (chg.2026-10-29.intake-moves-to-legal-objects), and the PM's decided rules from them follow below with new ids.

Twenty field names are accepted. A status and a stage keep each other in step, and the `removed` flag is the code's soft delete, which the PM has called a gap (see legal-request.delete).

(from [part-4-requests/legal-activity/legal-intake-update-field.md](../part-4-requests/legal-activity/legal-intake-update-field.md))

## 2. Rules it follows

#### legal-activity.legal-intake-update-field.r.only-a-member-may-change · Only a member of the team, and a requester only on their own request, may change a field
**If** the signed-in person has no member row, or is a requester who did not submit the request, or holds any role but admin, lawyer or requester, **then the system shall** refuse and write nothing.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request: Given Mia's member row says requester, and RQ-1052 was submitted by Roger. When Mia changes RQ-1052's due date. Then the run refuses, saying she is a requester and did not submit it; nothing is written, and no line is added.

#### legal-activity.legal-intake-update-field.r.one-named-field-and-a-line · One call changes one named field and writes the line that says so
**When** a field is changed, **the system shall** change only that one field, refuse a field name it does not know, write a thread line naming the change, and move the request's last activity time to now; **if** the change is refused, **then it shall** write nothing. The main document and the obligations are the two fields it changes without a line.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.urgent-is-marked: Given Priya is a lawyer and RQ-1052 is not urgent. When Priya marks it urgent. Then urgent is stored as true and nothing else changes; one line says she marked it urgent, and the last activity time moves to now.

#### legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step · A status sets its stage, and a stage sets its status
**When** the status is changed, **the system shall** move the stage to the rung of the request's path that the status stands for, where the path has one, set the wait to the person who asked on Waiting and clear that wait on leaving it; **when** the stage is changed, **it shall** accept any rung of the path and set the status that rung stands for.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.waiting-names-the-requester: Given RQ-1052 is at Drafting on the draft path. When Priya picks Waiting from the status menu. Then the status is Waiting, and the wait is set to the person who asked; the stage stays where it was, because the draft path has no Waiting rung; one line says she moved it to Waiting.

#### legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused · Done with unsigned documents is refused unless forced
**If** a request on any path but advice is moved to done while fewer of its documents are signed than are out to be signed, **then the system shall** refuse unless the caller passes force.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.done-with-one-unsigned: Given RQ-1052 is on the draft path with two documents out to be signed and one signed. When Priya marks it completed. Then the run refuses, naming the unsigned documents; the same call with force marks it done.

#### legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name · A request is given to a user, to a name, or to nobody
**When** the assignee is changed, **the system shall** store the user id and their name, or a name alone for a legal-team member the tenant has no user for, or clear both when nobody is given, and **shall** stop Clavia working the request alone once a person has it.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.given-to-a-name: Given Ana is on the legal team in Settings and has no user in the tenant yet; RQ-1052 was handed to Clavia end to end. When Priya gives RQ-1052 to Ana. Then the assignee is cleared and the assignee name says Ana; Clavia no longer works it alone; one line says Priya assigned it to Ana.

#### legal-activity.legal-intake-update-field.r.followers-is-the-whole-list · The follower list is replaced whole
**When** the followers are changed, **the system shall** store the list it is given in place of the one stored, so the screen sends the whole list with one person added or taken away.
- Status: today; open: q.obj-lb-request-another-writer-changes-it-while-open.
- Example legal-activity.legal-intake-update-field.x.follow-adds-tom: Given RQ-1052 is followed by Priya. When Tom presses Follow on RQ-1052. Then the follower list is stored as Priya and Tom; RQ-1052 shows in Tom's Following view and in Priya's, and in nobody else's; had another person followed it after Tom's page loaded, the whole list Tom's screen sent would have left them off.

#### legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps · The deleted flag hides a request and keeps it
**When** `removed` is set, **the system shall** keep the request and its thread and stop showing it on the list, and **when** it is cleared, show it again; it refuses to set a flag already set and to clear one already clear. No screen sends it, and the PM answered that this flag is not what Delete means (legal-request.delete).
- Status: today.
- Example legal-activity.legal-intake-update-field.x.the-flag-is-set: Given RQ-1052 is on the list. When a caller sets removed on RQ-1052. Then the list stops showing RQ-1052, and the request and its thread are still stored; a second call setting removed is refused as already deleted.

#### legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work · Clavia moves the status itself when it begins work
**When** Clavia begins work on a request a routing rule handed it, **the system shall** move its status out of New itself, to the status the screens show as In progress, with nobody clicking anything. The screens show Drafting, Negotiation and Out for signature as In progress, and send In progress as Drafting. No code moves the status for Clavia today.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.clavia-moves-it: Given RQ-1052 is New, and a routing rule handed it to Clavia end to end. When Clavia starts drafting it. Then RQ-1052 is no longer New, and the screens show it as In progress; nobody pressed anything.

#### legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand · On a request a lawyer handles, the assignee moves the status
**While** a lawyer, not Clavia, is set to handle a request, **the system shall** leave the status alone until the person it is given to changes it from the status menu.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.priya-moves-it: Given RQ-1070 is New, handled by a lawyer, and given to Priya. When Priya picks In progress from the status menu. Then RQ-1070 is stored as Drafting and shown as In progress; until she did, it read New, which was true.

#### legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it · A move whose starting status changed meanwhile is refused
**When** two people change one request's status at once, **the system shall** check the stored status again just before writing, and **if** it no longer matches what the mover saw, **then it shall** refuse and store nothing. Today the run reads the request once and writes over whatever is there.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.second-mover-refused: Given RQ-1052 is Drafting, and Tom and Priya both open its status menu. When Tom marks it done and Priya, a moment later, picks Waiting. Then Tom's move is written; Priya's run finds the status moved under it and refuses.

#### legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time · A stage moves one rung at a time, and the last rung is final
**When** somebody moves a stage, **the system shall** allow one step forward or one step back along the path, and nothing at all from its last rung. Today the run accepts any rung of the path.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.two-rungs-refused: Given RQ-1052 is at Negotiation on the draft path. When a caller asks for Intake, and then for Signing, and then from Signed for Negotiation. Then Intake is refused, because it is two rungs back; Signing is accepted; nothing moves a request off Signed.

#### legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first · Moving a request backwards warns first
**When** a change would send a request back, to an earlier stage or an earlier status, **the system shall** first tell the person so and let them call it off, storing nothing until they go on.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.a-step-back-warned: Given RQ-1052 is at Negotiation. When Tom moves it back to Drafting. Then he is warned that he is moving it back, and can stop; nothing is written until he goes on.

#### legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status · A side to wait on needs the Waiting status
**If** a change names a side to wait on while the request is not Waiting and the same change does not make it Waiting, **then the system shall** refuse and store nothing. Today `waitingOn` can be set on its own at any status.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.a-side-on-a-new-request: Given RQ-1052 is New. When a caller sets the side to wait on to the requester, with no status. Then the change is refused and nothing is stored; Ana is never told legal waits on her for work nobody has started.

#### legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries · Leaving Waiting writes two lines
**When** a request leaves Waiting, **the system shall** write two thread lines: the status it moved to, and who is no longer being waited on. Today the run writes the first line only.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting: Given RQ-1052 is Waiting on legal. When Tom moves it to Drafting. Then one line says it moved to Drafting; a second line says legal is no longer being waited on.

#### legal-activity.legal-intake-update-field.r.done-is-the-end · Done is the end
**If** a request is done, **then the system shall** refuse any move to another status, and no screen shall offer Reopen. Today the run moves a done request to any status it is given.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.done-stays-done: Given RQ-1052 is done. When anybody asks for any other status on it. Then the move is refused and nothing is written.

#### legal-activity.legal-intake-update-field.r.cancelled-from-open-only · A request may be cancelled while it is open, and never once done
**When** somebody cancels a request that is not done, **the system shall** store cancelled, and **if** the request is done, **then it shall** refuse. The store has the value now; today the run stores it from any status, done included.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.cancel-a-new-request: Given RQ-1052 is New and the business dropped the ask; RQ-1040 is done. When a lawyer cancels both. Then RQ-1052 is stored as cancelled; RQ-1040 is refused and stays done.

#### legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list · Following puts the person on the request's own list
**When** somebody follows a request, **the system shall** add their platform user id to the request's list of followers, so the request shows in their Following view and nobody else's, and **when** they stop, take it off again.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.follow-adds-tom: Given RQ-1052 is followed by Priya. When Tom presses Follow on RQ-1052. Then the follower list is stored as Priya and Tom; RQ-1052 shows in Tom's Following view and in Priya's, and in nobody else's; had another person followed it after Tom's page loaded, the whole list Tom's screen sent would have left them off.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps every line already on its thread and gains the line for this change.
  - Rule [legal-activity.legal-intake-update-field.r.one-named-field-and-a-line](../part-4-requests/legal-activity/legal-intake-update-field.md) · One call changes one named field and writes the line that says so (its words are above).
- **legal-request.l.assignee** (legal-request → n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page): **keep**. The user given the request is not changed; only the request's pointer at them is.
  - Rule [legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name](../part-4-requests/legal-activity/legal-intake-update-field.md) · A request is given to a user, to a name, or to nobody (its words are above).
- **legal-request.l.followers** (legal-request → n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page): **keep**. The users on the list are not changed; only the list is.
  - Rule [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list](../part-4-requests/legal-activity/legal-intake-update-field.md) · The follower list is replaced whole (its words are above).

## 4. People part way through

- **Waiting on the other side on legal-request** (`legal-request.s.waiting-on-counterparty`): **unknown**. The same: a wait on the other side outlives the Waiting status.
  - Not decided: [q.legal-activity-update-field-other-waits](../part-4-requests/legal-activity/legal-intake-update-field.md). Open question: When a request leaves Waiting, `Legal Intake | Update Field` clears the side it waits on only when that side is the person who asked. A wait on legal or on the other side stays stored after the status has moved on. Should leaving Waiting clear any side?
- **Waiting on legal on legal-request** (`legal-request.s.waiting-on-legal`): **unknown**. A wait on legal is not cleared when the status leaves Waiting, because only a wait on the person who asked is; what the PM asked for is two lines on leaving, which says nothing of the stored side.
  - Not decided: [q.legal-activity-update-field-other-waits](../part-4-requests/legal-activity/legal-intake-update-field.md). Open question: When a request leaves Waiting, `Legal Intake | Update Field` clears the side it waits on only when that side is the person who asked. A wait on legal or on the other side stays stored after the status has moved on. Should leaving Waiting clear any side?
- **Waiting on the person who asked on legal-request** (`legal-request.s.waiting-on-requester`): **clear**. The person who asked is put into the wait when the status becomes Waiting, and taken out of it when the status leaves Waiting.
  - Rule [legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step](../part-4-requests/legal-activity/legal-intake-update-field.md) · A status sets its stage, and a stage sets its status (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Comparison (kind.legal-document-kind.comparison): the Comparison kind on Legal document kinds. Home: [kind.legal-document-kind.comparison](../part-4-requests/kinds-legal-document-kind.md).
- Document (kind.legal-document-kind.document): the Document kind on Legal document kinds. Home: [kind.legal-document-kind.document](../part-4-requests/kinds-legal-document-kind.md).
- Clavia, end to end (kind.legal-request-handling.ai): the Clavia, end to end kind on Who handles a legal request. Home: [kind.legal-request-handling.ai](../part-4-requests/kinds-legal-request-handling.md).
- Clavia first, then a lawyer (kind.legal-request-handling.ai-then-lawyer): the Clavia first, then a lawyer kind on Who handles a legal request. Home: [kind.legal-request-handling.ai-then-lawyer](../part-4-requests/kinds-legal-request-handling.md).
- A lawyer (kind.legal-request-handling.lawyer): the A lawyer kind on Who handles a legal request. Home: [kind.legal-request-handling.lawyer](../part-4-requests/kinds-legal-request-handling.md).
- Ours (kind.legal-request-paper.ours): the Ours kind on Whose paper a legal request is on. Home: [kind.legal-request-paper.ours](../part-4-requests/kinds-legal-request-paper.md).
- Theirs (kind.legal-request-paper.theirs): the Theirs kind on Whose paper a legal request is on. Home: [kind.legal-request-paper.theirs](../part-4-requests/kinds-legal-request-paper.md).
- Advice (kind.legal-request-pipe.advice): the Advice kind on Legal request paths. Home: [kind.legal-request-pipe.advice](../part-4-requests/kinds-legal-request-pipe.md).
- Draft (kind.legal-request-pipe.draft): the Draft kind on Legal request paths. Home: [kind.legal-request-pipe.draft](../part-4-requests/kinds-legal-request-pipe.md).
- Notice (kind.legal-request-pipe.notice): the Notice kind on Legal request paths. Home: [kind.legal-request-pipe.notice](../part-4-requests/kinds-legal-request-pipe.md).
- Review (kind.legal-request-pipe.review): the Review kind on Legal request paths. Home: [kind.legal-request-pipe.review](../part-4-requests/kinds-legal-request-pipe.md).
- Sign (kind.legal-request-pipe.sign): the Sign kind on Legal request paths. Home: [kind.legal-request-pipe.sign](../part-4-requests/kinds-legal-request-pipe.md).
- Chat (kind.legal-request-source.chat): the Chat kind on Where a legal request arrived from. Home: [kind.legal-request-source.chat](../part-4-requests/kinds-legal-request-source.md).
- Form (kind.legal-request-source.form): the Form kind on Where a legal request arrived from. Home: [kind.legal-request-source.form](../part-4-requests/kinds-legal-request-source.md).
- Gmail (kind.legal-request-source.gmail): the Gmail kind on Where a legal request arrived from. Home: [kind.legal-request-source.gmail](../part-4-requests/kinds-legal-request-source.md).
- Jira (kind.legal-request-source.jira): the Jira kind on Where a legal request arrived from. Home: [kind.legal-request-source.jira](../part-4-requests/kinds-legal-request-source.md).
- Manual (kind.legal-request-source.manual): the Manual kind on Where a legal request arrived from. Home: [kind.legal-request-source.manual](../part-4-requests/kinds-legal-request-source.md).
- Outlook (kind.legal-request-source.outlook): the Outlook kind on Where a legal request arrived from. Home: [kind.legal-request-source.outlook](../part-4-requests/kinds-legal-request-source.md).
- Salesforce (kind.legal-request-source.salesforce): the Salesforce kind on Where a legal request arrived from. Home: [kind.legal-request-source.salesforce](../part-4-requests/kinds-legal-request-source.md).
- ServiceNow (kind.legal-request-source.servicenow): the ServiceNow kind on Where a legal request arrived from. Home: [kind.legal-request-source.servicenow](../part-4-requests/kinds-legal-request-source.md).
- Slack (kind.legal-request-source.slack): the Slack kind on Where a legal request arrived from. Home: [kind.legal-request-source.slack](../part-4-requests/kinds-legal-request-source.md).
- Teams (kind.legal-request-source.teams): the Teams kind on Where a legal request arrived from. Home: [kind.legal-request-source.teams](../part-4-requests/kinds-legal-request-source.md).
- Advice (kind.legal-request-type.advice): the Advice kind on Legal request types. Home: [kind.legal-request-type.advice](../part-4-requests/kinds-legal-request-type.md).
- Contract review (kind.legal-request-type.contract-review): the Contract review kind on Legal request types. Home: [kind.legal-request-type.contract-review](../part-4-requests/kinds-legal-request-type.md).
- Drafting (kind.legal-request-type.drafting): the Drafting kind on Legal request types. Home: [kind.legal-request-type.drafting](../part-4-requests/kinds-legal-request-type.md).
- NDA (kind.legal-request-type.nda): the NDA kind on Legal request types. Home: [kind.legal-request-type.nda](../part-4-requests/kinds-legal-request-type.md).
- Privacy (kind.legal-request-type.privacy): the Privacy kind on Legal request types. Home: [kind.legal-request-type.privacy](../part-4-requests/kinds-legal-request-type.md).
- Signature (kind.legal-request-type.signature): the Signature kind on Legal request types. Home: [kind.legal-request-type.signature](../part-4-requests/kinds-legal-request-type.md).
- Termination (kind.legal-request-type.termination): the Termination kind on Legal request types. Home: [kind.legal-request-type.termination](../part-4-requests/kinds-legal-request-type.md).
- Counterparty (kind.legal-request-waiting-on.counterparty): the Counterparty kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.counterparty](../part-4-requests/kinds-legal-request-waiting-on.md).
- Legal (kind.legal-request-waiting-on.legal): the Legal kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.legal](../part-4-requests/kinds-legal-request-waiting-on.md).
- Requester (kind.legal-request-waiting-on.requester): the Requester kind on Who a legal request waits on. Home: [kind.legal-request-waiting-on.requester](../part-4-requests/kinds-legal-request-waiting-on.md).
- Addendum (kind.legal-template-kind.addendum): the Addendum kind on Legal template kinds. Home: [kind.legal-template-kind.addendum](../part-3-templates/kinds-legal-template-kind.md).
- Agreement (kind.legal-template-kind.agreement): the Agreement kind on Legal template kinds. Home: [kind.legal-template-kind.agreement](../part-3-templates/kinds-legal-template-kind.md).
- Letter (kind.legal-template-kind.letter): the Letter kind on Legal template kinds. Home: [kind.legal-template-kind.letter](../part-3-templates/kinds-legal-template-kind.md).
- Order form (kind.legal-template-kind.order-form): the Order form kind on Legal template kinds. Home: [kind.legal-template-kind.order-form](../part-3-templates/kinds-legal-template-kind.md).

History types it writes, and the triggers that listen to them:

- Field changed (kind.legal-activity-ev.field). Triggers that listen: none.
- Status (kind.legal-activity-ev.status). Triggers that listen: none.
- Assigned (kind.legal-activity-ev.assign). Triggers that listen: none.
- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.itself](../part-4-requests/legal-activity/00-about.md): the line itself: this thing is the request's history. Copies: legal-activity.f.who · legal-activity.f.what · legal-activity.f.to · legal-activity.f.msg · legal-activity.f.rule · legal-activity.f.mentions · dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Name readable after the target is deleted: yes, for ever: the line keeps the person map, the sentence and the words it was written with. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a member's name stays and only free text is masked once the request is done. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- [legal-request.history.thread](../part-4-requests/legal-request/00-about.md): one or more legal-activity rows per write, of a kind from kind.legal-activity-ev. Submitting copies the person who asked in as who acted; a field change puts the new value into the words of the line. Copies: legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title · legal-request.f.counterparty-name · legal-request.f.deal-name · dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Name readable after the target is deleted: yes, for ever: the thread row keeps the person map and the words it copied, and under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a name stays and only free text is masked once the request is done. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Field changed (kind.legal-activity-ev.field); see [kind.legal-activity-ev.field](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Status (kind.legal-activity-ev.status); see [kind.legal-activity-ev.status](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Assigned (kind.legal-activity-ev.assign); see [kind.legal-activity-ev.assign](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **changed-while-open**: [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md). Open question: A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:206 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:159 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it?
- **copy**: n/a, no automation copies a request, so no change is copied either.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
- **outside**: [legal-activity.legal-intake-update-field.x.waiting-names-the-requester](../part-4-requests/legal-activity/legal-intake-update-field.md). Given RQ-1052 is at Drafting on the draft path. When Priya picks Waiting from the status menu. Then the status is Waiting, and the wait is set to the person who asked; the stage stays where it was, because the draft path has no Waiting rung; one line says she moved it to Waiting.
- **part-done**: [q.legal-activity-update-field-half-done](../part-4-requests/legal-activity/legal-intake-update-field.md). Open question: `Legal Intake | Update Field` and `Legal Intake | Change Deal Team` each write the request and then the thread line, as two writes. If the line fails after the field is written, the change stands with nothing on the thread saying so. What should happen?
- **same-time**: [legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it](../part-4-requests/legal-activity/legal-intake-update-field.md) · A move whose starting status changed meanwhile is refused (decided).
- **time**: [legal-activity.legal-intake-update-field.x.done-stays-done](../part-4-requests/legal-activity/legal-intake-update-field.md). Given RQ-1052 is done. When anybody asks for any other status on it. Then the move is refused and nothing is written.
- **who-may**: [legal-activity.legal-intake-update-field.r.only-a-member-may-change](../part-4-requests/legal-activity/legal-intake-update-field.md) · Only a member of the team, and a requester only on their own request, may change a field (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-activity-update-field-half-done](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, open): `Legal Intake | Update Field` and `Legal Intake | Change Deal Team` each write the request and then the thread line, as two writes. If the line fails after the field is written, the change stands with nothing on the thread saying so. What should happen? If no answer: the field change stands and the line is written again until it lands, so the thread catches up.
- [q.legal-activity-update-field-other-waits](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, open): When a request leaves Waiting, `Legal Intake | Update Field` clears the side it waits on only when that side is the person who asked. A wait on legal or on the other side stays stored after the status has moved on. Should leaving Waiting clear any side? If no answer: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:206 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:159 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

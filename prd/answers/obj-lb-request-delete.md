---
id: book.answer-obj-lb-request-delete
kind: generated
title: What happens when someone does this: Delete a request
status: generated
---

# What happens when: Delete a request

Action `obj-lb-request.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/delete.md](../part-4-requests/obj-lb-request/delete.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Delete" on Intake list (target, no code yet: inside screen.intake-list.row-more, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today and neither deletes. `Legal Intake | Update Field` takes a `removed` field, a soft delete with an Undo, but the PM answered on 2026-10-29 that the decision stands and the code is the one in the wrong, so Delete still means a permanent delete here and this row is not re-described as a soft one); "Delete Request" on Request page (target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and neither deletes. The soft-delete field the new automation takes does not make this a soft delete: the PM kept the permanent delete on 2026-10-29 and called the code the gap).
- **Where the code starts it:** `screen.intake-list.row-delete`, `screen.request-page.more-delete`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request-activity.l.request → cascade; obj-lb-request-activity.l.request → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A target. The walkthrough offered Delete on a list row and Delete Request on the request menu. Nothing in the live app deletes, archives or cancels a request: the row menu holds Open and one status item, the request menu holds four items and none of them is a delete, and no automation removes a request row.

dec.2026-10-28.delete-is-a-hard-delete settles what Delete does: everything under the request goes for good
in the same run, a contract opened from it blocks the delete instead of being cascaded into, and the number
stays reserved. The PM took that option over a restricted and a soft delete, and asked for the clash with
retention to be on the record; the decision page states it in full and duty.intake-keep-request names it from
the other side. Read that page before changing any rule below.

**This action is now the only erasure in the book.** dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled on 2026-10-29 that a request and its
activity thread are kept for ever and that nothing sweeps either away, so retention removes nothing, ever.
Pressing Delete is therefore the single route by which a request, its thread, its documents and their
versions leave the store at all. What looked like a tension when the delete was decided — a person deleting
early against a period expiring later — is not one: there is no period to beat, and this action stands in for
the whole of it. One thing it still does not reach is a member's name on a thread row of some other request,
which q.obj-lb-request-member-name-erasure asks about.

Three stored records declare a key pointing at a request: its activity thread, its documents, and a contract opened from it. A document carries its own versions under it, and the create automation writes one document row with a first version for every attachment, so a real request owns rows in all of them. The ripple table below answers the activity thread, whose link row exists in this book. It cannot answer the other two: `OBJ_lb_request_document` and `OBJ_lb_contract` have no thing page this run, so neither has a link row for a ripple row to point at. The rule obj-lb-request.delete.r.takes-the-documents-and-the-contract carries what must happen to them, and q.obj-lb-request-delete-is-really-a-delete is written so that answering it settles all four: the request, the thread, the documents and their versions, and the contract.

(from [part-4-requests/obj-lb-request/delete.md](../part-4-requests/obj-lb-request/delete.md))

## 2. Rules it follows

#### obj-lb-request.delete.r.takes-the-thread · Deleting a request takes its whole thread with it
**When** a request is deleted, **the system shall** delete every activity entry on it in the same run, so no entry is left pointing at a request that has gone.
- Status: decided.
- Example obj-lb-request.delete.x.thread-goes-too: Given RQ-1052 has nine activity entries, two of them replies the person who asked can read. When a legal admin deletes RQ-1052. Then RQ-1052 is gone from every view and from the list counts; all nine entries are gone with it; the person who asked opens their old link and is told the request is not there, rather than being shown somebody else's; what becomes of its documents and of any contract opened from it is obj-lb-request.delete.r.takes-the-documents-and-the-contract, not this rule.

#### obj-lb-request.delete.r.takes-the-documents-and-the-contract · A deleted request's documents, their versions and its contract go with it
**When** a request is deleted, **the system shall** delete every document row that points at it and every version under those documents, and shall refuse the delete while a contract opened from that request still exists, so nothing is left holding a key to a request that has gone.
- Status: decided.
- Example obj-lb-request.delete.x.documents-go-too: Given RQ-1060 carries two documents, with three versions between them, written when the ask was submitted; no contract has been opened from RQ-1060. When a legal admin deletes RQ-1060. Then both document rows are gone, and all three versions under them are gone; nothing is left holding the key RQ-1060; had a contract been opened from RQ-1060, the delete would have been refused instead, and the message would name that contract.

#### obj-lb-request.delete.r.only-an-admin-deletes · Only a legal admin may delete a request
**If** the caller is not a legal admin, **then the system shall** refuse the delete and write nothing, because a delete takes away work other people can see and cannot be undone by the person who asked for it; no code settles this today, and the actor resolver this would have to extend reports a role without ever treating an admin differently from a lawyer.
- Status: unknown; open: q.obj-lb-request-delete-who-may.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` has since been given the same test in its own words, under LB-84: it reads the request and the team, and refuses without writing when the signed-in person has no member row, or is a requester who did not submit the request. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.delete.x.a-lawyer-is-refused: Given Tom is a lawyer and owns RQ-1052; actor.link-guesser is signed in as a requester who did not submit RQ-1052. When either of them asks to delete RQ-1052. Then both are refused, and nothing is deleted; RQ-1052 and its thread are unchanged.

#### obj-lb-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** keep its number reserved and never hand it to another request; today's allocator takes the next number after the highest one still stored, so deleting the highest-numbered request would free its number for the next ask unless the delete reserves it.
- Status: decided.
- Example obj-lb-request.delete.x.number-not-handed-out-again: Given RQ-1060 is the highest number ever handed out, and it has been deleted; today's allocator reads only the numbers still stored, so the highest it would see is RQ-1059. When a new ask is submitted. Then the new request is RQ-1061, not RQ-1060, because the deleted number stays reserved; without that reservation the code as it stands would hand out RQ-1060 a second time; an old message naming RQ-1060 finds nothing, and never finds the new request.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request-activity.l.request** (obj-lb-request-activity → obj-lb-request): **cascade**. Every activity entry on the request is deleted in the same run, so none is left pointing at a request that has gone; dec.2026-10-28.delete-is-a-hard-delete settles that the run really removes them, at once.
  - Rule [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md) · Deleting a request takes its whole thread with it (its words are above).

### Things that point at this obj-lb-request, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **obj-lb-request-activity.l.request** (obj-lb-request-activity stores it at `request`): **cascade**. Home: [obj-lb-request-activity.l.request](../part-4-requests/obj-lb-request-activity/00-about.md).
  - Rule [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md) · Deleting a request takes its whole thread with it (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- obj-lb-request-activity.l.request: Assignment (kind.obj-lb-request-activity-kind.assign), Clavia (kind.obj-lb-request-activity-kind.clavia), Comment (kind.obj-lb-request-activity-kind.comment), Email (kind.obj-lb-request-activity-kind.email), Event (kind.obj-lb-request-activity-kind.event), Internal note (kind.obj-lb-request-activity-kind.note), Reply (kind.obj-lb-request-activity-kind.reply), Status (kind.obj-lb-request-activity-kind.status).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a request is never copied, so there is no copy to delete beside it.
- **input-while-busy**: n/a, no Delete control exists in the app yet, so there is nothing to press while a call runs; this page is ours: no-code-yet.
- **outside**: [obj-lb-request.delete.x.thread-goes-too](../part-4-requests/obj-lb-request/delete.md). Given RQ-1052 has nine activity entries, two of them replies the person who asked can read. When a legal admin deletes RQ-1052. Then RQ-1052 is gone from every view and from the list counts; all nine entries are gone with it; the person who asked opens their old link and is told the request is not there, rather than being shown somebody else's; what becomes of its documents and of any contract opened from it is obj-lb-request.delete.r.takes-the-documents-and-the-contract, not this rule.
- **same-time**: [obj-lb-request.delete.x.number-not-handed-out-again](../part-4-requests/obj-lb-request/delete.md). Given RQ-1060 is the highest number ever handed out, and it has been deleted; today's allocator reads only the numbers still stored, so the highest it would see is RQ-1059. When a new ask is submitted. Then the new request is RQ-1061, not RQ-1060, because the deleted number stays reserved; without that reservation the code as it stands would hand out RQ-1060 a second time; an old message naming RQ-1060 finds nothing, and never finds the new request.
- **time**: [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md) · Deleting a request takes its whole thread with it (decided).
- **who-may**: [obj-lb-request.delete.r.only-an-admin-deletes](../part-4-requests/obj-lb-request/delete.md) · Only a legal admin may delete a request (unknown; open: q.obj-lb-request-delete-who-may).

## 8. Where the screen says something else

- screen.intake-list.row-delete shows: Delete. What really happens: a target: the row menu holds Open and one status item today, and no delete; dec.2026-10-28.delete-is-a-hard-delete is what the item would have to do, and the PM confirmed on 2026-10-29 that it stands (rule [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md)).
- screen.request-page.more-delete shows: Delete Request. What really happens: a target: the request menu holds two items today — open the requester's view of it, and copy a link to it — and no delete; dec.2026-10-28.delete-is-a-hard-delete is what the item would have to do, and the PM confirmed on 2026-10-29 that it stands (rule [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md)).
- screen.request-page.more-delete shows: Delete Request. What really happens: a target: no such item exists on the screen, so no wording is settled, and whatever is written must say that the thread and the replies the person who asked can read go with it, which a bare Delete Request does not. The only delete in the code is a flag the list stops showing, which the same run can turn back off, so it warrants no warning and is not the permanent removal dec.2026-10-28.delete-is-a-hard-delete settles; the PM confirmed on 2026-10-29 that the decision stands and the code is the gap, which obj-lb-request.delete.r.takes-the-thread carries (rule [obj-lb-request.delete.r.takes-the-thread](../part-4-requests/obj-lb-request/delete.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-delete-code-soft-deletes](../part-4-requests/obj-lb-request/delete.md) (one-way door, answered): The code that landed after dec.2026-10-28.delete-is-a-hard-delete does not delete. The run that changes one field of a request takes a `removed` flag: true hides the request from every list, false puts it back, and the run refuses a second true with 'already deleted' and a false on a live request with 'not deleted'. Its own comment calls it a soft delete the list stops showing, with false as the toast's Undo. Nothing anywhere takes the row, its thread, its documents or their versions away, and no number is either freed or reserved, because the allocator is now a stored counter that only counts up. So which way does this go, now that there is code and it says the opposite of what was decided? If no answer: wait.
- [q.obj-lb-request-delete-is-really-a-delete](../part-4-requests/obj-lb-request/delete.md) (one-way door, answered): How far does Delete reach, and is it a delete at all? Four things are at stake and each option has to settle all of them: the request row; its activity thread, which holds the original message, the words the person who asked wrote and the replies they can read; its document rows and the versions under them, which the create automation writes one of per attachment; and a contract opened from it, which declares its own key to the request. The keeping period in q.intake-keep-years has not been set either, and the allocator hands out the next number after the highest one still stored, so a hard delete of the highest-numbered request frees its number unless the delete reserves it. Options 3 and 4 move the answer off a straight cascade, so whichever is chosen, obj-lb-request-activity.l.request's own end-of-life cell has to be rewritten in the same change as the ripple row here, or the two will disagree. If no answer: wait.
- [q.obj-lb-request-delete-who-may](../part-4-requests/obj-lb-request/delete.md) (two-way door, open): Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. If no answer: a legal admin only.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

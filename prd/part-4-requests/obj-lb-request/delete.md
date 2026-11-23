---
id: obj-lb-request.delete
kind: action
thing: obj-lb-request
verb: delete
title: Delete a request
who_may: [actor.legal-admin]
started_from: [screen.intake-list.row-delete, screen.request-page.more-delete]
started_by: []
ours: no-code-yet
touches: [obj-lb-request-activity.l.request]
writes_fields: []
writes_history: []
edits_kinds: []
status: removed
old_ids: []
---

# Delete a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-delete.md](../../answers/obj-lb-request-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Superseded: not what Intake does now.** Read that as a statement about who calls what, not about what is on disk: grep for `OBJ_lb_request` and you will find it, at the version every row here quotes. The delete target has moved to legal-request.delete. This copy, written against `OBJ_lb_request`, is kept and marked removed; its three decided rules are carried there with new ids, and that page, not this one, is where the delete is described as it now works.

When this page was written there was no delete anywhere in the app: the walkthrough offered Delete on a list row and Delete Request on the request menu, but the row menu held Open and one status item, the request menu held four items and none of them was a delete, and no automation removed a request row. That is no longer the state of the app — a hard delete now ships against the live record.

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

## 2. Rules

#### obj-lb-request.delete.r.takes-the-thread · Deleting a request takes its whole thread with it
**When** a request is deleted, **the system shall** delete every activity entry on it in the same run, so no entry is left pointing at a request that has gone.

```rule
id: obj-lb-request.delete.r.takes-the-thread
ears: event
uses: [obj-lb-request.f.request-key]
cases: []
states: []
status: removed
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [obj-lb-request.delete.x.thread-goes-too]
proofs: []
sources:
  - pm:answers.md "its thread, its documents and their versions away for good at once"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_2.json "OBJ_lb_request_activity"
```

#### obj-lb-request.delete.r.takes-the-documents-and-the-contract · A deleted request's documents, their versions and its contract go with it
**When** a request is deleted, **the system shall** delete every document row that points at it and every version under those documents, and shall refuse the delete while a contract opened from that request still exists, so nothing is left holding a key to a request that has gone.

```rule
id: obj-lb-request.delete.r.takes-the-documents-and-the-contract
ears: event
uses: [obj-lb-request.f.request-key]
cases: []
states: []
status: removed
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [obj-lb-request.delete.x.documents-go-too]
proofs: []
sources:
  - pm:answers.md "refuse the delete while a contract opened from it exists"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_document_2.json "ENTITY_ID:OBJ_lb_request"
  - be:entities/ENTITY_TYPE/OBJ_lb_document_version_2.json "ENTITY_ID:OBJ_lb_request_document"
  - be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json "ENTITY_ID:OBJ_lb_request"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "document_key: dk.toString()"
```

#### obj-lb-request.delete.r.only-an-admin-deletes · Only a legal admin may delete a request
**If** the caller is not a legal admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams, read per legal-request.r.a-person-is-one-team-and-one-role), **then the system shall** refuse the delete and write nothing, and **shall** show the Delete control to nobody but a legal admin, so no other hand can reach it: a delete is permanent, nothing it takes is recoverable, and this is the only hand in the product that can destroy a record. The shipped delete lets a lawyer through as well as an admin, so it does not yet meet this rule, and the actor resolver it would have to extend now reports only legal or requester, from the app's Legal role (dec.2026-11-02.no-member-records), with no admin among them. The rule as the PM settled it is carried to legal-request.delete, which is where that narrowing has to land.

```rule
id: obj-lb-request.delete.r.only-an-admin-deletes
ears: unwanted
uses: [obj-lb-request.c.may-touch]
cases: []
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [obj-lb-request.delete.x.a-lawyer-is-refused]
proofs: []
sources:
  - pm:answers.md "a legal admin only, and nobody else sees Delete at all"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
  - be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_6.json "String role = legal ? 'legal' : 'requester'"
```

#### obj-lb-request.delete.r.a-number-is-never-used-again · A deleted number is never handed out again
**When** a request has been deleted, **the system shall** keep its number reserved and never hand it to another request; today's allocator takes the next number after the highest one still stored, so deleting the highest-numbered request would free its number for the next ask unless the delete reserves it.

```rule
id: obj-lb-request.delete.r.a-number-is-never-used-again
ears: event
uses: [obj-lb-request.f.request-key]
cases: []
states: []
status: removed
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [obj-lb-request.delete.x.number-not-handed-out-again]
proofs: []
sources:
  - pm:answers.md "keep the number reserved so it is never handed out again"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "if (n > highest) { highest = n }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_4.json "request_key: ('RQ-' + (highest + 1L)).toString()"
```

## 3. Examples

```example
id: obj-lb-request.delete.x.thread-goes-too
rules: [obj-lb-request.delete.r.takes-the-thread]
case: outside
states: []
given:
  - RQ-1052 has nine activity entries, two of them replies the person who asked can read
when: a legal admin deletes RQ-1052
then:
  - RQ-1052 is gone from every view and from the list counts
  - all nine entries are gone with it
  - the person who asked opens their old link and is told the request is not there, rather than being shown somebody else's
  - what becomes of its documents and of any contract opened from it is obj-lb-request.delete.r.takes-the-documents-and-the-contract, not this rule
proof: none
```

```example
id: obj-lb-request.delete.x.documents-go-too
rules: [obj-lb-request.delete.r.takes-the-documents-and-the-contract]
case: outside
states: []
given:
  - RQ-1060 carries two documents, with three versions between them, written when the ask was submitted
  - no contract has been opened from RQ-1060
when: a legal admin deletes RQ-1060
then:
  - both document rows are gone, and all three versions under them are gone
  - nothing is left holding the key RQ-1060
  - had a contract been opened from RQ-1060, the delete would have been refused instead, and the message would name that contract
proof: none
```

```example
id: obj-lb-request.delete.x.a-lawyer-is-refused
rules: [obj-lb-request.delete.r.only-an-admin-deletes]
case: who-may
states: []
given:
  - Tom is a lawyer and owns RQ-1052
  - actor.link-guesser is signed in as a requester who did not submit RQ-1052
when: either of them asks to delete RQ-1052
then:
  - both are refused, and nothing is deleted
  - RQ-1052 and its thread are unchanged
proof: none
```

```example
id: obj-lb-request.delete.x.number-not-handed-out-again
rules: [obj-lb-request.delete.r.a-number-is-never-used-again]
case: same-time
states: []
given:
  - RQ-1060 is the highest number ever handed out, and it has been deleted
  - today's allocator reads only the numbers still stored, so the highest it would see is RQ-1059
when: a new ask is submitted
then:
  - the new request is RQ-1061, not RQ-1060, because the deleted number stays reserved
  - without that reservation the code as it stands would hand out RQ-1060 a second time
  - an old message naming RQ-1060 finds nothing, and never finds the new request
proof: none
```

## 4. Ripple
One row, for the one link into a request whose holder has a thing page in this book. The documents, their versions and a contract opened from the request are answered by obj-lb-request.delete.r.takes-the-documents-and-the-contract instead, because their holders have no link row here for a ripple row to name.

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.delete~obj-lb-request-activity.l.request | obj-lb-request-activity.l.request | cascade | every activity entry on the request is deleted in the same run, so none is left pointing at a request that has gone; dec.2026-10-28.delete-is-a-hard-delete settles that the run really removes them, at once | obj-lb-request.delete.r.takes-the-thread | decided | pm:request-2026-10-28.md "Copy Link, and Delete Request" |

## 5. People part way through
None: a delete takes the request away, so nobody is left part way through it. The two waits on the thing page go with the row.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.delete.k.same-time | same-time | obj-lb-request.delete.x.number-not-handed-out-again |
| obj-lb-request.delete.k.copy | copy | n/a: a request is never copied, so there is no copy to delete beside it |
| obj-lb-request.delete.k.outside | outside | obj-lb-request.delete.x.thread-goes-too |
| obj-lb-request.delete.k.who-may | who-may | obj-lb-request.delete.r.only-an-admin-deletes |
| obj-lb-request.delete.k.time | time | obj-lb-request.delete.r.takes-the-thread |
| obj-lb-request.delete.k.input-while-busy | input-while-busy | n/a: nothing ever called a delete against this record, so there was never anything to press while a call runs; this page is ours: no-code-yet. The shipped Delete and what it does while it runs belong to legal-request.delete |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.delete.t.row-item | screen.intake-list.row-delete | Delete | was a target when this page was written, and is a target no longer: both delete controls now ship and both run the hard delete against the live record, so what they say is settled on legal-request.delete and not here | obj-lb-request.delete.r.takes-the-thread | no |
| obj-lb-request.delete.t.menu-item | screen.request-page.more-delete | Delete Request | same: the item exists now, and the record it deletes is not this one | obj-lb-request.delete.r.takes-the-thread | no |
| obj-lb-request.delete.t.no-warning | screen.request-page.more-delete | Delete Request | the finding this row carried was that nothing warned anybody, because the only delete in the code was a flag the list stopped showing and the same run could turn it back off. Both halves have since gone: the flag is no longer what Delete does, and the shipped control asks first. Whether the words it asks with name the thread and the requester's replies is settled on legal-request.delete | obj-lb-request.delete.r.takes-the-thread | no |

## 8. Open questions

```question
id: q.obj-lb-request-delete-is-really-a-delete
blocks: [obj-lb-request.delete.r.takes-the-thread, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request.delete.r.a-number-is-never-used-again, obj-lb-request.delete~obj-lb-request-activity.l.request, obj-lb-request-activity.l.request, obj-lb-request.delete.k.time]
ask: How far does Delete reach, and is it a delete at all? Four things are at stake and each option has to settle all of them: the request row; its activity thread, which holds the original message, the words the person who asked wrote and the replies they can read; its document rows and the versions under them, which the create automation writes one of per attachment; and a contract opened from it, which declares its own key to the request. The keeping period in q.intake-keep-years has not been set either, and the allocator hands out the next number after the highest one still stored, so a hard delete of the highest-numbered request frees its number unless the delete reserves it. Options 3 and 4 move the answer off a straight cascade, so whichever is chosen, obj-lb-request-activity.l.request's own end-of-life cell has to be rewritten in the same change as the ripple row here, or the two will disagree.
options: [take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract opened from it exists, and keep the number reserved so it is never handed out again; take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract exists, and let the next ask reuse the freed number as the allocator would today; mark the request deleted and hide it, its thread, its documents and their versions everywhere, leave any contract standing and pointing at the hidden request, then take all of it away for good when the keeping period ends, keeping the number reserved; mark the request deleted and hide it and everything under it, never take any of it away so the record is always there to answer with, and keep the number reserved]
recommended: mark the request deleted and hide it, its thread, its documents and their versions everywhere, leave any contract standing and pointing at the hidden request, then take all of it away for good when the keeping period ends, keeping the number reserved
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract opened from it exists, and keep the number reserved so it is never handed out again (dec.2026-10-28.delete-is-a-hard-delete, pm:answers.md "away for good at once")
```

```question
id: q.obj-lb-request-delete-code-soft-deletes
blocks: [obj-lb-request.delete.r.takes-the-thread, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request.delete.r.a-number-is-never-used-again, obj-lb-request.delete.t.no-warning, obj-lb-request.delete.t.menu-item, obj-lb-request.delete.t.row-item]
ask: The code that landed after dec.2026-10-28.delete-is-a-hard-delete does not delete. The run that changes one field of a request takes a `removed` flag: true hides the request from every list, false puts it back, and the run refuses a second true with 'already deleted' and a false on a live request with 'not deleted'. Its own comment calls it a soft delete the list stops showing, with false as the toast's Undo. Nothing anywhere takes the row, its thread, its documents or their versions away, and no number is either freed or reserved, because the allocator is now a stored counter that only counts up. So which way does this go, now that there is code and it says the opposite of what was decided?
options: [the decision stands and the code is the gap, so Delete takes the request, its thread, its documents and their versions away for good, the Undo goes, and the soft-delete flag is not what Delete means; the soft delete replaces the decision, so Delete marks the request removed, every list stops showing it, an Undo puts it back and nothing is ever taken away, which sits more easily with dec.2026-10-29.kept-for-ever-and-only-free-text-masked than a hard delete did; keep both, with the flag behind the screen's Delete and a separate admin-only purge that is the hard delete, which is the only option needing two controls and two sets of words]
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: the decision stands and the code is the gap (dec.2026-10-28.delete-is-a-hard-delete, pm:answers.md "the decision stands and the code is wrong"). Delete takes the request, its thread, its documents and their versions away for good, so the Undo goes and the soft-delete flag is not what Delete means. That is a gap for the developers to close, not a change to the decision, so no rule on this page moves to match the code.
```

```question
id: q.obj-lb-request-delete-who-may
blocks: [obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.delete.k.who-may]
ask: Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it.
options: [a legal admin only; a legal admin, and the lawyer the request is assigned to; anybody who may touch the request, which includes the person who asked, for their own request only]
recommended: a legal admin only
default_if_no_answer: a legal admin only
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a legal admin only, and nobody else sees Delete at all (pm:answers.md "a legal admin only, and nobody else sees Delete at all")
```

# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 25
- One-way doors (cannot be undone): 1
- Two-way doors (can change later): 24
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

### Part 0: front

#### duty

1. What default keeping period does the product ship with for a request and its activity thread, and which rule does it cite for that number? How the period is held is already settled and is not what is being asked: on 2026-10-28 it was fixed as a setting each customer sets for itself, not a number written into the product. What is still open is the default a customer who sets nothing will get, which is what each option below offers. This question settles that period and nothing else; whether a person's name may sit in a thread row at all was settled the same day, by dec.2026-10-28.history-keeps-a-name-until-erasure. Two things now wait on the period and not one: the records duty waits on it, and so does the erasure of people's names, because that other decision keeps every name until the keeping period ends and then erases the names and the composed routing sentence. Until this period has a number, nothing erases anybody's name. Note also that Delete can end a record before the period runs, by the PM's express choice of the same day, which the tension above the open questions on this page sets out. (q.intake-keep-years)

   Options:
   - as long as the matter it belongs to, and then 6 years, under the customer's own records policy (recommended)
   - 6 years from the day the request is done, under the limitation period
   - 12 months from the day the request is done, with anything that must outlive it carried on the contract the request produced
   - forever, with the personal values masked once the request is done

   If you say nothing: we wait for your answer
   This decides: duty.intake-keep-request, obj-lb-request.keep.until-the-period-ends, obj-lb-request-activity.keep.with-request, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request-activity.history.timeline
   Who should answer: the PM, Apoorva Ankit, with whoever owns records in legal
   Answer line: `| q.intake-keep-years | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 4: requests

#### kind

2. A status row is written marked for the requester, and it carries the note the lawyer typed with the move in the same field a message uses. So the person who asked reads every status move and every word typed beside it. Was that meant? Since the PM's answer at `pm:answers.md:24 "say both, as two entries"`, a move that stops a request waiting writes two such rows rather than one, both marked for the requester, so whatever is decided here is decided twice over for that move. Each option moves rows on three pages, which is why they are all in the blocks list above: keeping the note off the row changes what obj-lb-request.history.status-moves says it copies and what obj-lb-request.lb-intake-change-status.r.writes-the-move writes; making a status row internal changes obj-lb-request-activity.f.portal's meaning, the condition obj-lb-request-activity.c.requester-may-see, and obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, which today says the flag comes from the kind and would then have a second writer that ignores the kind. (q.obj-lb-request-activity-status-rows-reach-the-requester)

   Options:
   - yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it (recommended)
   - yes for both: the note beside a status move is written for the requester to read, and the screen that takes it says so
   - no: a status row is internal like a comment, and the requester is told where things stand by the plain-language words on their own view instead
   - the person moving the status chooses, as the composer does for what they say

   If you say nothing: yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it
   This decides: kind.obj-lb-request-activity-kind.status; obj-lb-request.history.status-moves; An allowed move is written and logged; obj-lb-request-activity.f.portal; obj-lb-request-activity.c.requester-may-see; One flag decides who may read it (kind.obj-lb-request-activity-kind.status, obj-lb-request.history.status-moves, obj-lb-request.lb-intake-change-status.r.writes-the-move, obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see, obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-status-rows-reach-the-requester | <your name> | <yyyy-mm-dd> | <your answer> |`

3. Three of the nine kinds — version, email and clavia — are declared on the stored object and written by nothing saved. The timeline the walkthrough describes needs all three: the original email, each new document version, and the line for every step Clavia took. Do they stay in the list? (q.obj-lb-request-activity-three-unwritten-kinds)

   Options:
   - all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia (recommended)
   - version and email stay, and clavia is dropped, because Clavia's own steps are events like anybody else's
   - all three are dropped from the list until something writes them, and added back with the part that needs them

   If you say nothing: all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia
   This decides: kind.obj-lb-request-activity-kind.version, kind.obj-lb-request-activity-kind.email, kind.obj-lb-request-activity-kind.clavia
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-three-unwritten-kinds | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request

4. What do the values in split_ids point at? The field says they are request numbers of asks made from the same message, and nothing in the code reads or writes it, so the target is not shown anywhere. (q.intake-split-ids-target)

   Options:
   - other requests, by their request number, so the row is a link to this same thing (recommended)
   - a separate record for the one incoming message, with the requests hanging off it
   - nothing stored: a list of numbers kept for a person to read

   If you say nothing: other requests, by their request number, so the row is a link to this same thing
   This decides: obj-lb-request.l.split-from
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-split-ids-target | <your name> | <yyyy-mm-dd> | <your answer> |`

5. Are the thread and message ids inside thread_ref handles of an outside system only, or does this app keep a record of the incoming thread they could point at? (q.intake-thread-ref-target)

   Options:
   - outside handles only, so the pair is data and not a link into this app (recommended)
   - a stored record of the incoming message, held by the Channels part of Settings
   - both, with the outside handle kept beside a stored record

   If you say nothing: outside handles only, so the pair is data and not a link into this app
   This decides: obj-lb-request.l.thread, obj-lb-request.l.thread-message
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-thread-ref-target | <your name> | <yyyy-mm-dd> | <your answer> |`

6. The conversation is the way the walkthrough went through, and it stores nothing. Should the conversation call the create automation, and if so at which moment? (q.obj-lb-request-ai-path-reaches-the-automation)

   Options:
   - the conversation calls the create automation when the person submits, and the number it shows is the stored one (recommended)
   - the conversation keeps its draft in the browser and the person is handed to the form to submit it
   - the conversation stores a draft request on the server from the first answer, and submitting only moves it out of draft

   If you say nothing: the conversation calls the create automation when the person submits, and the number it shows is the stored one
   This decides: The conversation does not reach this automation; obj-lb-request.lb-intake-create-request.t.ai-submit (obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-ai-path-reaches-the-automation | <your name> | <yyyy-mm-dd> | <your answer> |`

7. The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one. (q.obj-lb-request-assign-beats-the-rules)

   Options:
   - a hand-picked owner is kept, and running the rules again leaves it alone unless somebody asks for it to be overwritten
   - the rules always win when they are run, and the hand-picked owner is overwritten
   - a hand-picked owner is kept and the rules may still change the handling and the due date (recommended)

   If you say nothing: a hand-picked owner is kept and the rules may still change the handling and the due date
   This decides: Picking a person points the request at them and logs it; The same picker takes a request off somebody; obj-lb-request.assign.k.same-time; obj-lb-request.assign~obj-lb-request.l.assignee; obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee; The first rule in order whose every condition fits decides (obj-lb-request.assign.r.points-it-at-the-person-picked, obj-lb-request.assign.r.unassign-is-the-same-control, obj-lb-request.assign.k.same-time, obj-lb-request.assign~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-beats-the-rules | <your name> | <yyyy-mm-dd> | <your answer> |`

8. Who may a request be given to? The walkthrough says the picker searches the legal team and says nothing about who else might appear in it. The member record carries a side, so the side is testable; nothing tests it today, because nothing picks an owner at all. Who may do the picking is settled by this page's who_may and by obj-lb-request.r.who-may, not here. (q.obj-lb-request-assign-who-may-be-picked)

   Options:
   - any member on the legal side, and the picker offers nobody else (recommended)
   - any member on the legal side, and a legal admin may also pick somebody outside it, recorded as an override
   - any member at all, on the grounds that who may work a request is a matter for the people in it and not for a stored test

   If you say nothing: any member on the legal side, and the picker offers nobody else
   This decides: Only somebody on the legal side may be given a request; obj-lb-request.assign.x.a-requester-cannot-be-given-it (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.assign.x.a-requester-cannot-be-given-it)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-who-may-be-picked | <your name> | <yyyy-mm-dd> | <your answer> |`

9. Four of the five intake automations resolve the acting member and refuse somebody who may not touch the request. This one does not, so anybody signed in can run it on any request and change what it stores. Should it be gated like the others? (q.obj-lb-request-check-details-gate)

   Options:
   - gate it like the others, and refuse a caller who may not touch the request (recommended)
   - leave it ungated, because it only rewrites a list it worked out itself from the request
   - leave it ungated when the create automation calls it, and gate it when a person calls it from a screen

   If you say nothing: gate it like the others, and refuse a caller who may not touch the request
   This decides: This one run never asks who is calling it; obj-lb-request.lb-intake-check-details.k.who-may (obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-check-details.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-check-details-gate | <your name> | <yyyy-mm-dd> | <your answer> |`

10. A due date of zero skips the date test: it is neither refused nor stored, and the request gets the provisional date under a source saying nobody asked. Zero is both a real instant and the usual way a caller says no date. Which should it mean? (q.obj-lb-request-create-due-zero)

   Options:
   - no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch (recommended)
   - a bad date: refuse it, so a caller that meant no date has to leave the field out
   - a date: store it and record the requester as the source, which makes a nonsense due date visible rather than silent

   If you say nothing: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch
   This decides: A payload the object cannot hold is refused before anything is written; A date the caller gives wins over the provisional one; obj-lb-request.lb-intake-create-request.x.due-of-zero (obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload, obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from, obj-lb-request.lb-intake-create-request.x.due-of-zero)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-create-due-zero | <your name> | <yyyy-mm-dd> | <your answer> |`

11. The decided answer is that a failed submission undoes everything it wrote. One run writes four stored things and then calls two further automations, and nothing in the saved definitions rolls a write back. Can the platform undo a run that has already written, and if not, what should stand in for an undo? (q.obj-lb-request-create-undo-is-achievable)

   Options:
   - yes, the platform can roll the whole run back, and the rule is built as decided
   - no: the run deletes what it wrote itself, in reverse order, before it reports the failure (recommended)
   - no: the request is written last, after the documents and the thread entry, so a failure before that point leaves nothing a person can see

   If you say nothing: no: the run deletes what it wrote itself, in reverse order, before it reports the failure
   This decides: A run that cannot finish leaves nothing stored; obj-lb-request.lb-intake-create-request.k.part-done (obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind, obj-lb-request.lb-intake-create-request.k.part-done)
   Who should answer: whoever builds the automations, with the PM
   Answer line: `| q.obj-lb-request-create-undo-is-achievable | <your name> | <yyyy-mm-dd> | <your answer> |`

12. Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. (q.obj-lb-request-delete-who-may)

   Options:
   - a legal admin only (recommended)
   - a legal admin, and the lawyer the request is assigned to
   - anybody who may touch the request, which includes the person who asked, for their own request only

   If you say nothing: a legal admin only
   This decides: Only a legal admin may delete a request; obj-lb-request.delete.k.who-may (obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.delete.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-delete-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

13. The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded? (q.obj-lb-request-due-source-hides-the-real-origin)

   Options:
   - a fourth value on the due source, for a date the requester asked for that the floor moved, so the one field still says where the number came from
   - a second field holding the date the person actually asked for, beside the stored one, leaving the source to say who answered (recommended)
   - nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail

   If you say nothing: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail
   This decides: The rule's working days are a floor the requester may exceed and never undercut; obj-lb-request.f.due-source; kind.obj-lb-request-due-source.requester (obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept, obj-lb-request.f.due-source, kind.obj-lb-request-due-source.requester)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-due-source-hides-the-real-origin | <your name> | <yyyy-mm-dd> | <your answer> |`

14. What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. (q.obj-lb-request-follow-what-arrives)

   Options:
   - the same updates the person who asked gets: picked up, waiting on you, and done (recommended)
   - every activity entry that is not an internal note
   - only a status move, and nothing about documents or messages

   If you say nothing: the same updates the person who asked gets: picked up, waiting on you, and done
   This decides: The same item takes the mark off again; obj-lb-request.follow.k.outside (obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.k.outside)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-follow-what-arrives | <your name> | <yyyy-mm-dd> | <your answer> |`

15. The run reads at most two hundred routing rules that are switched on. Past that a rule can never fit, and the request reads as though no rule existed for it. Is two hundred a product limit or a read cap to be removed? (q.obj-lb-request-route-rule-read-cap)

   Options:
   - a read cap to remove: page through every rule that is switched on (recommended)
   - a product limit to state and enforce, refusing a two hundred and first rule from being switched on
   - leave the cap and warn on the Routing rules page when more than two hundred are switched on

   If you say nothing: a read cap to remove: page through every rule that is switched on
   This decides: Only the first two hundred rules that are switched on are ever read; obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule (obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules, obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-route-rule-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

16. A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one? (q.obj-lb-request-stakeholder-boundary-first)

   Options:
   - yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it (recommended)
   - yes, and further: a stakeholder takes part on the request page rather than the requester view, so no new person is sent to an ungated page
   - no: give stakeholders a seat now and fix the boundary as its own piece of work

   If you say nothing: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it
   This decides: A stakeholder takes part on the requester's side of the thread and sees nothing else (obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-stakeholder-boundary-first | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request-activity

17. The run writes the activity row first and then stamps the request as updated. If it stops between the two, the timeline has the post and the request's updated moment is behind it. What should a half-finished run leave? (q.obj-lb-request-activity-half-written)

   Options:
   - the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters (recommended)
   - the two writes go together, so a failed stamp takes the row back out
   - the stamp is dropped from this action, and the request's updated moment is worked out from the newest row on its timeline

   If you say nothing: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters
   This decides: obj-lb-request-activity.lb-intake-post-activity.k.part-done
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-half-written | <your name> | <yyyy-mm-dd> | <your answer> |`

18. Seven automations write activity rows and build the primary key three ways. Two of them add the clock and can never collide; the routing run builds the request key and the order number alone, so two runs at once compute the same key and one row cannot be stored. What shape should the key be? Two other questions can each decide this same mechanism and should be answered together with it, not apart from it: q.obj-lb-request-activity-seq-collides, whose recommended answer is a unique index on the request and the order number, which only works if no writer puts the clock in the key; and q.obj-lb-request-route-same-time, one of whose options puts the clock in the key in its own words. Answering any one of the three alone can leave the other two saying something different. (q.obj-lb-request-activity-key-shape)

   Options:
   - one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide (recommended)
   - one shape with no clock, and a retry on the write when the key is taken, so the key stays the short readable handle the store's help text declares
   - the store hands out the key, and no automation builds one
   - leave the three shapes as they are, and let the routing run lose a row when two people route at once

   If you say nothing: one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide
   This decides: One primary key, three constructions, and only one of them is safe against two runs at once; obj-lb-request-activity.conflict.key-shape; obj-lb-request-activity.f.activity-key (obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.conflict.key-shape, obj-lb-request-activity.f.activity-key)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-key-shape | <your name> | <yyyy-mm-dd> | <your answer> |`

19. The `links` field is titled "Linked requests" and holds a list of plain strings. Which records do those strings name, and by which handle? Nothing in the app fills the field today, and the inventory gives it no target. (q.obj-lb-request-activity-links-target)

   Options:
   - request keys of obj-lb-request, the same handle people say out loud (recommended)
   - stored row ids of obj-lb-request
   - activity keys of other rows in this same table
   - anything the caller passes, with no target promised

   If you say nothing: request keys of obj-lb-request, the same handle people say out loud
   This decides: obj-lb-request-activity.l.links, obj-lb-request-activity.f.links
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-links-target | <your name> | <yyyy-mm-dd> | <your answer> |`

20. The walkthrough's comment box lets you name a colleague with an at sign while writing an internal note. The live box is a plain text area with nothing of the kind. What should naming a colleague do? (q.obj-lb-request-activity-mentions)

   Options:
   - the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does (recommended)
   - the box offers names to pick from and stores them, and nobody is told, so the name is only something to read
   - nothing: the box stays plain text and an at sign is just a character

   If you say nothing: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does
   This decides: Naming a colleague in a note is not settled (obj-lb-request-activity.lb-intake-post-activity.r.mentions)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-mentions | <your name> | <yyyy-mm-dd> | <your answer> |`

21. "Internal notes are never sent" rests on one boolean on one row, and the requester view reads every row of the request and drops the unmarked ones in the browser. If that flag is ever written wrong, or the browser filter is ever skipped, a note reaches the person who asked. Should the boundary be moved to the read? (q.obj-lb-request-activity-portal-is-the-only-boundary)

   Options:
   - the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server (recommended)
   - the flag stays the only test, and a proof is written that posts one note and checks it is not in the read
   - the requester view is served by its own call that returns only the fields and rows a requester may have
   - nothing changes: the flag and the browser filter are enough

   If you say nothing: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server
   This decides: One flag decides who may read it; The requester view reads the whole timeline and hides most of it in the browser; obj-lb-request-activity.c.requester-may-see (obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row, obj-lb-request-activity.c.requester-may-see)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the app's reads
   Answer line: `| q.obj-lb-request-activity-portal-is-the-only-boundary | <your name> | <yyyy-mm-dd> | <your answer> |`

22. A timeline read returns the 200 oldest rows and no more. On a long request the newest entries — including a reply the person who asked is waiting on — reach no screen, and nothing says they are missing. What should a read promise? (q.obj-lb-request-activity-read-cap)

   Options:
   - page through the whole timeline, newest page first, so nothing is ever out of reach (recommended)
   - keep one read but take the 200 newest rows instead of the oldest, and say on screen that older entries are not shown
   - raise the cap to a number no real request reaches and warn in the logs when one gets near it
   - leave the cap as it is, and say nothing: a request with 200 entries is not a case the product serves

   If you say nothing: page through the whole timeline, newest page first, so nothing is ever out of reach
   This decides: A timeline read stops at the 200 oldest rows (obj-lb-request-activity.r.read-caps-at-200)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

23. The walkthrough says the person who asked hears back where they asked, and that internal notes never do. Posting a reply today writes a row and sends nothing. Should posting a reply send it to the channel the ask arrived on? (q.obj-lb-request-activity-reply-goes-back-to-the-thread)

   Options:
   - yes: a reply is sent back to the original thread, and a comment and a note never are (recommended)
   - yes, but only the three moments the walkthrough names: when legal picks it up, when legal is waiting on the requester, and when it is done
   - no: the requester view is the only place a reply is read, and the acknowledgement already carries its link
   - the person posting chooses, with sending back as what the box does unless they say otherwise

   If you say nothing: yes: a reply is sent back to the original thread, and a comment and a note never are
   This decides: A reply is written, not sent (obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-reply-goes-back-to-the-thread | <your name> | <yyyy-mm-dd> | <your answer> |`

24. Two posts landing together are given the same order number, because the number is the highest one read plus one. A comment in the screen code names ticket LB-52 as the open fix; nothing that runs names it, and the book could not confirm from the code that the ticket exists, so read the ticket as the comment's word and not as a commitment. What should the order number promise? Two things to weigh first. A unique index only works if no writer puts the clock in the key, and two of the seven writers do, so this question, q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time decide one mechanism between them and should be answered together. And making the number unique would leave the second and third tiebreaks of obj-lb-request-activity.r.ordered-by-seq, the clock and the row id, as dead letter. (q.obj-lb-request-activity-seq-collides)

   Options:
   - a unique index on request and order number, so the second write is refused and tried again with the next number (recommended; this is what the code comment says LB-52 covers, unconfirmed) (recommended)
   - the number is taken from a counter the store keeps, so two writes can never share one
   - the number stops being a promise, and the timeline is ordered by the clock alone, with the number kept only for reading
   - nothing changes: two rows may share a number and the clock breaks the tie, which is what the two writers that put the clock in the key already rely on

   If you say nothing: a unique index on request and order number, so the second write is refused and tried again with the next number
   This decides: The order number is read and then added to, so two posts can collide; The order is `seq`, then `at`, then the row id (obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one, obj-lb-request-activity.r.ordered-by-seq)
   Who should answer: the PM, Apoorva Ankit, with whoever owns LB-52
   Answer line: `| q.obj-lb-request-activity-seq-collides | <your name> | <yyyy-mm-dd> | <your answer> |`

25. May the `what` line of a timeline row name a person, as the walkthrough's entries do ("wrote to Tom")? Today every writer picks `what` from a fixed set of sentences, so the field is marked not personal and is copied into the history row freely. (q.obj-lb-request-activity-what-names-people)

   Options:
   - no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal (recommended)
   - yes: `what` may name a person, and the field is marked personal, which brings it under the same keeping period as the message
   - yes, and the name is filled in by the screen at reading time from to_name, so the stored line still carries none

   If you say nothing: no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal
   This decides: obj-lb-request-activity.conflict.what-names-people, obj-lb-request-activity.f.what
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-what-names-people | <your name> | <yyyy-mm-dd> | <your answer> |`

## Answered, not yet carried into the book

None.

---
id: book.goals-duties-cost
kind: front
title: Goals, duties and cost
status: draft
---

# Goals, duties and cost

## Targets
Numbers a test can fail. Three are written here; every one of them is about Intake, because this run wrote part-4-requests only.

| id | target | number and unit | measured how | proof | source |
|---|---|---|---|---|---|
| target.intake-list-page | The intake list never asks the server for more than one page of requests at a time, however many there are | 25 rows per read | count the rows one read returns, on a workspace with more than 25 open requests | n/a: no proof yet | fe:data/intakeRecords.ts:1060 "REQUESTS_PAGE_SIZE = 25" |
| target.intake-search-pause | The search box waits for a pause in the typing before it reads, so a typed word is one read and not one per keystroke | 300 milliseconds after the last keystroke | time from the last keystroke to the read leaving the browser | n/a: no proof yet | fe:clavia/intake/IntakeListScreen.tsx:72 "SEARCH_PAUSE_MS = 300" |
| target.intake-acknowledge | Somebody who asks on a channel is told their ask arrived, in the same thread, before they go and chase it | within 1 minute of the message arriving | time from the message's own timestamp to the acknowledgement row on the request | n/a: no proof yet; the channel work is Settings and is not written this run | pm:request-2026-10-28.md:125 "Clavia replies in the same thread within a minute" |

## Duties
Laws and platform rules the app must follow.

| id | duty | rule in one sentence | link to rule text | rows that follow it | source |
|---|---|---|---|---|---|
| duty.intake-keep-request | Keep a request and its activity thread for ever, mask the free text once the request is done, and accept that Delete is the only thing that ever removes one: see the two recorded choices under this table | A request and every activity row on it stay readable for ever and nothing sweeps them away. Once the request is done the free text is masked: the words a requester typed, and the bodies of messages. A person's name is not free text and stays for ever, and since people are copied into the rows rather than pointed at there are three places it stays: a name and an email address on every request row, a name on every activity row, and the owner's name composed into the words of the routing sentence. No erasure path exists for any of the three, and erasing the member row reaches none of them, because none is a reference to it. q.obj-lb-request-embedded-people-kept-for-ever put that to the PM on 2026-10-29, who accepted the wider exposure knowingly; accepted is not handled, and q.obj-lb-request-member-name-erasure stays open on how a person who must be erased could ever leave these rows. A follower and a deal-team member are lists held on the request, so both go when the request goes. Nothing else ever goes except by Delete. | n/a: the answer names no outside rule. Keeping for ever is the customer's own choice, and the period is a setting each customer sets for itself, of which this is the default a customer who sets nothing gets | obj-lb-request.keep.for-ever, obj-lb-request-activity.keep.with-request for the thread, and the kept-for cell of all four history rows. A follower and a deal-team member have no row of their own because they are no longer rows: q.obj-lb-request-person-rows-are-arrays settled on 2026-10-29 that both are lists on the request, replacing dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row. One obligation has no row that can carry it: a person's name and their email address are kept with nothing to erase them, so a former employee who must be erased cannot be, and the rows on the request and thread pages are left to fail the checks that look for an erase path rather than worded around them. The whole of it was settled by dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Against all of it stands obj-lb-request.delete under dec.2026-10-28.delete-is-a-hard-delete, now the only erasure there is | pm:answers.md:26 "a request and its activity thread are kept for ever" · pm:answers.md:29 "a name and an email sit on every request row and a name on every thread entry" · pm:answers.md:28 "a follower and a deal-team member are held as lists on the request itself" |
| duty.intake-note-never-reaches-requester | What legal says to itself never reaches anybody on the other side of the boundary, and there is now more than one person there | Only an activity row marked for the requester is shown on the requester view; a comment and an internal note are never shown there, to the person who asked or to a stakeholder. | n/a: the product's own promise, not a law or a platform rule | obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind sets the mark, and obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows now carries the duty rather than qualifying it: since LB-85 the read asks the server for the marked rows alone, so a note is not shown and is not sent either, and "never reaches" is true of the wire and no longer only of the page. From 2026-10-28 a second person stands on the requester's side of that boundary, not inside it: actor.stakeholder may read and post on the requester-visible layer as freely as the person who asked, and never see a comment or a note. So the duty covers two people now rather than one, and the mark is still the one thing that decides, applied twice over: once in the read's own clause and once in the browser behind it. The hole underneath was actor.link-guesser's, and obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking closes it on this screen by asking who is looking before the page is drawn — but that test refuses the very stakeholder this duty speaks of, so the gate is narrower than the duty and the shortfall is a gap for the developers | fe:clavia/intake/RequestPage.tsx:97 "The requester is never shown a note" · fe:clavia/intake/RequesterPortal.tsx:16 "an internal note is not fetched and" |

### Two recorded choices: nothing expires, and only Delete erases

Both are deliberate, settled by the PM, and written here so neither is rediscovered as a surprise.

**Nothing expires, so Delete is the only erasure there is.** The keeping period was settled on
2026-10-29 and the answer was: for ever, with nothing sweeping a request or its thread away. Retention
therefore never removes anything. That leaves exactly one route by which a request, its activity
thread, its documents and their versions ever leave the store, and it is a person pressing Delete —
`obj-lb-request.delete`, under
[dec.2026-10-28.delete-is-a-hard-delete](../decisions/dec.2026-10-28.delete-is-a-hard-delete.md),
which takes all of it at once and refuses only while a contract opened from the request still exists.
When this was first written the two looked like rivals, one period expiring against one person
deleting early. They are not rivals. With no expiry, Delete is not beating retention; it is standing
in for it, and a legal admin's hand is the whole of the erasure story.

**A member's name is kept for ever, and nothing can erase it.** What the masking covers is free text
only: the words a requester typed and the bodies of messages. A member's name is not free text,
because a member is staff acting in their job, so the name on a status row and the name composed into
the routing sentence both stay for as long as the row does. The consequence is worth stating in one
sentence: a former employee's name sits in every request they ever touched, and there is no operation
in the book or the code that takes it out. That is the PM's express choice of 2026-10-29, not an
oversight. No check will raise it either, and that is worth knowing rather than assuming: the keep row on the
request satisfies the erase-path check by naming a real erase, `obj-lb-request.delete`, which is literally what
that check asks for. But destroying an entire business record is not something a person asking to be forgotten
can be offered, so the check passing says nothing about the obligation. These paragraphs and the duty above
them are the record. How a name that must go does go is q.obj-lb-request-member-name-erasure, and how much of
the request the masking reaches at all is q.obj-lb-request-what-else-is-masked-at-completion.

What this means for whoever reads a records rule against this page. The period no longer describes
when things go; it says they do not. So if a rule ever requires that a request be destroyed at a
date, or that a person's name be removed on request, neither can be met by setting a period — there
is nothing to set. It is Delete that would have to change, or a new erase would have to be built, and
either is a fresh decision rather than a reading of these two.

## Cost
| id | cost | ceiling | per | who set it | source |
|---|---|---|---|---|---|
| cost.intake-first-pass | Clavia's first pass over an ask: reading it, filling the request in, chasing what is missing, routing it and drafting | one first pass per request | request | the PM, in the walkthrough of 2026-10-28 | pm:request-2026-10-28.md:22 "does the first pass on each one" |
| cost.intake-person-per-request | Rows of the per-person record against a request: one row per person per request, carrying the part they play, which is how a follower and a deal-team member are both stored | n/a: there is no ceiling. dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row settled the record's shape as one record and not two, and neither capped how many people may be hung off one request; nothing in the app counts them, so there is no number here a test could fail. A hard delete under dec.2026-10-28.delete-is-a-hard-delete takes these rows with the request, and since nothing expires it is the only way the count ever falls | request | the PM, on 2026-10-28, for the shape; nobody yet for the ceiling | pm:answers.md:10 "the same record that stores a stakeholder" |

## Open questions

```question
id: q.intake-keep-years
blocks: [duty.intake-keep-request, obj-lb-request.keep.for-ever, obj-lb-request-activity.keep.with-request, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request-activity.history.timeline]
ask: What default keeping period does the product ship with for a request and its activity thread, and which rule does it cite for that number? How the period is held is already settled and is not what is being asked: on 2026-10-28 it was fixed as a setting each customer sets for itself, not a number written into the product. What is still open is the default a customer who sets nothing will get, which is what each option below offers. This question settles that period and nothing else; whether a person's name may sit in a thread row at all was settled the same day, by dec.2026-10-28.history-keeps-a-name-until-erasure. Two things turn on the period and not one: the records duty, and whether people's names are ever erased at all, because the other decision tied the erasure of a name to the end of a keeping period. Note also that Delete can end a record before the period runs, by the PM's express choice of the same day, which the tension above the open questions on this page sets out.
options: [as long as the matter it belongs to, and then 6 years, under the customer's own records policy; 6 years from the day the request is done, under the limitation period; 12 months from the day the request is done, with anything that must outlive it carried on the contract the request produced; forever, with the personal values masked once the request is done]
recommended: as long as the matter it belongs to, and then 6 years, under the customer's own records policy
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: answered
answer: pm:answers.md:26 "a request and its activity thread are kept for ever" — for ever, with nothing sweeping them away; what is masked once the request is done is the free text only, the words a requester typed and the bodies of messages; and pm:answers.md:26 "the name of a member stays, because a member is staff acting in their job", so the name a status row holds and the name composed into the routing sentence both stay for ever. None of the four options as written: every one of them had something expire. This supersedes dec.2026-10-28.history-keeps-a-name-until-erasure, which erased every name at the end of a period
```

```question
id: q.intake-due-date-winner
blocks: [feat.intake-triage.scope.due-date]
ask: When the person asking names a date and the matched routing rule names a number of working days, which one should set the due date? Today the code already keeps a date the requester asked for and only counts the rule's working days when there is none, which is obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept. In the walkthrough the answer "Next week" was lost all the same, because the conversation path records no date for the rule to defer to; the PM's own words were that it is unclear which one should win.
options: [the rule always wins, and the date asked for is kept beside it as what the requester wanted; the earlier of the two wins; the date asked for wins whenever it is later than the rule's, so legal never promises sooner than it must; the date asked for always wins]
recommended: the earlier of the two wins
default_if_no_answer: the date asked for always wins
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md:11 "the matched routing rule's working days are a floor" — the date asked for wins, a relative phrase is resolved to a definite working day when the request is submitted, and the rule's working days are a floor under it, so a requester may ask for more time than the rule gives and never for less. In one line: the stored date is the later of the two. Neither of the options as written: the chosen shape is a floor, not a winner-takes-all
```

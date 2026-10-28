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
| target.intake-list-page | The intake list never asks the server for more than one page of requests at a time, however many there are | 25 rows per read | count the rows one read returns, on a workspace with more than 25 open requests | n/a: no proof yet | fe:data/intakeRecords.ts:415 "REQUESTS_PAGE_SIZE = 25" |
| target.intake-search-pause | The search box waits for a pause in the typing before it reads, so a typed word is one read and not one per keystroke | 300 milliseconds after the last keystroke | time from the last keystroke to the read leaving the browser | n/a: no proof yet | fe:clavia/intake/IntakeListScreen.tsx:89 "SEARCH_PAUSE_MS = 300" |
| target.intake-acknowledge | Somebody who asks on a channel is told their ask arrived, in the same thread, before they go and chase it | within 1 minute of the message arriving | time from the message's own timestamp to the acknowledgement row on the request | n/a: no proof yet; the channel work is Settings and is not written this run | pm:request-2026-10-28.md:125 "Clavia replies in the same thread within a minute" |

## Duties
Laws and platform rules the app must follow.

| id | duty | rule in one sentence | link to rule text | rows that follow it | source |
|---|---|---|---|---|---|
| duty.intake-keep-request | Keep a request and its activity thread for as long as legal records must be kept, then erase them. A person may end one sooner: see the tension under this table | A request and every activity row on it stay readable for the keeping period, and the personal values in them are erased when it ends; the one per-person record that carries a follower and a deal-team member alike is erased with the request it sits on; and Delete ends all of it at once, whether or not the period has run. | unknown (q.intake-keep-years) | obj-lb-request.keep.until-the-period-ends, obj-lb-request-activity.keep.with-request for the thread, and the kept-for cell of all four history rows. The per-person record has no row yet because it has no page yet; its shape was settled by dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row, which chose one record with a column for the part a person plays. Against all of those stands obj-lb-request.delete under dec.2026-10-28.delete-is-a-hard-delete | n/a: no code does this yet · pm:answers.md:9 "one row per person per request, carrying the part they play" |
| duty.intake-note-never-reaches-requester | What legal says to itself never reaches anybody on the other side of the boundary, and there is now more than one person there | Only an activity row marked for the requester is shown on the requester view; a comment and an internal note are never shown there, to the person who asked or to a stakeholder. | n/a: the product's own promise, not a law or a platform rule | obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind sets the mark, and obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row qualifies the duty: the page shows every row of a request it is given, so the mark is the only thing keeping a note back. From 2026-10-28 a second person stands on the requester's side of that boundary, not inside it: actor.stakeholder may read and post on the requester-visible layer as freely as the person who asked, and never see a comment or a note. So the duty covers two people now rather than one, and the mark is what it always was, the only thing enforcing it. The hole underneath stays actor.link-guesser's, because the requester view carries no authority check at all; nobody was invited into it | fe:clavia/intake/RequestPage.tsx:99 "The requester is never shown a note" |

### A known tension: Delete ends a record before the keeping period does

This is a deliberate choice, recorded here so it is not rediscovered as a surprise.

`duty.intake-keep-request` says a request and its activity thread are kept for a period, and that
period is not set yet: it is the one open one-way door left in this book, `q.intake-keep-years`.
Separately, on 2026-10-28, the PM settled what Delete does, in
[dec.2026-10-28.delete-is-a-hard-delete](../decisions/dec.2026-10-28.delete-is-a-hard-delete.md):
`obj-lb-request.delete` takes the request, its thread, its documents and their versions away for
good, in one go, refusing only while a contract opened from the request still exists.

The two collide. A person with Delete can destroy, in month two, a record the duty may yet say to
keep for six years, and once it is gone there is nothing left to keep. The PM was shown this
collision and two ways out of it — restricting Delete to correcting a mistake, or making it a soft
delete that purges when the period ends — and chose neither. **Delete wins over retention**, and the
collision is to stand in the book as a known tension. Their own words, in the answer row that
settles it, are pm:answers.md:8 "take the request, its thread, its documents".

What this means for whoever sets the keeping period: the period will describe what the app keeps when
nobody deletes it, not what the app guarantees to hold. If the records rule being quoted does
guarantee the latter, then it is Delete that has to change, and that is a new decision, not a reading
of this one.

## Cost
| id | cost | ceiling | per | who set it | source |
|---|---|---|---|---|---|
| cost.intake-first-pass | Clavia's first pass over an ask: reading it, filling the request in, chasing what is missing, routing it and drafting | one first pass per request | request | the PM, in the walkthrough of 2026-10-28 | pm:request-2026-10-28.md:22 "does the first pass on each one" |
| cost.intake-person-per-request | Rows of the per-person record against a request: one row per person per request, carrying the part they play, which is how a follower and a deal-team member are both stored | n/a: there is no ceiling. dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row settled the record's shape as one record and not two, and neither capped how many people may be hung off one request; nothing in the app counts them, so there is no number here a test could fail. A hard delete under dec.2026-10-28.delete-is-a-hard-delete takes these rows with the request, so the count falls as well as rises | request | the PM, on 2026-10-28, for the shape; nobody yet for the ceiling | pm:answers.md:10 "the same record that stores a stakeholder" |

## Open questions

```question
id: q.intake-keep-years
blocks: [duty.intake-keep-request, obj-lb-request.keep.until-the-period-ends, obj-lb-request-activity.keep.with-request, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request-activity.history.timeline]
ask: What default keeping period does the product ship with for a request and its activity thread, and which rule does it cite for that number? How the period is held is already settled and is not what is being asked: on 2026-10-28 it was fixed as a setting each customer sets for itself, not a number written into the product. What is still open is the default a customer who sets nothing will get, which is what each option below offers. This question settles that period and nothing else; whether a person's name may sit in a thread row at all was settled the same day, by dec.2026-10-28.history-keeps-a-name-until-erasure. Two things now wait on the period and not one: the records duty waits on it, and so does the erasure of people's names, because that other decision keeps every name until the keeping period ends and then erases the names and the composed routing sentence. Until this period has a number, nothing erases anybody's name. Note also that Delete can end a record before the period runs, by the PM's express choice of the same day, which the tension above the open questions on this page sets out.
options: [as long as the matter it belongs to, and then 6 years, under the customer's own records policy; 6 years from the day the request is done, under the limitation period; 12 months from the day the request is done, with anything that must outlive it carried on the contract the request produced; forever, with the personal values masked once the request is done]
recommended: as long as the matter it belongs to, and then 6 years, under the customer's own records policy
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns records in legal
status: open
answer: none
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

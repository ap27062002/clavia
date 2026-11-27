---
id: book.goals-duties-cost
kind: front
title: Goals, duties and cost
status: draft
---

# Goals, duties and cost

## Targets
Numbers a test can fail. Three are written here; every one of them is about Intake, because they were written on 2026-10-28 when part-4-requests was the only part with pages in it.

**Three parts now hold pages and have no target at all, and that is recorded rather than quietly left.** part-1-chat was written on 2026-10-29 and its four features are at full depth by the PM's own answer (`pm:answers.md "full for all four Chat features"`), yet all four pages say `None` under Targets, because this page was out of scope for that run. part-3-templates and part-9-settings were opened the same day by the Intake re-point and have no target either. Whether a feature at full depth is allowed to carry no number is not something a writing run should settle on its own: on the chat it turns on the fact that the conversation reaches no model and stores nothing, so most of what a target would measure does not exist yet. It is named here so the next reader of this page meets the gap instead of discovering it from four `None` lines on four other pages.

| id | target | number and unit | measured how | proof | source |
|---|---|---|---|---|---|
| target.intake-list-page | The intake list never asks the server for more than one batch of requests in one read, however many there are and however far you scroll | 25 rows per read | count the rows one read returns, on a workspace with more than 25 open requests, while scrolling to the end | n/a: no proof yet | fe:data/intakeRecords.ts "REQUESTS_PAGE_SIZE = 25" |
| target.intake-search-pause | The search box waits for a pause in the typing before it reads, so a typed word is one read and not one per keystroke | 300 milliseconds after the last keystroke | time from the last keystroke to the read leaving the browser | n/a: no proof yet | fe:clavia/intake/IntakeListScreen.tsx "SEARCH_PAUSE_MS = 300" |
| target.intake-acknowledge | Somebody who asks on a channel is told their ask arrived, in the same thread, before they go and chase it | within 1 minute of the message arriving | time from the message's own timestamp to the acknowledgement row on the request | n/a: no proof yet; the channel work is Settings and is not written this run | pm:request-2026-10-28.md "Clavia replies in the same thread within a minute" |
| target.request-doc-pane-load | The Playbook and Ask Clavia tabs beside a request's document carry their expected use with no run or answer refused or queued for load (feat.request-doc-playbook-ask, dec.2026-11-10.request-doc-playbook-ask-load-and-cost) | 20 people at once; 200 playbook runs and 500 Ask Clavia questions a day | count the people with a pane open at once and the runs and questions a day, and check none is refused or queued for load at those numbers | n/a: no proof yet | pm:answers.md "20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer" |
| target.google-docs-sidebar-load | The Clavia sidebar in Google Docs carries its expected use with no run refused or queued for load, the same as a request's document (feat.contract-review-in-editor) | 20 people at once; 200 playbook runs a day | count the people with a sidebar open at once and the runs a day, and check none is refused or queued for load at those numbers | n/a: no proof yet | pm:answers.md "the same as a request's document: up to 200 runs a day and 20 people at once, and one run's cost as cost.request-doc-playbook-run" |
| target.repository-details-load | The Repository details page carries its expected use with no open or save refused or queued for load (feat.repository-details, dec.2026-11-14.repository-details-load-and-cost) | 20 people at once; 1000 page opens and 300 saves a day | count the people with a details page open at once and the opens and saves a day, and check none is refused or queued for load at those numbers | n/a: no proof yet | pm:answers.md "20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent" |

## Duties
Laws and platform rules the app must follow.

| id | duty | rule in one sentence | link to rule text | rows that follow it | source |
|---|---|---|---|---|---|
| duty.intake-keep-request | Keep a request and its activity thread for ever, mask nothing, erase nothing, and let who may reach a request be the whole of the protection: see the two recorded choices under this table | A request and every activity row on it stay readable for ever, nothing sweeps them away, and nothing in them is masked or erased at any point — not the words a requester typed, not the bodies of messages, not a member's name on a status row or inside the routing sentence. What keeps any of it from the wrong reader is who may reach the request, and nothing else. **One thing in the code disagrees, and it is the code that is wrong:** LB-95 shipped a masking run after the reversal, and the move into Done calls it, so a request's free text is masked at completion today against a decision that says nothing is. That is a defect to take out, not a qualification of this duty. Because people are copied into the rows rather than pointed at, a name stays in three places: a name and an email address on every request row, a name on every activity row, and the owner's name composed into the words of the routing sentence. No erasure path exists for any of the three, and erasing the member row reaches none of them, because none is a reference to it. q.obj-lb-request-embedded-people-kept-for-ever put that to the PM on 2026-10-29, who accepted the wider exposure knowingly; accepted is not handled, and q.obj-lb-request-member-name-erasure was answered the same day rather than left standing: `pm:answers.md "nothing takes a name out: it stays"`, with no erasure path and none to be built for now, so a person who must be erased cannot leave these rows at all. A follower and a deal-team member are lists held on the request, so both go when the request goes, and Delete is the only thing that ever removes anything. | n/a: the answer names no outside rule. Keeping for ever is the customer's own choice, and the period is a setting each customer sets for itself, of which this is the default a customer who sets nothing gets | obj-lb-request.keep.for-ever, obj-lb-request-activity.keep.with-request for the thread, and the kept-for cell of all four history rows. A follower and a deal-team member have no row of their own because they are no longer rows: q.obj-lb-request-person-rows-are-arrays settled on 2026-10-29 that both are lists on the request, under dec.2026-10-29.people-are-lists-on-the-request, which replaced dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row. Four rules give the protection something to be, each a target on the page that owns it: the requester view asking the server for marked rows only so an unmarked row never leaves it; check_details gated like the other four so a caller who may not touch the request is refused; the requester view resolving who is asking and refusing a stranger before any stakeholder is given a seat; and a status change reaching the requester while the note a lawyer typed with it does not. Three of the four are decided rules rather than intentions — obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only, obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others and obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own — and the fourth, keeping a lawyer's note off the status row that reaches the requester, is still only what the code does today. Three of the four have since been built, and not all the way: LB-85 gave the requester view both of its tests and LB-109 then found both are written in the browser, so the clause and the test travel with a call the caller composes and a hand-made call leaves them out (legal-request.r.a-read-asks-who-is-reading); the check_details gate resolves the caller and refuses by role in the automation itself. One obligation still has no row that can carry it: a person's name and their email address are kept with nothing to erase them, so a former employee who must be erased cannot be, and the rows on the request and thread pages are left to fail the checks that look for an erase path rather than worded around them. Against all of it stands obj-lb-request.delete under dec.2026-10-28.delete-is-a-hard-delete, now the only erasure there is | pm:answers.md "a request and its activity thread are kept for ever" · pm:answers.md "a name and an email sit on every request row and a name on every thread entry" · pm:answers.md "a follower and a deal-team member are held as lists on the request itself" |
| duty.intake-note-never-reaches-requester | What legal says to itself never reaches anybody on the other side of the boundary, and there is now more than one person there | Only an activity row marked for the requester is shown on the requester view; a comment and an internal note are never shown there, to the person who asked or to a stakeholder, unless the note names them: since LB-318 a note that names the person who asked or a stakeholder is shown to that person, and to nobody else outside legal (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names). | n/a: the product's own promise, not a law or a platform rule | obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind sets the mark, and obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows now carries the duty rather than qualifying it: since LB-85 the read asks for the marked rows alone, so a note is not shown and is not fetched either. How far that goes is worth saying exactly, because LB-109 found the clause is composed in the browser and the data source takes the whole filter from the caller: the page never pulls a note, and a caller who writes the call by hand still can, which is legal-request.r.a-read-asks-who-is-reading's subject. From 2026-10-28 a second person stands on the requester's side of that boundary, not inside it: actor.stakeholder may read and post on the requester-visible layer as freely as the person who asked, and never see a comment or a note. So the duty covers two people now rather than one, and the mark is still the one thing that decides, applied twice over: once in the read's own clause and once in the browser behind it. The hole underneath was actor.link-guesser's, and obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking closes it on this screen by asking who is looking before the page is drawn — but that test refuses the very stakeholder this duty speaks of, so the gate is narrower than the duty and the shortfall is a gap for the developers | fe:clavia/intake/noteReach.ts "'Posted. This stays inside legal.'" · fe:clavia/intake/RequesterPortal.tsx "an internal note is not fetched and" |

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

**Nothing is masked and nothing is erased, so access is the whole of the protection.** Masking was the
other half of this page as recently as the same morning, and it is gone: on 2026-10-29 the PM dropped
it entirely, including the free text an earlier answer that day had masked at completion. Say what the
store does, not only what was decided: for a while the run that moves a request into Done called
`Legal Intake \| Mask at completion`, and LB-95 (PR #121) took that call out, so the deployed runs mask
nothing and the store now does what was decided. The masked count on UAT is 0. Nothing
takes a name out either — a former employee's name sits in every request they ever touched, and a
request to be forgotten cannot be met today. Both are settled, deliberately, in
[dec.2026-10-29.nothing-is-masked-access-is-the-protection](../decisions/dec.2026-10-29.nothing-is-masked-access-is-the-protection.md),
whose section on what the position rests on sets out the five facts and should be read rather than
summarised here.

What this page adds is the obligation a reader comes here for. Every value a request holds now sits in
the store in clear, for ever, and the only thing between it and the wrong reader is who may reach the
request. That is no longer merely absent: four answers of the same day give it rules, and the duty
above names all four. Three have been built since, and the duty says how far each one actually goes —
two of them in the browser rather than on the server, which is not the same protection. The
engineering consequence stays open as `f.embedded-people-have-no-erasure-route` in the work folder's
findings — open until a name has a way out, not until somebody writes a sentence.

What this means for whoever reads a records rule against this page. The period no longer describes
when things go; it says they do not. So if a rule ever requires that a request be destroyed at a
date, or that a person's name be removed on request, neither can be met by setting a period — there
is nothing to set. It is Delete that would have to change, or an erase would have to be built where the PM has chosen there be none, and
either is a fresh decision rather than a reading of these two.

## Cost
| id | cost | ceiling | per | who set it | source |
|---|---|---|---|---|---|
| cost.request-doc-playbook-run | One playbook run on a request's document from its side pane: the analysis automation and its Clavia calls (feat.request-doc-playbook-ask); a run in the Google Docs sidebar has the same ceiling (feat.contract-review-in-editor, Vinay Khatri, 2026-11-26, q.google-docs-add-on-load-and-cost) | under 10 cents | run | the PM, Apoorva Ankit, on Atlas LB-542, 2026-11-10 (dec.2026-11-10.request-doc-playbook-ask-load-and-cost) | pm:answers.md "20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer" |
| cost.request-doc-ask-answer | One Clavia answer in a request document's Ask Clavia tab (feat.request-doc-playbook-ask) | under 2 cents | answer | the PM, Apoorva Ankit, on Atlas LB-542, 2026-11-10 (dec.2026-11-10.request-doc-playbook-ask-load-and-cost) | pm:answers.md "20 people at once, 200 runs and 500 questions a day, under 10 cents a run and 2 cents an answer" |
| cost.repository-details-open | One open of a Repository details page: reads one document, its custom fields and its file, and calls no AI (feat.repository-details) | under 0.1 cent | open | the PM, Sujal Aggarwal, 2026-11-14 (dec.2026-11-14.repository-details-load-and-cost) | pm:answers.md "20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent" |
| cost.repository-details-save | One save on a Repository details page: writes one field and Last updated, and calls no AI (feat.repository-details) | under 0.1 cent | save | the PM, Sujal Aggarwal, 2026-11-14 (dec.2026-11-14.repository-details-load-and-cost) | pm:answers.md "20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent" |
| cost.intake-first-pass | Clavia's first pass over an ask: reading it, filling the request in, chasing what is missing, routing it and drafting | one first pass per request | request | the PM, in the walkthrough of 2026-10-28 | pm:request-2026-10-28.md "does the first pass on each one" |
| cost.intake-person-per-request | People held against one request: a follower and a deal-team member alike, each an entry carrying the part they play | n/a: there is no ceiling. The shape changed on 2026-10-29 — dec.2026-10-29.people-are-lists-on-the-request made both of them lists held on the request itself, replacing the per-person record that dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row had settled; neither shape ever capped how many people may be hung off one request, and nothing in the app counts them, so there is no number here a test could fail. A hard delete under dec.2026-10-28.delete-is-a-hard-delete takes the lists with the request, and since nothing expires it is the only way the count ever falls | request | the PM, on 2026-10-28 for the shape and again on 2026-10-29 when it changed; nobody yet for the ceiling | pm:answers.md "a follower and a deal-team member are held as lists on the request itself" |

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
answer: pm:answers.md "a request and its activity thread are kept for ever" — for ever, with nothing sweeping them away; what is masked once the request is done is the free text only, the words a requester typed and the bodies of messages; and pm:answers.md "the name of a member stays, because a member is staff acting in their job", so the name a status row holds and the name composed into the routing sentence both stay for ever. None of the four options as written: every one of them had something expire. Its masking half was superseded the same day by dec.2026-10-29.nothing-is-masked-access-is-the-protection, which dropped masking altogether. This supersedes dec.2026-10-28.history-keeps-a-name-until-erasure, which erased every name at the end of a period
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
answer: pm:answers.md "the matched routing rule's working days are a floor" — the date asked for wins, a relative phrase is resolved to a definite working day when the request is submitted, and the rule's working days are a floor under it, so a requester may ask for more time than the rule gives and never for less. In one line: the stored date is the later of the two. Neither of the options as written: the chosen shape is a floor, not a winner-takes-all
```

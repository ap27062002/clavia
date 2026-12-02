---
id: feat.intake-list
kind: feature
title: Find a request
part: part-4-requests
depth: medium
status: draft
actors: [actor.lawyer, actor.legal-admin]
---

# Find a request

## 1. Job
When the business has asked legal for more things than I can hold in my head, I want to cut the pile down to the ones that are mine, nobody's, or late, so I can pick up the right work next.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-list.scope.views | in | the preset views Open, Unassigned, Assigned to Me, Following and All | a lawyer's first question is what is mine and what is nobody's | fe:clavia/intake/IntakeListScreen.tsx "k: 'following', label: 'Following'" |
| feat.intake-list.scope.filters | in | the filters Status, Assigned to, Submitted by, Source and Due, in that order, each a closed list the object declares and each narrowing on the server. Due offers Overdue, Today, This week, Next week, Later and No due date, in that order, one at a time; No due date lists the requests with no due date, which are only older requests saved before a due date was always set: a new request always gets one when it is stored, and no control clears it. Every request in a view fits exactly one Due option, so the Due counts add up to the view's own count. Assigned to offers Unassigned, then the app's users, then Other people last; Submitted by offers the app's users, then Other people last. Other people lists the requests held, or submitted, by someone who is not one of the app's users: a builder account saved with an email for a name, a sample person, a name with no user id, and in Submitted by a request with no submitter named. Other people stands alone in its filter, as Unassigned does: ticking it clears the people ticked there, and ticking a person clears it. It is offered once the app's users have loaded, and a link that opens with it ticked lists nothing until they have. Every request in a view fits exactly one Assigned to choice and exactly one Submitted by choice, so the counts of each add up to the view's own count. Assigned to decides who holds a request by its stored assignee name, as the Unassigned view does: a request with no name, or a blank one, is Unassigned even when it carries a user id, and a person's choice lists only the requests with their id and a name | a filter built from the rows on screen would offer only the values that happen to be on the first page; with no No due date option, a request with no due date fitted no Due option, so the Due counts fell short of the view (Atlas LB-900); the people menus offer only the app's users, so a request held or submitted by anyone else fitted no choice (on UAT on 2026-11-16, in the Open view of 157, the Assigned to choices counted 147 and the Submitted by choices 84; Atlas LB-900) | pm:request-2026-10-28.md "The filters narrow the list:" · pm:answers.md "yes, last: Overdue, Today, This week, Next week, Later, No due date" · pm:answers.md "the PM answered add Other people to Assigned to and submitted" · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'statuses', label: 'Status' }" · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'due', label: 'Due' }" |
| feat.intake-list.scope.search | in | one search box over the request number and the title, which reads the server after a pause in the typing. Several words find a request when every word is found, in any order and not only next to each other: a request number word (RQ-1107) in the number, any other word in the title. The quotes and punctuation around a word are ignored, and at most 8 words are searched | people look for a request by its number or a word in its name, not by its fields; the PM chose every word, any order, in the number or the title on 2026-11-16 (LB-899, dec.2026-11-16.intake-search-every-word-any-order) | fe:clavia/intake/IntakeListScreen.tsx "SEARCH_PAUSE_MS = 300" · pm:answers.md "Every word, any order, in the number or the title" · fe:data/intakeRecords.ts "const MAX_SEARCH_WORDS = 8" |
| feat.intake-list.scope.paging | in | the list loads as you scroll, newest Created on first: 25 requests per read, the next batch read one ahead so a steady scroll finds it already there, each request shown once, with the row id breaking a tie so none repeats or is skipped. A new view, filter or search starts again at the top. There is no Previous or Next, no page number in the address, and no count line under the table (the prototype's list has none); the foot of the table shows only the ring (read aloud as Loading more…) while a read is out, or Retry when one failed | the PM asked for scroll instead of pages on 2026-11-02. The row said "one page at a time, with Previous and Next" before then, and quoted only the code: no PM answer and no prototype screen asked for pages | pm:request-2026-11-02-infinite-scroll-lists.md "converting the page-based pagination currently implemented to infinite scroll-based pagination" · pm:request-2026-11-02-infinite-scroll-lists.md "I think anywhere in infinite scroll based pagination, this does not happen" · pm:request-2026-11-02-infinite-scroll-lists.md "Shouldn't that loading be done before I reach at bottom itself?" · pm:request-2026-11-02-infinite-scroll-lists.md "In descending order of created on date." · fe:data/intakeRecords.ts "{ field: 'createdTime', order: 'DESC' }" |
| feat.intake-list.scope.row-actions | in | from a row: open it. **Marking it completed went on 2026-11-14**, when the PM ruled that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself); the row offered it because the book had legal closing by hand | the two things a lawyer does without reading the whole request | fe:clavia/intake/IntakeListScreen.tsx "label: 'Open', icon: 'files'" |
| feat.intake-list.scope.reopen | out | Reopen on a row whose request is done | the PM settled it on 2026-10-28, against the recommendation this row was holding open for: Done is the end, and Reopen comes off the row menu. LB-100 took it off, so a closed row's menu offers Open and nothing else. It went from a **cancelled** request too, and not only a done one, because the one test the item hung on is false for both — the control that was offering to reopen a cancelled request has gone with it, which is the answer the PM gave rather than a narrowing of it. A request that has to come back is a new request, or is moved with the status control on the request page | pm:answers.md "no: Done is the end, and Reopen is taken off the row menu" · fe:clavia/intake/IntakeListScreen.tsx "NO REOPEN. A request that is finished stays finished" |
| feat.intake-list.scope.status-filter | in | a Status filter, first in the bar, offering the same seven the status menu does — New, Drafting, Negotiation, Waiting, Out for signature, Signed and Cancelled — each with its own glyph and a count beside it, built from the one list the menu reads so the two cannot drift. The PM's own words name four of them, which is what the filter offered while the screens showed four words over the store's seven | the PM's list names it, and the reference draws it first; it was out only because the code had not built it | pm:request-2026-10-28.md "Status: New, In progress, Waiting, Completed." · fe:clavia/intake/IntakeListScreen.tsx "{ key: 'statuses', label: 'Status' }" · fe:clavia/intake/IntakeListScreen.tsx "const STATUS_CHOICES = REQUEST_STATUSES.map(" |
| feat.intake-list.scope.option-counts | in | the number of matching requests beside the current view, each view and each filter option | the PM saw a count on every option. Each count is its own one-row read that states the total, and the menus ask only while they are open | pm:request-2026-10-28.md "Every option shows how many requests match" · fe:clavia/intake/IntakeListScreen.tsx "<Count filters={filters}" |
| feat.intake-list.scope.due-colour | in | the due date in words, with a late one marked and today or tomorrow marked differently | the list's whole point is to show what is late first | fe:clavia/intake/common.tsx "late in red, close in ink" |
| feat.intake-list.scope.prototype-controls | in | the Needs My Approval view and the Due filter's custom date range, each written as a target the app has still to reach. Delete on a row, and the Due windows, are built. Follow on a row is not: the PM ruled that following is being a stakeholder and no Follow control is to be built, and LB-90 took the row item out, so the Following view lists the requests where you are on the deal team and are not the owner | dec.2026-10-28.prototype-is-the-target: the prototype has them all, and pm:answers.md:89 takes Follow out of the target | fe:clavia/intake/IntakeListScreen.tsx "k: 'following', label: 'Following'" · fe:clavia/intake/IntakeListScreen.tsx "NO FOLLOW (LB-90)." · pm:answers.md "no Follow control is to be built" |
| feat.intake-list.scope.a-requester-sees-their-own | in | that a person who is not on the legal team may open the Intake list and see there only the requests they raised, scoped to Submitted by them, as View All Requests ↗ needs | Nishtha Sharma on a card, 2026-12-01 (dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list): anyone not on the legal team may open the Intake list, and it shows only the requests they submitted, each opening its requester view; View All Requests ↗ lands them there | pm:request-2026-12-01-plain-email-format.md "they can view intake list. According to permissions in intake I think they should be able to view the intake they raise" |
| feat.intake-list.scope.settings | out | the Intake settings, which a cog beside New Request used to open; since LB-440 the list has no way there | they are channels, required details and routing rules, and part-9-settings writes them; with routing switched off in Part 1 the cog led nowhere useful | pm:answers.md "remove the settings icon, as there is no use of that without routing rules" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-list.step.pick-view | pick the view that matches what you are looking for | screen.intake-list.view-picker | n/a: it opens the view menu and writes nothing |
| feat.intake-list.step.narrow | tick the types, channels, owners or submitters you want | screen.intake-list.filter-type | n/a: it narrows a read and writes nothing |
| feat.intake-list.step.search | type a number, or one or more words from the title in any order | screen.intake-list.search | n/a: it narrows a read and writes nothing |
| feat.intake-list.step.page | scroll down; the next requests are already there | screen.intake-list.list-end | n/a: it reads the next batch and writes nothing |
| feat.intake-list.step.open | open the one you want | screen.intake-list.row-open | n/a: it opens the request page and writes nothing |
| feat.intake-list.step.complete | marking one completed from the row went on 2026-11-14: a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), so the row offers only Open | screen.intake-list.row-mark-completed | n/a: gone: the row's Mark as Completed came off with LB-838, and nothing is called |
| feat.intake-list.step.reroute | run the routing rules again over one that is with the wrong person | screen.intake-list.assignee-reroute | obj-lb-request.lb-intake-route-request |
| feat.intake-list.step.assign | hand one to a named lawyer instead of re-running the rules | screen.intake-list.assignee-option | obj-lb-request.assign |
| feat.intake-list.step.follow | ask for updates on one you do not own | screen.intake-list.row-follow | obj-lb-request.follow |
| feat.intake-list.step.delete | delete one that should never have been raised | screen.intake-list.row-delete | obj-lb-request.delete |

## 4. Work with no screen
None: nothing narrows or reads this list except a person at it.

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-list-page | the list is the screen that grows without limit, so each read must stay one batch of 25 however far you scroll |
| target.intake-search-pause | a read per keystroke would make the search box the slowest part of the app |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope

```question
id: q.feat-intake-list-a-requester-sees-their-own
blocks: [feat.intake-list.scope.a-requester-sees-their-own]
ask: May a person who is not on the legal team open the Intake list and see only the requests they raised? View All Requests ↗ opens it for them (dec.2026-12-01.view-all-requests-opens-the-intake-list), and the book lets them read their own requests, but the Intake list is a legal feature today.
options: [yes, scoped to Submitted by them, as you said | no: they see their requests only on each request's requester view]
recommended: yes, scoped to Submitted by them, as you said
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-12-01 - pm:answers.md "yes, scoped to Submitted by them, as you said". Carried by dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list into feat.intake-list.scope.a-requester-sees-their-own
```

```question
id: q.feat-intake-list-due-no-due-date
blocks: [feat.intake-list.scope.filters, screen.intake-list.filter-due]
ask: A request with no due date fits none of the Due filter's windows (Overdue, Today, This week, Next week, Later), so the Due counts do not add up to the view's count. Should the Due filter have a No due date option? (Atlas LB-900)
options: [yes, last: Overdue, Today, This week, Next week, Later, No due date | yes, first: No due date, Overdue, Today, This week, Next week, Later | no: keep the five windows]
recommended: yes, last: Overdue, Today, This week, Next week, Later, No due date
default_if_no_answer: no: keep the five windows
door: two-way
level: main
who: Apoorva Ankit, for Atlas LB-900
status: answered
answer: yes, last: Overdue, Today, This week, Next week, Later, No due date — pm:answers.md "yes, last: Overdue, Today, This week, Next week, Later, No due date". Apoorva Ankit on Atlas LB-900, 2026-11-16. Carried by feat.intake-list.scope.filters and screen.intake-list.filter-due under dec.2026-11-16.intake-due-filter-has-no-due-date-last
```

```question
id: q.feat-intake-list-search-several-words
blocks: [feat.intake-list.scope.search]
ask: When someone types several words in the Intake search, where must each word be found? Atlas LB-899 (QA) found that two words of a title that are not next to each other found nothing, because the whole box was searched as one run of letters. The row says the search looks at the request number and the title, and is silent on several words.
options: [Every word, any order, in the number or the title; Every word, any order, in the number, the title or the request's details]
recommended: Every word, any order, in the number or the title
default_if_no_answer: Every word, any order, in the number or the title
door: two-way
level: main
who: [product]
status: answered
answer: Every word, any order, in the number or the title — pm:answers.md "Every word, any order, in the number or the title". Apoorva Ankit, Atlas LB-899, 16 Nov 2026, replying "1". dec.2026-11-16.intake-search-every-word-any-order carries it
```

```question
id: q.feat-intake-list-other-people
blocks: [feat.intake-list.scope.filters, screen.intake-list.filter-assigned-to, screen.intake-list.filter-submitted-by]
ask: The Assigned to and Submitted by menus offer only the app's own users, so a request held or submitted by anyone else (a builder account saved with an email for a name, a sample person, a name with no user id) fits no choice, and the counts do not add up to the view. Should both filters end with an Other people choice for the people who are not app users? (Atlas LB-900)
options: [yes: Other people, last, in Assigned to and in Submitted by | only in Submitted by | no: keep the app's users only]
recommended: yes: Other people, last, in Assigned to and in Submitted by
default_if_no_answer: no: keep the app's users only
door: two-way
level: main
who: the PM, for Atlas LB-900 (comment e_6afaed01f370ac581dff3d63)
status: answered
answer: yes: Other people, last, in Assigned to and in Submitted by — pm:answers.md "the PM answered add Other people to Assigned to and submitted". Relayed by Vinay Khatri in chat on 2026-11-16, not written on the ticket. Carried by feat.intake-list.scope.filters, screen.intake-list.filter-assigned-to and screen.intake-list.filter-submitted-by under dec.2026-11-16.intake-people-filters-end-with-other-people
```

Every other scope row on this page is settled, the Reopen row included, which the PM closed on 2026-10-28 under q.obj-lb-request-reopen-a-done-request. The four controls the live list does not have are in, as targets, under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md), and the depth of medium is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md).
